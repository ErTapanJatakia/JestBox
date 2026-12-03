import test from "node:test";
import assert from "node:assert/strict";
import { hardenMessageHandler } from "../scripts/capacitor-message-handler-hardening.mjs";

const vulnerable = 'final String runScript = "window.Capacitor.fromNative(" + data.toString() + ")";';

function fixture(expression = vulnerable) {
  return [
    "public class MessageHandler {",
    "    private void legacySendResponseMessage(PluginResult data) {",
    "        " + expression,
    "        final WebView webView = this.webView;",
    "        webView.post(() -> webView.evaluateJavascript(runScript, null));",
    "    }",
    "}"
  ].join("\n");
}

test("Capacitor legacy bridge uses a dedicated JSON-to-JavaScript string encoder", () => {
  const result = hardenMessageHandler(fixture());
  assert.ok(result.includes("private static String quoteForJavascript(String value)"));
  assert.ok(result.includes("return org.json.JSONObject.quote(value);"));
  assert.ok(result.includes("quoteForJavascript(data.toString())"));
  assert.ok(result.includes('window.Capacitor.fromNative(JSON.parse(" + serializedData + "))'));
  assert.ok(!result.includes(vulnerable));
});

test("Capacitor bridge patch is idempotent", () => {
  const once = hardenMessageHandler(fixture());
  assert.equal(hardenMessageHandler(once), once);
});

test("Capacitor bridge patch fails closed on unexpected upstream source", () => {
  assert.throws(() => hardenMessageHandler(fixture("final String runScript = buildScript(data);")), /Refusing an unreviewed vendor-source patch/);
});
