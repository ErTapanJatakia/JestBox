import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const config = JSON.parse(await readFile(resolve(root, "capacitor.config.json"), "utf8"));
if (config.appId !== "com.jestbox.app") throw new Error(`Unexpected Android application ID: ${config.appId}`);

const projectId = process.env.RUSTORE_PUSH_PROJECT_ID || "NzXZQN6scIGdWBTfSl6nyzbC62vjxFhS";
if (!/^[A-Za-z0-9_-]{20,80}$/.test(projectId)) throw new Error("Invalid RuStore Push project ID.");

const javaRoot = resolve(root, "android/app/src/main/java");
const manifestPath = resolve(root, "android/app/src/main/AndroidManifest.xml");
const rootGradlePath = resolve(root, "android/build.gradle");
const appGradlePath = resolve(root, "android/app/build.gradle");
let manifest = await readFile(manifestPath, "utf8");
let rootGradle = await readFile(rootGradlePath, "utf8");
let appGradle = await readFile(appGradlePath, "utf8");

const repository = "https://nexus-external.rustore.ru/repository/maven-rustore-exposed/";
function isTrusted(candidate) {
  try {
    const u = new URL(candidate);
    return u.protocol === "https:" && u.hostname === "nexus-external.rustore.ru" &&
      !u.port && !u.username && !u.password &&
      (u.pathname === "/repository/maven-rustore-exposed" || u.pathname === "/repository/maven-rustore-exposed/") &&
      !u.search && !u.hash;
  } catch { return false; }
}
const repoUrls = [...rootGradle.matchAll(/maven\s*\{\s*url\s+["']([^"']+)["']\s*\}/g)].map(m => m[1]);
if (repoUrls.some(url => {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return (host === "nexus-external.rustore.ru" || host.endsWith(".nexus-external.rustore.ru") ||
      host.startsWith("nexus-external.rustore.ru.")) && !isTrusted(url);
  } catch { return false; }
})) throw new Error("Unexpected RuStore-like Maven repository URL.");
if (!repoUrls.some(isTrusted)) {
  const marker = /(allprojects\s*\{\s*repositories\s*\{)/;
  if (!marker.test(rootGradle)) throw new Error("Could not safely locate allprojects.repositories.");
  rootGradle = rootGradle.replace(marker, `$1\n        maven { url "${repository}" }`);
}
if (!appGradle.includes("ru.rustore.sdk:pushclient:7.6.1")) {
  const marker = /(dependencies\s*\{)/;
  if (!marker.test(appGradle)) throw new Error("Could not safely locate app dependencies.");
  appGradle = appGradle.replace(marker, '$1\n    implementation "ru.rustore.sdk:pushclient:7.6.1"');
}

const appTag = /<application\b[^>]*>/s;
if (!appTag.test(manifest)) throw new Error("Android manifest application element missing.");
// Do not use SDK manifest auto-initialization: it bypasses JestBox's explicit opt-in.
manifest = manifest.replace(/\s*<meta-data\s+android:name="ru\.rustore\.sdk\.pushclient\.project_id"[^>]*\/>/g, "");
manifest = manifest.replace(appTag, match => {
  const existing = match.match(/\bandroid:name="([^"]+)"/);
  if (existing && existing[1] !== ".JestBoxApplication" && existing[1] !== "com.jestbox.app.JestBoxApplication") {
    throw new Error("Unexpected custom Android Application class; refusing to replace it.");
  }
  if (existing) return match;
  return match.replace(/>$/, ' android:name=".JestBoxApplication">');
});
if (!manifest.includes("JestBoxPushMessagingService")) {
  manifest = manifest.replace(
    /<\/application>/,
    '        <service android:name=".JestBoxPushMessagingService" android:exported="true" tools:ignore="ExportedService">\n            <intent-filter>\n                <action android:name="ru.rustore.sdk.pushclient.MESSAGING_EVENT" />\n            </intent-filter>\n        </service>\n    </application>'
  );
}
if (!manifest.includes("xmlns:tools=")) {
  manifest = manifest.replace(/<manifest\b/, '<manifest xmlns:tools="http://schemas.android.com/tools"');
}
// Disable optional VK backup-distributor entry points: the exported provider
// exposes a cross-app device identifier, and the arbiter receiver accepts an
// externally triggerable broadcast. JestBox retains RuStore as its distributor.
const optionalVkComponents = [
  '<provider android:name="com.vk.push.core.deviceid.contentprovider.VkpnsDeviceIdContentProvider" tools:node="remove" />',
  '<receiver android:name="ru.rustore.sdk.pushclient.internal.arbiter.ArbiterBroadcastReceiver" tools:node="remove" />'
];
for (const component of optionalVkComponents) {
  const componentName = component.match(/android:name="([^"]+)"/)?.[1];
  if (!componentName) throw new Error("Invalid optional VK component removal rule.");
  if (!manifest.includes(componentName)) {
    manifest = manifest.replace(/<\\/application>/, "    " + component + "\\n</application>");
  }
}
if (!manifest.includes("android.permission.POST_NOTIFICATIONS")) {
  manifest = manifest.replace(/<application\b/, '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n    <application');
}
if (manifest.includes("ru.rustore.sdk.pushclient.project_id") ||
    !manifest.includes('android:name="com.vk.push.core.deviceid.contentprovider.VkpnsDeviceIdContentProvider"') ||
    !manifest.includes('android:name="ru.rustore.sdk.pushclient.internal.arbiter.ArbiterBroadcastReceiver"') ||
    !manifest.includes('tools:node="remove"') ||
    !manifest.includes('android:name=".JestBoxApplication"') ||
    !manifest.includes("ru.rustore.sdk.pushclient.MESSAGING_EVENT") ||
    !manifest.includes("android.permission.POST_NOTIFICATIONS")) {
  throw new Error("RuStore Push manifest invariants failed.");
}

const packageParts = config.appId.split(".");
const activities = [];
async function find(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) await find(path);
    else if (entry.isFile() && entry.name === "MainActivity.java") activities.push(path);
  }
}
await find(javaRoot);
if (activities.length !== 1) throw new Error(`Expected one MainActivity.java; found ${activities.length}`);
let activity = await readFile(activities[0], "utf8");
const packagePattern = new RegExp(`^package\\s+${config.appId.replaceAll(".", "\\.")};`, "m");
if (!packagePattern.test(activity)) throw new Error("MainActivity package mismatch.");
if (!activity.includes("registerPlugin(RuStorePushPlugin.class)")) {
  const onCreateMarker = /public void onCreate\(\s*(?:android\.os\.)?Bundle\s+savedInstanceState\s*\)\s*\{/;
  if (onCreateMarker.test(activity)) {
    activity = activity.replace(onCreateMarker, match => match + "\n        registerPlugin(RuStorePushPlugin.class);");
  } else {
    const marker = /public class MainActivity extends BridgeActivity\s*\{/;
    if (!marker.test(activity)) throw new Error("Unexpected MainActivity shape.");
    if (!activity.includes("import android.os.Bundle;")) {
      activity = activity.replace(packagePattern, match => match + "\n\nimport android.os.Bundle;");
    }
    activity = activity.replace(marker, match => match + "\n    @Override\n    public void onCreate(Bundle savedInstanceState) {\n        registerPlugin(RuStorePushPlugin.class);\n        super.onCreate(savedInstanceState);\n    }\n");
  }
}

const sourceDir = resolve(dirname(fileURLToPath(import.meta.url)), "../native/rustore-push");
const targetDir = resolve(javaRoot, ...packageParts);
await mkdir(targetDir, { recursive: true });
await cp(resolve(sourceDir, "JestBoxPushMessagingService.java"), resolve(targetDir, "JestBoxPushMessagingService.java"));
await cp(resolve(sourceDir, "RuStorePushPlugin.java"), resolve(targetDir, "RuStorePushPlugin.java"));
const applicationSource = (await readFile(resolve(sourceDir, "JestBoxApplication.java"), "utf8"))
  .replace("__RUSTORE_PUSH_PROJECT_ID__", projectId);
if (applicationSource.includes("__RUSTORE_PUSH_PROJECT_ID__")) throw new Error("Push project ID injection failed.");
await writeFile(resolve(targetDir, "JestBoxApplication.java"), applicationSource);
await Promise.all([
  writeFile(rootGradlePath, rootGradle),
  writeFile(appGradlePath, appGradle),
  writeFile(manifestPath, manifest),
  writeFile(activities[0], activity)
]);
console.log("RuStore Push SDK 7.6.1, consent-gated Application initialization, messaging service, and notification permission bridge prepared.");
