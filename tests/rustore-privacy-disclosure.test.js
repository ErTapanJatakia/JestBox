import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const policyFiles = [
  "PRIVACY-POLICY.md",
  "PRIVACY-POLICY.en-IN.md",
  "PRIVACY-POLICY.es-PE.md",
  "PRIVACY-POLICY.es-ES.md",
  "PRIVACY-POLICY.ru-RU.md",
  "PRIVACY-POLICY.hi-IN.md",
  "PRIVACY-POLICY.ur-IN.md",
  "PRIVACY-POLICY.ur-PK.md"
];

test("localized privacy notices accurately describe the RuStore review flow", async () => {
  for (const path of policyFiles) {
    const policy = await readFile(path, "utf8");
    assert.match(policy, /RuStore'?s? Reviews & Ratings|Reviews & Ratings de RuStore|SDK RuStore Reviews & Ratings|SDK de RuStore|RuStore کا Reviews & Ratings|RuStore का Reviews & Ratings/i, path);
    assert.match(policy, /RuStore/, path);
    assert.match(policy, /JestBox/, path);
  }
});

test("app-facing privacy claims do not promise zero tracking while the review SDK is present", async () => {
  const html = await readFile("index.html", "utf8");
  assert.doesNotMatch(html, /No Tracking|No Data Snooping/i);
  assert.match(html, /Offline-first laughs/);
  const localizedUi = await readFile("script.js", "utf8");
  assert.doesNotMatch(localizedUi, /No Tracking|No Data Snooping|Sin rastreo|Без отслеживания|Без слежки|कोई निगरानी नहीं|کوئی نگرانی نہیں|کوئی ٹریکنگ نہیں/i);
  const readiness = await readFile("docs/JESTBOX-V2-READINESS.md", "utf8");
  assert.match(readiness, /Review SDK 10\.5\.2/i);
  assert.match(readiness, /does not enumerate every technical data field/i);
  assert.doesNotMatch(readiness, /Release decision: BLOCKED|hard release blocker|no merge or public release until/i);
});
