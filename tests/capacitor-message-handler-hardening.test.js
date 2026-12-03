import test from "node:test";
import assert from "node:assert/strict";
import { hardenMessageHandler } from "../scripts/capacitor-message-handler-hardening.mjs";

const vulnerable = 'final String runScript = "window.Capacitor.fromNative(" + data.toString() + ")";';

test("Capacitor legacy bridge safely quotes JSON before JavaScript evaluation", () => {
  const source = [
    "private void legacySendResponseMessage(PluginResult data) {",
    "    " + vulnerable,
    "    final WebView webView = this.webView;",
    "    webView.post(() -> webView.evaluateJavascript(runScript, null));",
    "}"
  ].join("\n");
  const result = hardenMessageHandler(source);
  assert.ok(result.includes("org.json.JSONObject.quote(data.toString())"));
  assert.ok(result.includes('window.Capacitor.fromNative(JSON.parse(" + serializedData + "))'));
  assert.ok(!result.includes(vulnerable));
});

test("Capacitor bridge patch is idempotent", () => {
  const once = hardenMessageHandler("    " + vulnerable);
  assert.equal(hardenMessageHandler(once), once);
});

test("Capacitor bridge patch fails closed on unexpected upstream source", () => {
  assert.throws(() => hardenMessageHandler("private void legacySendResponseMessage(PluginResult data) {}"), /Refusing an unreviewed vendor-source patch/);
});
