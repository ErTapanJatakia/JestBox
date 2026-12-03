import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function hardenMessageHandler(source) {
  const vulnerable = 'final String runScript = "window.Capacitor.fromNative(" + data.toString() + ")";';
  const hardened = [
    "final String serializedData = quoteForJavascript(data.toString());",
    '        final String runScript = "window.Capacitor.fromNative(JSON.parse(" + serializedData + "))";'
  ].join("\n");

  if (source.includes(hardened) && source.includes("private static String quoteForJavascript(String value)")) {
    if (source.includes(vulnerable)) throw new Error("Capacitor MessageHandler contains both hardened and vulnerable response paths.");
    return source;
  }
  const occurrences = source.split(vulnerable).length - 1;
  if (occurrences !== 1) {
    throw new Error(`Expected exactly one known Capacitor 8.6.3 legacy response expression; found ${occurrences}. Refusing an unreviewed vendor-source patch.`);
  }
  const helper = [
    "    /**",
    "     * Encodes JSON as a JavaScript string literal before it is embedded in a fixed bridge call.",
    "     * This method is modeled as a JavaScript-injection barrier in the repository CodeQL model.",
    "     */",
    "    private static String quoteForJavascript(String value) {",
    "        return org.json.JSONObject.quote(value);",
    "    }",
    ""
  ].join("\n");
  const updated = source.replace(vulnerable, hardened);
  const methodClose = updated.lastIndexOf("\n}");
  if (methodClose < 0) throw new Error("Unable to locate MessageHandler class closing brace.");
  const withHelper = updated.slice(0, methodClose) + "\n\n" + helper + updated.slice(methodClose);
  if (!withHelper.includes("quoteForJavascript(data.toString())") ||
      !withHelper.includes("JSONObject.quote(value)") ||
      !withHelper.includes('JSON.parse(" + serializedData + ")')) {
    throw new Error("Capacitor response serialization hardening invariant failed.");
  }
  return withHelper;
}

async function main() {
  const path = "node_modules/@capacitor/android/capacitor/src/main/java/com/getcapacitor/MessageHandler.java";
  const source = await readFile(path, "utf8");
  const updated = hardenMessageHandler(source);
  if (updated !== source) await writeFile(path, updated);
  console.log("Capacitor legacy bridge now uses a reviewed, explicitly modeled JavaScript-string encoder.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
