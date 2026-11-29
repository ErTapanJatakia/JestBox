import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = process.cwd();
const config = JSON.parse(await readFile(resolve(projectRoot, "capacitor.config.json"), "utf8"));
if (config.appId !== "com.jestbox.app") {
  throw new Error(`Unexpected Android application ID: ${config.appId}`);
}

const packageParts = config.appId.split(".");
const javaRoot = resolve(projectRoot, "android/app/src/main/java");
const mainActivityFiles = [];

async function findMainActivity(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await findMainActivity(path);
    else if (entry.isFile() && entry.name === "MainActivity.java") mainActivityFiles.push(path);
  }
}
await findMainActivity(javaRoot);
if (mainActivityFiles.length !== 1) {
  throw new Error(`Expected exactly one generated MainActivity.java; found ${mainActivityFiles.length}`);
}

const rootGradlePath = resolve(projectRoot, "android/build.gradle");
const appGradlePath = resolve(projectRoot, "android/app/build.gradle");
const mainActivityPath = mainActivityFiles[0];
let rootGradle = await readFile(rootGradlePath, "utf8");
let appGradle = await readFile(appGradlePath, "utf8");
let mainActivity = await readFile(mainActivityPath, "utf8");

const mavenUrl = "https://nexus-external.rustore.ru/repository/maven-rustore-exposed";
function isExpectedRuStoreRepository(candidate) {
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === "https:" &&
      parsed.hostname === "nexus-external.rustore.ru" &&
      parsed.port === "" &&
      parsed.username === "" &&
      parsed.password === "" &&
      parsed.pathname === "/repository/maven-rustore-exposed" &&
      parsed.search === "" &&
      parsed.hash === "";
  } catch {
    return false;
  }
}
function hasExpectedRuStoreRepository(gradleContent) {
  const repositoryUrls = [...gradleContent.matchAll(/maven\s*\{\s*url\s+["']([^"']+)["']\s*\}/g)];
  return repositoryUrls.some(match => isExpectedRuStoreRepository(match[1]));
}
function hasLookalikeRuStoreRepository(gradleContent) {
  const repositoryUrls = [...gradleContent.matchAll(/maven\\s*\\{\\s*url\\s+["']([^"']+)["']\\s*\\}/g)];
  return repositoryUrls.some(match => {
    try {
      const labels = new URL(match[1]).hostname.toLowerCase().split(".");
      const resemblesRuStoreHost = labels[0] === "nexus-external" && labels[1] === "rustore" && labels[2] === "ru";
      return resemblesRuStoreHost && !isExpectedRuStoreRepository(match[1]);
    } catch {
      return false;
    }
  });
}
if (hasLookalikeRuStoreRepository(rootGradle)) {
  throw new Error("Unexpected RuStore-like Maven repository URL; refusing an untrusted repository.");
}

if (!hasExpectedRuStoreRepository(rootGradle)) {
  const repositoriesMarker = /(allprojects\s*\{\s*repositories\s*\{)/;
  if (!repositoriesMarker.test(rootGradle)) {
    throw new Error("Could not identify the generated allprojects.repositories block; refusing to guess.");
  }
  rootGradle = rootGradle.replace(repositoriesMarker, `$1\n        maven { url "${mavenUrl}" }`);
}
if (!appGradle.includes("ru.rustore.sdk:review:10.5.2")) {
  const dependenciesMarker = /(dependencies\s*\{)/;
  if (!dependenciesMarker.test(appGradle)) {
    throw new Error("Could not identify the generated app dependencies block; refusing to guess.");
  }
  appGradle = appGradle.replace(dependenciesMarker, '$1\n    implementation "ru.rustore.sdk:review:10.5.2"');
}

const expectedPackage = packageParts.join(".");
const packagePattern = new RegExp(`^package\\s+${expectedPackage.replaceAll(".", "\\.")};`, "m");
if (!packagePattern.test(mainActivity)) {
  throw new Error("Generated MainActivity package does not match capacitor.config.json.");
}
if (!mainActivity.includes("registerPlugin(RuStoreReviewPlugin.class)")) {
  const classMarker = /public class MainActivity extends BridgeActivity\s*\{/;
  if (!classMarker.test(mainActivity)) {
    throw new Error("Generated MainActivity class shape changed; refusing unsafe plugin registration.");
  }
  if (!mainActivity.includes("import android.os.Bundle;")) {
    mainActivity = mainActivity.replace(packagePattern, match => `${match}\n\nimport android.os.Bundle;`);
  }
  mainActivity = mainActivity.replace(
    classMarker,
    `public class MainActivity extends BridgeActivity {\n    @Override\n    public void onCreate(Bundle savedInstanceState) {\n        registerPlugin(RuStoreReviewPlugin.class);\n        super.onCreate(savedInstanceState);\n    }\n`
  );
}

const sourcePath = resolve(dirname(fileURLToPath(import.meta.url)), "../native/rustore-review/RuStoreReviewPlugin.java");
const targetDirectory = resolve(javaRoot, ...packageParts);
const targetPath = resolve(targetDirectory, "RuStoreReviewPlugin.java");
await mkdir(targetDirectory, { recursive: true });
await cp(sourcePath, targetPath);
await Promise.all([
  writeFile(rootGradlePath, rootGradle),
  writeFile(appGradlePath, appGradle),
  writeFile(mainActivityPath, mainActivity)
]);

const finalMainActivity = await readFile(mainActivityPath, "utf8");
if (!finalMainActivity.includes("registerPlugin(RuStoreReviewPlugin.class)") ||
    !appGradle.includes("ru.rustore.sdk:review:10.5.2") ||
    !hasExpectedRuStoreRepository(rootGradle)) {
  throw new Error("RuStore Review native integration invariants failed.");
}
console.log("RuStore Review 10.5.2 dependency and Capacitor bridge prepared; no permissions or release settings changed.");
