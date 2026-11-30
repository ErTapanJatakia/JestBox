import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en-US", "es-PE", "ru-RU", "es-ES", "en-IN", "hi-IN", "ur-IN", "ur-PK"];

test("RuStore App Update is user-initiated and available from Settings & Superpowers", async () => {
  const html = await readFile("index.html", "utf8");
  const script = await readFile("script.js", "utf8");
  const bridge = await readFile("share-bridge.entry.js", "utf8");
  const fallback = await readFile("share-bridge.bundle.js", "utf8");
  const plugin = await readFile("native/rustore-app-update/RuStoreAppUpdatePlugin.java", "utf8");

  for (const id of [
    "app-update-section",
    "app-update-check-button",
    "app-update-install-button",
    "app-update-complete-button",
    "app-update-status"
  ]) assert.match(html, new RegExp('id="' + id + '"'));

  for (const locale of locales) {
    assert.match(script, new RegExp('"' + locale + '"\\s*:\\s*\\{[^}]*check:', "s"), locale);
    assert.match(script, new RegExp('"' + locale + '"\\s*:\\s*\\{[^}]*finishFailed:', "s"), locale);
    assert.match(script, new RegExp('"' + locale + '"\\s*:\\s*\\{[^}]*downloading:', "s"), locale);
    assert.match(script, new RegExp('"' + locale + '"\\s*:\\s*\\{[^}]*cancelled:', "s"), locale);
  }

  assert.match(bridge, /registerPlugin\("RuStoreAppUpdate"\)/);
  assert.match(bridge, /window\.JestBoxNativeAppUpdate/);
  assert.match(script, /window\.JestBoxNativeAppUpdate/);
  assert.match(script, /plugin\.checkForUpdate\(\)/);
  assert.match(script, /plugin\.startFlexibleUpdate\(\)/);
  assert.match(script, /plugin\.completeFlexibleUpdate\(\)/);
  assert.match(script, /installStatus\.includes\("DOWNLOADED"\)/);
  assert.match(script, /installStatus\.includes\("DOWNLOADING"\)/);
  assert.match(script, /Number\(result\.resultCode\)===0\?x\.cancelled/);
  assert.match(fallback, /window\.JestBoxNativeAppUpdate = null/);
  assert.match(plugin, /AppUpdateType\.FLEXIBLE/);
  assert.doesNotMatch(plugin, /AppUpdateType\.(IMMEDIATE|SILENT)/);
});

test("App Update does not check automatically at startup and remains hidden outside native Android", async () => {
  const script = await readFile("script.js", "utf8");
  assert.match(script, /section\.hidden=!window\.JestBoxNativeAppUpdate/);
  assert.match(script, /\$\("#app-update-check-button"\)\.addEventListener\("click",checkAppUpdate\)/);
  const startup = script.slice(script.lastIndexOf("applyPrefs();"));
  assert.match(startup, /applyPrefs\(\);applyLocale\(\);refreshPushStatus\(\);/);
  assert.doesNotMatch(startup, /checkAppUpdate\(\)/);
});

test("all localized privacy notices describe the user-facing FLEXIBLE update flow", async () => {
  for (const path of [
    "PRIVACY-POLICY.md",
    "PRIVACY-POLICY.en-IN.md",
    "PRIVACY-POLICY.es-PE.md",
    "PRIVACY-POLICY.es-ES.md",
    "PRIVACY-POLICY.ru-RU.md",
    "PRIVACY-POLICY.hi-IN.md",
    "PRIVACY-POLICY.ur-IN.md",
    "PRIVACY-POLICY.ur-PK.md"
  ]) {
    const policy = await readFile(path, "utf8");
    assert.match(policy, /RuStore App Update|SDK App Update/i, path);
    assert.match(policy, /FLEXIBLE/, path);
    assert.doesNotMatch(policy, /does not yet expose an update-check control|no ofrece un control para comprobar actualizaciones|अभी अपडेट जाँचने का नियंत्रण उपलब्ध नहीं|пока нет элемента управления для проверки обновлений/, path);
  }
});
