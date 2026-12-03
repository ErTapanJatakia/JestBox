import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function hardenMessageHandler(source) {
  const vulnerable = 'final String runScript = "window.Capacitor.fromNative(" + data.toString() + ")";';
  const hardened = [
    "final String serializedData = org.json.JSONObject.quote(data.toString());",
    '        final String runScript = "window.Capacitor.fromNative(JSON.parse(" + serializedData + "))";'
  ].join("\n");

  if (source.includes(hardened)) {
    if (source.includes(vulnerable)) throw new Error("Capacitor MessageHandler contains both hardened and vulnerable response paths.");
    return source;
  }
  const occurrences = source.split(vulnerable).length - 1;
  if (occurrences !== 1) {
    throw new Error(`Expected exactly one known Capacitor 8.6.3 legacy response expression; found ${occurrences}. Refusing an unreviewed vendor-source patch.`);
  }
  const updated = source.replace(vulnerable, hardened);
  if (!updated.includes("JSONObject.quote(data.toString())") ||
      !updated.includes("JSON.parse(" + '" + serializedData + "' + ")")) {
    throw new Error("Capacitor response serialization hardening invariant failed.");
  }
  return updated;
}

async function main() {
  const path = "node_modules/@capacitor/android/capacitor/src/main/java/com/getcapacitor/MessageHandler.java";
  const source = await readFile(path, "utf8");
  const updated = hardenMessageHandler(source);
  if (updated !== source) await writeFile(path, updated);
  console.log("Capacitor legacy WebView response now parses a JSONObject.quote-escaped JSON string; modern WebMessageListener path is unchanged.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
