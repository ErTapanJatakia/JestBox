import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import { chromium } from "../.github/tooling/tablet/node_modules/playwright/index.mjs";

const root = resolve("www");
const outputRoot = resolve("store-screenshots");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8"
};

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    const candidate = resolve(root, "." + pathname);
    assert.ok(candidate === root || candidate.startsWith(root + sep), "Request must remain inside built app");
    const file = await stat(candidate);
    const target = file.isDirectory() ? resolve(candidate, "index.html") : candidate;
    response.writeHead(200, { "content-type": mime[extname(target)] ?? "application/octet-stream" });
    response.end(await readFile(target));
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
});

await mkdir(resolve(outputRoot, "phone"), { recursive: true });
await mkdir(resolve(outputRoot, "tablet"), { recursive: true });
await new Promise(resolveListen => server.listen(4173, "127.0.0.1", resolveListen));

let browser;
const manifest = [];
const deviceProfiles = [
  { key: "phone", width: 432, height: 768, orientation: "portrait", maxBytes: 3 * 1024 * 1024 },
  { key: "tablet", width: 1280, height: 720, orientation: "landscape", maxBytes: 5 * 1024 * 1024 }
];
const localeProfiles = [
  { code: "ru-RU", market: "russia", categoryIndexes: [1, 2, 3, 4, 5], themeIndexes: [0, 2, 4, 6, 8] },
  { code: "en-IN", market: "india", categoryIndexes: [4, 5, 6, 7, 8], themeIndexes: [1, 3, 5, 7, 9] },
  { code: "hi-IN", market: "india", categoryIndexes: [4, 5, 6, 7, 8], themeIndexes: [0, 2, 4, 6, 8] },
  { code: "ur-IN", market: "india", categoryIndexes: [4, 5, 6, 7, 8], themeIndexes: [1, 3, 5, 7, 9] }
];

async function openApp(viewport, localeCode) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    isMobile: viewport.key === "phone",
    hasTouch: true
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.stack || error.message));
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.locator("#launch-screen").waitFor({ state: "visible" });
  await page.locator("#locale-search").evaluate((input, code) => {
    input.value = code;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  }, localeCode);
  await page.waitForFunction(expected => document.documentElement.lang === expected, localeCode);
  await page.locator("#launch-screen").click();
  await page.locator("#launch-screen").waitFor({ state: "hidden", timeout: 2500 });
  await page.locator("#joke-heading").waitFor({ state: "visible" });
  return { page, errors };
}

async function setTheme(page, themeIndex) {
  await page.locator("#settings-button").click();
  assert.equal(await page.locator("#settings-dialog").evaluate(dialog => dialog.open), true);
  const themes = page.locator("#theme-options .theme-choice");
  assert.equal(await themes.count(), 10, "The app must expose all ten production themes");
  await themes.nth(themeIndex).click();
  await page.locator("#settings-dialog .close-dialog").click();
  assert.equal(await page.locator("#settings-dialog").evaluate(dialog => dialog.open), false);
}

async function selectCategory(page, categoryIndex) {
  const input = page.locator("#category-search");
  await input.fill("");
  const options = page.locator("#category-options button[role='option']");
  const count = await options.count();
  assert.ok(categoryIndex < count, "Requested category index must exist for this locale");
  const category = (await options.nth(categoryIndex).innerText()).trim();
  await options.nth(categoryIndex).click();
  await page.locator("#joke-heading").waitFor({ state: "visible" });
  return category;
}

async function captureOne(page, errors, viewport, locale, categoryIndex, themeIndex, ordinal) {
  const category = await selectCategory(page, categoryIndex);
  await setTheme(page, themeIndex);
  const state = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    dir: document.documentElement.dir || "ltr",
    width: document.documentElement.scrollWidth,
    viewportWidth: innerWidth,
    heading: document.querySelector("#joke-heading")?.textContent?.trim() || "",
    category: document.querySelector("#joke-category")?.textContent?.trim() || ""
  }));
  assert.equal(state.lang, locale.code, "Screenshot locale must match requested locale");
  assert.equal(state.width, state.viewportWidth, "No horizontal overflow");
  assert.ok(state.heading.length > 0 && !state.heading.includes("Loading"), "A real joke must be visible");
  assert.deepEqual(errors, [], "No browser runtime errors");

  const file = `${viewport.key}-${locale.code}-${String(ordinal).padStart(2, "0")}-theme-${String(themeIndex + 1).padStart(2, "0")}.png`;
  const path = resolve(outputRoot, viewport.key, file);
  await page.screenshot({ path, fullPage: false, animations: "disabled" });
  const bytes = await readFile(path);
  assert.ok(bytes.length <= viewport.maxBytes, file + ": exceeds RuStore file-size limit");
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  manifest.push({
    device: viewport.key,
    width: viewport.width,
    height: viewport.height,
    orientation: viewport.orientation,
    locale: locale.code,
    market: locale.market,
    category,
    themeIndex: themeIndex + 1,
    file,
    bytes: bytes.length,
    sha256
  });
  console.log(`PASS ${viewport.key} ${locale.code} ${category} theme=${themeIndex + 1} ${file}`);
}

try {
  browser = await chromium.launch({ headless: true });
  for (const viewport of deviceProfiles) {
    let deviceCount = 0;
    for (const locale of localeProfiles) {
      const { page, errors } = await openApp(viewport, locale.code);
      try {
        for (let index = 0; index < locale.categoryIndexes.length; index++) {
          await captureOne(
            page, errors, viewport, locale,
            locale.categoryIndexes[index],
            locale.themeIndexes[index],
            ++deviceCount
          );
        }
      } finally {
        await page.close();
      }
    }
    assert.equal(deviceCount, 20, viewport.key + " must have 20 locale/category captures");
  }
  // Add ten more Indian-market captures per device, using the three India locales and
  // rotating across all ten themes. This makes each device library 30 images total.
  for (const viewport of deviceProfiles) {
    let ordinal = 20;
    for (let theme = 0; theme < 10; theme++) {
      const locale = localeProfiles[1 + (theme % 3)];
      const { page, errors } = await openApp(viewport, locale.code);
      try {
        await captureOne(page, errors, viewport, locale, 4 + (theme % 5), theme, ++ordinal);
      } finally {
        await page.close();
      }
    }
    assert.equal(ordinal, 30, viewport.key + " must have exactly 30 captures");
  }

  for (const viewport of deviceProfiles) {
    const captures = manifest.filter(item => item.device === viewport.key);
    assert.equal(captures.length, 30, viewport.key + " screenshot count");
    assert.ok(captures.some(item => item.locale === "ru-RU"), "Russian-market screenshots required");
    assert.ok(captures.some(item => item.market === "india"), "Indian-market screenshots required");
    assert.equal(new Set(captures.map(item => item.themeIndex)).size, 10, "All ten themes must be represented");
  }

  await writeFile(resolve(outputRoot, "manifest.json"), JSON.stringify({
    source: "JestBox production web application built from this workflow commit",
    captureMethod: "Playwright Chromium rendering the actual application UI; no mock screens or OS chrome",
    total: manifest.length,
    deviceCounts: { phone: 30, tablet: 30 },
    locales: ["ru-RU", "en-IN", "hi-IN", "ur-IN"],
    themesRepresented: 10,
    screenshots: manifest
  }, null, 2) + "\n");
  console.log("PASS: 60 screenshots generated and validated (30 phone, 30 tablet).");
} finally {
  if (browser) await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
