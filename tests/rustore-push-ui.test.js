import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en-US", "es-PE", "ru-RU", "es-ES", "en-IN", "hi-IN", "ur-IN", "ur-PK"];

test("push notifications have a visible opt-in control localized for all supported locales", async () => {
  const html = await readFile("index.html", "utf8");
  const script = await readFile("script.js", "utf8");
  assert.match(html, /id="push-enable-button"/);
  assert.match(html, /id="push-notifications-status"/);
  assert.match(html, /id="push-disable-button"/);
  for (const locale of locales) {
    assert.match(script, new RegExp('"' + locale + '"\\s*:\\s*\\{[^}]*enable:', "s"), locale);
  }
  const bridge = await readFile("share-bridge.entry.js", "utf8");
  assert.match(bridge, /registerPlugin\("RuStorePush"\)/);
  assert.match(bridge, /window.JestBoxNativePush/);
  assert.match(script, /window.JestBoxNativePush/);
  assert.match(script, /requestNotificationPermission\(\)/);
  assert.match(script, /disableNotifications\(\)/);
  assert.match(script, /push-disable-button/);
  for (const locale of locales) {
    assert.match(script, new RegExp('"' + locale + '"\\s*:\\s*\\{[^}]*disableFailed:', "s"), locale);
    assert.match(script, new RegExp('"' + locale + '"\\s*:\\s*\\{[^}]*permissionRevoked:', "s"), locale);
  }
  assert.match(script, /getNotificationPermissionStatus\(\)/);
});

test("push permission is not requested automatically on startup", async () => {
  const script = await readFile("script.js", "utf8");
  assert.match(script, /applyPrefs\(\);applyLocale\(\);refreshPushStatus\(\);/);
  assert.doesNotMatch(script, /refreshPushStatus\(\);[^]*requestNotificationPermission\(\)/);
  const plugin = await readFile("native/rustore-push/RuStorePushPlugin.java", "utf8");
  assert.match(plugin, /putBoolean\(OPT_IN, true\)/);
  assert.match(plugin, /requestPermissionForAlias\("notifications"/);
});

test("all localized privacy notices disclose optional RuStore push processing", async () => {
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
    assert.match(policy, /RuStore/i, path);
    assert.match(policy, /token|токен|ٹوکن|टोकन/i, path);
    assert.match(policy, /server|servidor|сервер|سرور|सर्वर/i);
  }
});
