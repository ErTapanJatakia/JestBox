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
const russianProfile = { code: "ru-RU", market: "russia", categoryIndexes: [0, 1, 2, 3, 4] };
const indiaProfiles = [
  { code: "en-IN", market: "india", categoryIndexes: [0, 1, 2, 3, 4] },
  { code: "hi-IN", market: "india", categoryIndexes: [0, 1, 2, 3, 4] },
  { code: "ur-IN", market: "india", categoryIndexes: [0, 1, 2, 3, 4] }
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
  const allCategoryLabel = await page.locator("#category-search").inputValue();
  return { page, errors, allCategoryLabel };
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

async function selectCategory(page, categoryIndex, allCategoryLabel) {
  const input = page.locator("#category-search");
  await input.fill("");
  const options = page.locator("#category-options button[role='option']");
  const labels = (await options.allTextContents()).map(label => label.trim());
  const actual = labels.map((label, index) => ({ label, index })).filter(item => item.label !== allCategoryLabel);
  assert.ok(categoryIndex < actual.length, "Requested joke category must exist for this locale");
  const selected = actual[categoryIndex];
  const category = selected.label;
  await options.nth(selected.index).click();
  await page.locator("#joke-heading").waitFor({ state: "visible" });
  return category;
}

async function captureOne(page, errors, allCategoryLabel, viewport, locale, categoryIndex, themeIndex, ordinal) {
  const category = await selectCategory(page, categoryIndex, allCategoryLabel);
  await setTheme(page, themeIndex);
  const state = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    width: document.documentElement.scrollWidth,
    viewportWidth: innerWidth,
    heading: document.querySelector("#joke-heading")?.textContent?.trim() || ""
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
    sha256: createHash("sha256").update(bytes).digest("hex")
  });
  console.log(`PASS ${viewport.key} ${locale.code} ${category} theme=${themeIndex + 1} ${file}`);
}

try {
  browser = await chromium.launch({ headless: true });
  for (const viewport of deviceProfiles) {
    let ordinal = 0;

    // Russian set: five real joke categories, each captured in three distinct themes.
    for (let themePass = 0; themePass < 3; themePass++) {
      const { page, errors, allCategoryLabel } = await openApp(viewport, russianProfile.code);
      try {
        for (let index = 0; index < russianProfile.categoryIndexes.length; index++) {
          const themeIndex = (themePass * 3 + index) % 10;
          await captureOne(page, errors, allCategoryLabel, viewport, russianProfile, russianProfile.categoryIndexes[index], themeIndex, ++ordinal);
        }
      } finally {
        await page.close();
      }
    }

    // Indian set: five categories each in Indian English, Hindi, and Indian Urdu.
    for (let localeIndex = 0; localeIndex < indiaProfiles.length; localeIndex++) {
      const locale = indiaProfiles[localeIndex];
      const { page, errors, allCategoryLabel } = await openApp(viewport, locale.code);
      try {
        for (let index = 0; index < locale.categoryIndexes.length; index++) {
          const themeIndex = (localeIndex * 3 + index * 2) % 10;
          await captureOne(page, errors, allCategoryLabel, viewport, locale, locale.categoryIndexes[index], themeIndex, ++ordinal);
        }
      } finally {
        await page.close();
      }
    }

    assert.equal(ordinal, 30, viewport.key + " must have exactly 30 captures");
    const captures = manifest.filter(item => item.device === viewport.key);
    assert.equal(captures.length, 30, viewport.key + " screenshot count");
    assert.equal(captures.filter(item => item.market === "russia").length, 15, "15 Russian screenshots required");
    assert.equal(captures.filter(item => item.market === "india").length, 15, "15 Indian-market screenshots required");
    assert.equal(new Set(captures.map(item => item.themeIndex)).size, 10, "All ten themes must be represented");
  }

  await writeFile(resolve(outputRoot, "manifest.json"), JSON.stringify({
    source: "JestBox production web application built from this workflow commit",
    captureMethod: "Playwright Chromium rendering the actual application UI; no mock screens or OS chrome",
    total: manifest.length,
    deviceCounts: { phone: 30, tablet: 30 },
    marketCountsPerDevice: { russia: 15, india: 15 },
    locales: ["ru-RU", "en-IN", "hi-IN", "ur-IN"],
    themesRepresented: 10,
    screenshots: manifest
  }, null, 2) + "\n");
  console.log("PASS: 60 screenshots generated and validated (30 phone, 30 tablet).");
} finally {
  if (browser) await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
