import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const config = JSON.parse(await readFile(resolve(root, "capacitor.config.json"), "utf8"));
if (config.appId !== "com.jestbox.app") throw new Error(`Unexpected Android application ID: ${config.appId}`);
const parts = config.appId.split(".");
const javaRoot = resolve(root, "android/app/src/main/java");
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
const rootGradlePath = resolve(root, "android/build.gradle");
const appGradlePath = resolve(root, "android/app/build.gradle");
let rootGradle = await readFile(rootGradlePath, "utf8");
let appGradle = await readFile(appGradlePath, "utf8");
let activity = await readFile(activities[0], "utf8");
const trustedHost = "nexus-external.rustore.ru";
const repository = "https://nexus-external.rustore.ru/repository/maven-rustore-exposed";
function trusted(url) {
  try {
    const value = new URL(url);
    return value.protocol === "https:" && value.hostname === trustedHost &&
      !value.port && !value.username && !value.password &&
      value.pathname === "/repository/maven-rustore-exposed" && !value.search && !value.hash;
  } catch { return false; }
}
const urls = [...rootGradle.matchAll(/maven\s*\{\s*url\s+["']([^"']+)["']\s*\}/g)].map(match => match[1]);
if (urls.some(url => {
  try {
    const hostname = new URL(url).hostname;
    const resemblesTrustedHost = hostname === trustedHost ||
      hostname.endsWith("." + trustedHost) || hostname.startsWith(trustedHost + ".");
    return resemblesTrustedHost && !trusted(url);
  } catch { return false; }
})) throw new Error("Unexpected RuStore-like Maven repository URL.");
if (!urls.some(trusted)) {
  const marker = /(allprojects\s*\{\s*repositories\s*\{)/;
  if (!marker.test(rootGradle)) throw new Error("Could not safely locate allprojects.repositories.");
  rootGradle = rootGradle.replace(marker, `$1\n        maven { url "${repository}" }`);
}
if (!appGradle.includes("ru.rustore.sdk:appupdate:10.5.2")) {
  const marker = /(dependencies\s*\{)/;
  if (!marker.test(appGradle)) throw new Error("Could not safely locate app dependencies.");
  appGradle = appGradle.replace(marker, '$1\n    implementation "ru.rustore.sdk:appupdate:10.5.2"');
}
const packagePattern = new RegExp(`^package\\s+${config.appId.replaceAll(".", "\\.")};`, "m");
if (!packagePattern.test(activity)) throw new Error("MainActivity package does not match the canonical application ID.");
if (!activity.includes("registerPlugin(RuStoreAppUpdatePlugin.class)")) {
  const classMarker = /public class MainActivity extends BridgeActivity\s*\{/;
  if (!classMarker.test(activity)) throw new Error("Unexpected MainActivity shape; refusing plugin registration.");
  const onCreateMarker = /public void onCreate\(Bundle savedInstanceState\)\s*\{/;
  if (onCreateMarker.test(activity)) {
    activity = activity.replace(onCreateMarker, match => `${match}\n        registerPlugin(RuStoreAppUpdatePlugin.class);`);
  } else {
    if (!activity.includes("import android.os.Bundle;")) activity = activity.replace(packagePattern, match => `${match}\n\nimport android.os.Bundle;`);
    activity = activity.replace(classMarker, `public class MainActivity extends BridgeActivity {\n    @Override\n    public void onCreate(Bundle savedInstanceState) {\n        registerPlugin(RuStoreAppUpdatePlugin.class);\n        super.onCreate(savedInstanceState);\n    }\n`);
  }
}
const source = resolve(dirname(fileURLToPath(import.meta.url)), "../native/rustore-app-update/RuStoreAppUpdatePlugin.java");
const targetDirectory = resolve(javaRoot, ...parts);
await mkdir(targetDirectory, { recursive: true });
await cp(source, resolve(targetDirectory, "RuStoreAppUpdatePlugin.java"));
const finalRepositoryUrls = [...rootGradle.matchAll(/maven\s*\{\s*url\s+["']([^"']+)["']\s*\}/g)].map(match => match[1]);
if (!finalRepositoryUrls.some(trusted) ||
    !activity.includes("registerPlugin(RuStoreAppUpdatePlugin.class)") ||
    !appGradle.includes("ru.rustore.sdk:appupdate:10.5.2")) {
  throw new Error("RuStore App Update integration invariants failed.");
}
await Promise.all([writeFile(rootGradlePath, rootGradle), writeFile(appGradlePath, appGradle), writeFile(activities[0], activity)]);
console.log("RuStore App Update 10.5.2 FLEXIBLE-only bridge prepared.");
