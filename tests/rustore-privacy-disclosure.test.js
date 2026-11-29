import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const policyConsentPhrases = {
  "PRIVACY-POLICY.md": "explicit consent step",
  "PRIVACY-POLICY.en-IN.md": "explicit consent step",
  "PRIVACY-POLICY.es-PE.md": "consentimiento explícito",
  "PRIVACY-POLICY.es-ES.md": "consentimiento explícito",
  "PRIVACY-POLICY.ru-RU.md": "явного согласия",
  "PRIVACY-POLICY.hi-IN.md": "स्पष्ट सहमति",
  "PRIVACY-POLICY.ur-IN.md": "واضح رضامندی",
  "PRIVACY-POLICY.ur-PK.md": "واضح رضامندی"
};

test("all localized privacy notices disclose the RuStore Review SDK and unresolved data boundary", async () => {
  for (const [path, consentPhrase] of Object.entries(policyConsentPhrases)) {
    const policy = await readFile(path, "utf8");
    assert.match(policy, /RuStore Reviews & Ratings/, path);
    assert.match(policy, /SDK/i, path);
    assert.match(policy, /Analytics/, path);
    assert.match(policy, /Metrics/, path);
    assert.match(policy, /RuStore/, path);
    assert.ok(policy.includes(consentPhrase), `missing explicit-consent release gate in ${path}`);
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
  assert.match(notice, /no LICENSE, NOTICE, or COPYING files were found/i);
  const readiness = await readFile("docs/JESTBOX-V2-READINESS.md", "utf8");
  assert.match(readiness, /clause 4\.9/i);
  assert.match(readiness, /no merge or public release/i);
  const readiness = await readFile("docs/JESTBOX-V2-READINESS.md", "utf8");
  assert.match(readiness, /Release decision: BLOCKED/);
});
