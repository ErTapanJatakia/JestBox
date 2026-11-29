import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const script = new URL("../scripts/prepare-android-rustore-review.mjs", import.meta.url);

test("RuStore Review preparation adds the pinned SDK and registers the Capacitor bridge idempotently", async () => {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-review-"));
  try {
    const java = join(root, "android/app/src/main/java/com/jestbox/app");
    await mkdir(java, { recursive: true });
    await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.jestbox.app" }));
    await writeFile(join(root, "android/build.gradle"), "allprojects {\n    repositories {\n        google()\n        mavenCentral()\n    }\n}\n");
    await writeFile(join(root, "android/app/build.gradle"), "plugins { id 'com.android.application' }\ndependencies {\n    implementation project(':capacitor-android')\n}\n");
    await writeFile(join(java, "MainActivity.java"), "package com.jestbox.app;\n\nimport com.getcapacitor.BridgeActivity;\n\npublic class MainActivity extends BridgeActivity {\n}\n");

    const first = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
    assert.equal(first.status, 0, first.stderr || first.stdout);
    const second = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
    assert.equal(second.status, 0, second.stderr || second.stdout);

    const rootGradle = await readFile(join(root, "android/build.gradle"), "utf8");
    const appGradle = await readFile(join(root, "android/app/build.gradle"), "utf8");
    const activity = await readFile(join(java, "MainActivity.java"), "utf8");
    const plugin = await readFile(join(java, "RuStoreReviewPlugin.java"), "utf8");
    assert.equal((rootGradle.match(/maven-rustore-exposed/g) || []).length, 1);
    assert.equal((appGradle.match(/ru\.rustore\.sdk:review:10\.5\.2/g) || []).length, 1);
    assert.equal((activity.match(/registerPlugin\(RuStoreReviewPlugin\.class\)/g) || []).length, 1);
    assert.match(plugin, /REQUEST_COOLDOWN_MS/);
    assert.match(plugin, /REVIEW_INFO_TTL_MS/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("RuStore Review preparation rejects a different application identity", async () => {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-review-id-"));
  try {
    await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.example.other" }));
    const result = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Unexpected Android application ID/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});



test("RuStore repository validation fails closed on a lookalike hostname", async () => {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-review-host-"));
  try {
    const java = join(root, "android/app/src/main/java/com/jestbox/app");
    await mkdir(java, { recursive: true });
    await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.jestbox.app" }));
    const untrustedHost = ["nexus-external", "rustore", "ru", "attacker", "invalid"].join(".");
    const untrustedRepository = "https://" + untrustedHost + "/repository/maven-rustore-exposed";
    await writeFile(join(root, "android/build.gradle"),
      "allprojects {\n    repositories {\n        maven { url \"" + untrustedRepository + "\" }\n    }\n}\n");
    await writeFile(join(root, "android/app/build.gradle"),
      "plugins { id 'com.android.application' }\ndependencies {\n    implementation project(':capacitor-android')\n}\n");
    await writeFile(join(java, "MainActivity.java"),
      "package com.jestbox.app;\n\nimport com.getcapacitor.BridgeActivity;\n\npublic class MainActivity extends BridgeActivity {\n}\n");

    const result = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Unexpected RuStore-like Maven repository URL/);
    const rootGradle = await readFile(join(root, "android/build.gradle"), "utf8");
    assert.ok(rootGradle.includes(untrustedRepository));
    const trustedHost = ["nexus-external", "rustore", "ru"].join(".");
    const trustedRepository = "https://" + trustedHost + "/repository/maven-rustore-exposed";
    assert.ok(!rootGradle.includes(trustedRepository));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
