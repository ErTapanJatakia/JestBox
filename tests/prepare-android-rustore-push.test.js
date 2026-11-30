import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const script = new URL("../scripts/prepare-android-rustore-push.mjs", import.meta.url);
const projectId = "NzXZQN6scIGdWBTfSl6nyzbC62vjxFhS";

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-push-"));
  const java = join(root, "android/app/src/main/java/com/jestbox/app");
  await mkdir(java, { recursive: true });
  await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.jestbox.app" }));
  await writeFile(join(root, "android/build.gradle"), "allprojects { repositories { google(); mavenCentral() } }\n");
  await writeFile(join(root, "android/app/build.gradle"), "plugins { id 'com.android.application' }\ndependencies { }\n");
  await writeFile(join(root, "android/app/src/main/AndroidManifest.xml"),
    '<manifest xmlns:android="http://schemas.android.com/apk/res/android"><application android:allowBackup="false"></application></manifest>');
  await writeFile(join(java, "MainActivity.java"), [
    "package com.jestbox.app;",
    "import android.os.Bundle;",
    "import com.getcapacitor.BridgeActivity;",
    "public class MainActivity extends BridgeActivity {",
    "    @Override",
    "    public void onCreate(Bundle savedInstanceState) {",
    "        registerPlugin(RuStoreAppUpdatePlugin.class);",
    "        super.onCreate(savedInstanceState);",
    "    }",
    "}"
  ].join("\n") + "\n");
  return { root, java };
}

test("RuStore Push preparation is idempotent and adds SDK, service, manually configured project ID, and consent-gated initialization and opt-out bridge", async () => {
  const { root, java } = await fixture();
  try {
    for (let i = 0; i < 2; i++) {
      const result = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
      assert.equal(result.status, 0, result.stderr || result.stdout);
    }
    const gradle = await readFile(join(root, "android/app/build.gradle"), "utf8");
    const manifest = await readFile(join(root, "android/app/src/main/AndroidManifest.xml"), "utf8");
    const activity = await readFile(join(java, "MainActivity.java"), "utf8");
    const service = await readFile(join(java, "JestBoxPushMessagingService.java"), "utf8");
    const application = await readFile(join(java, "JestBoxApplication.java"), "utf8");
    const plugin = await readFile(join(java, "RuStorePushPlugin.java"), "utf8");
    assert.equal((gradle.match(/ru\.rustore\.sdk:pushclient:7\.6\.1/g) || []).length, 1);
    assert.equal((manifest.match(/ru\.rustore\.sdk\.pushclient\.project_id/g) || []).length, 0);
    assert.ok(application.includes(projectId));
    assert.match(manifest, /android:name=".JestBoxApplication"/);
    assert.doesNotMatch(manifest, /ru\.rustore\.sdk\.pushclient\.project_id/);
    assert.ok(manifest.includes("android.permission.POST_NOTIFICATIONS"));
    assert.match(manifest, /com\\.vk\\.push\\.core\\.deviceid\\.contentprovider\\.VkpnsDeviceIdContentProvider" tools:node="remove"/);
    assert.match(manifest, /ru\\.rustore\\.sdk\\.pushclient\\.internal\\.arbiter\\.ArbiterBroadcastReceiver" tools:node="remove"/);
    assert.match(service, /extends RuStoreMessagingService/);
    assert.equal((activity.match(/registerPlugin\(RuStorePushPlugin.class\)/g) || []).length, 1);
    assert.match(plugin, /requestNotificationPermission/);
    assert.match(plugin, /disableNotifications/);
    assert.match(plugin, /deleteToken\(\)/);
    assert.match(plugin, /put\("initialized", JestBoxApplication.pushInitialized\)/);
    assert.match(plugin, /JestBoxApplication.pushInitialized = false/);
    assert.match(application, /RuStorePushClient\.INSTANCE\.init/);
    assert.match(application, /notifications_opt_in/);
    assert.match(application, /POST_NOTIFICATIONS/);
    assert.doesNotMatch(application, /getToken\(\)/);
    assert.equal((activity.match(/public void onCreate\(/g) || []).length, 1);
    assert.ok(activity.indexOf("registerPlugin(RuStorePushPlugin.class)") < activity.indexOf("super.onCreate(savedInstanceState)"));
    assert.match(plugin, /requestPermissionForAlias/);
    assert.doesNotMatch(service, /Log\.|SharedPreferences|putString/);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test("RuStore Push preparation rejects a non-canonical package identity", async () => {
  const root = await mkdtemp(join(tmpdir(), "jestbox-rustore-push-id-"));
  try {
    await writeFile(join(root, "capacitor.config.json"), JSON.stringify({ appId: "com.example.other" }));
    const result = spawnSync(process.execPath, [script.pathname], { cwd: root, encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Unexpected Android application ID/);
  } finally { await rm(root, { recursive: true, force: true }); }
});
