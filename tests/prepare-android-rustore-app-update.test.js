import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const script = new URL("../scripts/prepare-android-rustore-app-update.mjs", import.meta.url);

test("RuStore App Update preparation is reproducible and idempotent", async () => {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-update-"));
  try {
    const java = join(root, "android/app/src/main/java/com/jestbox/app");
    await mkdir(java, { recursive: true });
    await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.jestbox.app" }));
    await writeFile(join(root, "android/build.gradle"), "allprojects {\n repositories { google(); mavenCentral() }\n}\n");
    await writeFile(join(root, "android/app/build.gradle"), "plugins { id 'com.android.application' }\ndependencies {\n}\n");
    await writeFile(join(java, "MainActivity.java"), "package com.jestbox.app;\nimport com.getcapacitor.BridgeActivity;\npublic class MainActivity extends BridgeActivity {\n}\n");
    for (let i = 0; i < 2; i++) {
      const result = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
      assert.equal(result.status, 0, result.stderr || result.stdout);
    }
    const gradle = await readFile(join(root, "android/app/build.gradle"), "utf8");
    const activity = await readFile(join(java, "MainActivity.java"), "utf8");
    const plugin = await readFile(join(java, "RuStoreAppUpdatePlugin.java"), "utf8");
    assert.equal((gradle.match(/ru\.rustore\.sdk:appupdate:10\.5\.2/g) || []).length, 1);
    assert.equal((activity.match(/registerPlugin\(RuStoreAppUpdatePlugin\.class\)/g) || []).length, 1);
    assert.ok(plugin.includes("import ru.rustore.sdk.appupdate.manager.factory.RuStoreAppUpdateManagerFactory;"));
    assert.ok(plugin.includes("RuStoreAppUpdateManagerFactory.INSTANCE.create(getActivity())"));
    assert.match(plugin, /AppUpdateType.FLEXIBLE/);
    assert.doesNotMatch(plugin, /AppUpdateType\.(IMMEDIATE|SILENT)/);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test("RuStore App Update preparation rejects a non-canonical package", async () => {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-update-id-"));
  try {
    await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.example.other" }));
    const result = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Unexpected Android application ID/);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test("RuStore App Update preparation rejects a deceptive RuStore-like repository host", async () => {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-update-host-"));
  try {
    const java = join(root, "android/app/src/main/java/com/jestbox/app");
    await mkdir(java, { recursive: true });
    await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.jestbox.app" }));
    await writeFile(
      join(root, "android/build.gradle"),
      'allprojects { repositories { maven { url "https://nexus-external.rustore.ru.attacker.invalid/repository/maven-rustore-exposed" } } }'
    );
    await writeFile(join(root, "android/app/build.gradle"), "dependencies {\\n}\\n");
    await writeFile(join(java, "MainActivity.java"), "package com.jestbox.app;\\nimport com.getcapacitor.BridgeActivity;\\npublic class MainActivity extends BridgeActivity {\\n}\\n");
    const result = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Unexpected RuStore-like Maven repository URL/);
  } finally { await rm(root, { recursive: true, force: true }); }
});
