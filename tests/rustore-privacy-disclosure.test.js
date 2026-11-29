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

test("all localized privacy notices disclose the RuStore Review SDK and unresolved data boundary", async () => {
  for (const path of policyFiles) {
    const policy = await readFile(path, "utf8");
    assert.match(policy, /RuStore Reviews & Ratings/, path);
    assert.match(policy, /SDK/i, path);
    assert.match(policy, /Analytics/, path);
    assert.match(policy, /Metrics/, path);
    assert.match(policy, /RuStore/, path);
  }
});

test("app-facing privacy claims do not promise zero tracking while the SDK review gate is unresolved", async () => {
  const html = await readFile("index.html", "utf8");
  assert.doesNotMatch(html, /No Tracking|No Data Snooping/i);
  assert.match(html, /Offline-first laughs/);
  const localizedUi = await readFile("script.js", "utf8");
  assert.doesNotMatch(localizedUi, /No Tracking|No Data Snooping|Sin rastreo|Без отслеживания|Без слежки|कोई निगरानी नहीं|کوئی نگرانی نہیں|کوئی ٹریکنگ نہیں/i);
  const notice = await readFile("THIRD_PARTY_NOTICES.html", "utf8");
  assert.match(notice, /pending licence verification/i);
  assert.match(notice, /Analytics 10\.5\.0/);
  assert.match(notice, /Metrics 10\.5\.2/);
  assert.match(notice, /does not establish the licence of the separately distributed SDK artifacts/i);
  const readiness = await readFile("docs/JESTBOX-V2-READINESS.md", "utf8");
  assert.match(readiness, /Release decision: BLOCKED/);
});
