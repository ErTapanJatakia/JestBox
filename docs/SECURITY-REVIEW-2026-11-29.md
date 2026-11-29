# Internal Security Review — 29 November 2026

## Scope and assessed revision

- Repository: `ErTapanJatakia/JestBox`
- Assessed main commit: `cd56cd5e684cda6a7f487c702125771afcaed9d2`
- Change under review: PR [#123 — migrate setup-node actions to the Node 24 runtime](https://github.com/ErTapanJatakia/JestBox/pull/123)
- Merge commit: `cd56cd5e684cda6a7f487c702125771afcaed9d2`
- This is a read-only post-merge evidence reconciliation. No application source, signing identity, release version, or publication control was changed by PR #123.

## CI and maintenance outcome

- PR #123 completed **26/26 checks successfully** before merge.
- The post-merge commit completed **16/16 check runs successfully**, with zero failed checks.
- Android debug build, tablet validation, smoke tests, CodeQL (JavaScript/TypeScript, Python and Actions), OSV-Scanner, Trivy, Gitleaks, DevSkim, njsscan, zizmor, actionlint, Scorecard, SBOM generation and ZAP completed successfully.
- `actions/setup-node` was upgraded to immutable pin `949feb2413d6458794dcd2491c4babbbce0c15c1` (v7.1.0) in 11 workflow files. The project Node.js runtime remains 22; no project runtime upgrade was made.
- The post-merge ZAP job log confirms the upgraded action was used and Node.js 22.23.5 was selected. The prior Node.js 20 action-runtime deprecation warning was not present in the reviewed job log.
- Repository API checks returned no open pull requests and no open issues at the time of review. This is a tracked-backlog snapshot, not a statement that all security observations are resolved.

## OWASP ZAP DAST — post-merge evidence

- Workflow: [run #46211023698](https://github.com/ErTapanJatakia/JestBox/actions/runs/46211023698)
- Artifact: [ZAP report, artifact 15288929103](https://github.com/ErTapanJatakia/JestBox/actions/runs/46211023698/artifacts/15288929103)
- Artifact retention: 30 days; expected expiry 29 December 2026.
- Target: disposable local static build at `127.0.0.1:8080`.
- Mode: baseline plus bounded active scan, triggered by push to `main`.

| Report | High | Medium | Low | Informational | Total alert records |
|---|---:|---:|---:|---:|---:|
| Baseline | 0 | 2 | 6 | 2 | 10 |
| Bounded active | 0 | 2 | 6 | 3 | 11 |

The two Medium alert categories are missing Content Security Policy and missing anti-clickjacking response headers. Low categories are missing COEP, COOP, CORP, Permissions Policy and X-Content-Type-Options headers, plus disclosure of the local server's version. Informational categories include suspicious comments and cacheability; the active report also records User Agent Fuzzer.

These are observations against the temporary local static test server. They do not establish that the same headers are absent from an Android WebView, a production website, or any app-store service. JestBox is an Android app and this workflow does not test production hosting, authenticated flows, backend APIs, external services or all Android runtime behavior. Do not change Android code merely to alter headers emitted by the disposable test server. Reassess server headers separately if a real web-hosting architecture is introduced.

## Source SBOM — scope and metadata interpretation

- Workflow: [run #46211023560](https://github.com/ErTapanJatakia/JestBox/actions/runs/46211023560)
- Artifact: [CycloneDX and SPDX source SBOM, artifact 15290016861](https://github.com/ErTapanJatakia/JestBox/actions/runs/46211023560/artifacts/15290016861)
- CycloneDX inventory: 95 component records (73 libraries and 22 file records), representing 39 distinct name/version pairs in this generated inventory.
- Only five CycloneDX component records include an explicit licence field: Capacitor Core (MIT), Capacitor Share (MIT), Playwright and Playwright Core (Apache-2.0), and tslib (0BSD).
- The inventory includes GitHub Actions dependencies/catalogue records, with repeated workflow references to actions such as checkout, upload-artifact, setup-node, setup-java and CodeQL. Most of the 90 records without a CycloneDX licence field are therefore not the five direct JavaScript package declarations; missing metadata must not be filled with guessed licence identifiers.
- SPDX output contains 74 package records. `NOASSERTION` in SPDX licence fields means the SBOM generator did not assert a value; it is not evidence that the package is unlicensed or that a licence violation exists.
- The source-tree SBOM is not an inventory of the signed production APK. The separately protected release SBOM for the exact signed APK remains the relevant runtime dependency inventory; its four missing licence declarations remain documented without inference.

The present finding is a metadata-quality limitation of this broad source-tree inventory, not a vulnerability alert. A future SBOM improvement should explicitly separate the Android release runtime dependency inventory from repository/CI tooling and source files, while retaining a distinct source/CI inventory if desired. Do not silently discard workflow dependencies or invent licences to make the count appear complete.

## Bearer static-analysis observations

The latest fully inspected Bearer SARIF on the immediately preceding main-line source review recorded four findings: two `javascript_lang_dangerous_insert_html` observations in `scripts/legal-markdown-renderer.mjs` and two `javascript_lang_logger_leak` observations in the joke-diversity and Android-version preparation scripts.

Source review of the current main tree confirms:

- The legal Markdown renderer creates DOM nodes, uses text nodes / `textContent`, restricts link protocols to `https`, `http`, `mailto` and `tel`, and fixes the WCAG image path. It does not use an HTML-string insertion sink in the reviewed implementation.
- The diversity audit emits aggregate locale/category counts and uniqueness metrics, not joke text or secrets.
- The Android version preparation script logs only public version name and version code.

PR #122 added hostile link-label and image-alt regression coverage. The findings are retained as reviewed static-analysis observations; they are not claimed cleared, suppressed, or formally closed. The source-level assessment is not a substitute for a new Bearer scan or confirmation of GitHub Code Scanning alert state. The GitHub connector did not expose the Code Scanning alerts endpoint during this review.

## Remaining assurance boundaries

- Green workflow conclusions establish that the configured jobs completed; they do not prove every scanner emitted zero findings.
- ZAP here is automated DAST against a disposable local static build, not a human-led penetration test.
- No production APK was rebuilt, signed, uploaded to RuStore, or published as part of PR #123 or this review.
- No production signing key or protected release gate was changed.
- The existing published v1 remains the supported baseline; v2 planning and RuStore SDK integration remain separate follow-on work.
- This review is not an independent audit, certification, or guarantee that JestBox is vulnerability-free.

## Next maintenance actions

1. Keep the Bearer observations documented and re-evaluate only if a meaningful source change can improve safety; do not weaken or suppress scanner rules to force a clean result.
2. Improve SBOM scope by separating Android release runtime dependencies from CI/tooling/source inventory, with provenance and licence metadata retained honestly.
3. Reconcile current GitHub Code Scanning alert state through the repository's Security UI when direct alert API access is available.
4. After these maintenance items are reconciled, establish the v2 baseline and review current official RuStore SDK compatibility before any integration. SDK work remains sequenced as Review, Update, Tracer (privacy assessment), then Push only if a real notification use case is established.

## Post-merge verification — PR #124 (29 November 2026)

- PR: [#124 — 29 November assurance reconciliation](https://github.com/ErTapanJatakia/JestBox/pull/124)
- Merge commit: `c3fdb31d6c5494a0033fa43c19bddd0a29787649`
- The merge commit completed **16/16 check runs successfully**, with zero failed checks.
- Workflows included CodeQL for JavaScript/TypeScript, Python and GitHub Actions; OSV-Scanner; Trivy; Gitleaks; DevSkim; njsscan; zizmor; actionlint; Scorecard; source SBOM generation; Android build; tablet validation; and ZAP.
- The CodeQL analysis jobs completed successfully. This is a workflow execution result, not proof that the repository's Code Scanning alert list is empty or that any alert was formally closed. The Code Scanning alerts endpoint remained unavailable through the repository connector during this review.
- No Bearer workflow ran in this post-merge set. The latest Bearer SARIF observations described above remain the last inspected Bearer evidence; the njsscan workflow is a separate scanner and must not be represented as a fresh Bearer run.

### Android build and packaged manifest verification

- Workflow: [Android debug build run #46212542566](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212542566)
- Artifact: [debug APK, unsigned release APK and manifest assessment — artifact 15290591545](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212542566/artifacts/15290591545)
- Android build job completed successfully, including dependency-free regression tests, pinned Capacitor toolchain setup, asset preparation, native project generation, branding, native synchronization, MobSF-driven hardening, debug APK assembly, debug APK signature/alignment verification, unsigned release APK assembly and packaged release-manifest/config verification.
- Manifest assessment recorded application ID `com.jestbox.app`, min SDK 29, target SDK 36, `allowBackup=false`, no declared sensitive permissions, no enabled cleartext traffic, and a non-debuggable unsigned release APK.
- The artifact includes an unsigned release APK. The debug APK's signature verification does not imply that the unsigned release APK is signed. Neither APK was production-signed, uploaded to RuStore, or published in this run.
- Artifact retention is three days; expected expiry 2 December 2026. This short-lived CI artifact is not a replacement for the protected production release evidence.

### Fresh source and Android runtime SBOM evidence

- Source-tree SBOM workflow: [run #46212542546](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212542546) · [artifact 15290342113](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212542546/artifacts/15290342113).
- The fresh source CycloneDX inventory contains 95 component records (73 libraries and 22 file records), 39 distinct name/version pairs, five records with declared licence metadata and 90 without. The SPDX inventory contains 74 package records. This broad inventory includes source and repository/CI catalogue material; it is not the Android runtime dependency list.
- Android runtime SBOM validation: [unsigned release SBOM run #46212029993](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212029993) · [artifact 15290133742](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212029993/artifacts/15290133742).
- The runtime CycloneDX 1.6 SBOM contains 72 Maven components, including 50 AndroidX components, and 285 dependency relationships. Four components have no declared licence metadata. No licence was inferred.
- The binding records the exact unsigned APK SHA-256 `b839fda581c36a7b2a418ff92b2fe1707e6c616f2d425dd16c75953111b899cc` and SBOM SHA-256 `1db256863ed2502f0281f5ac332fb5b86a0f88d5a7c4fa514ae61d2ee0cebc0a`, source commit `c40dbadba0e0548294b3b3c3d35d1615dc2be9ad`, package `com.jestbox.app`, version `1.1`, version code `2`. The binding explicitly states that it binds the dependency graph to the supplied APK bytes; it does not assert that the APK is signed.
- The runtime and source SBOMs serve different purposes. Keep both scopes explicit. Do not merge their component counts, discard CI dependencies without explanation, or assign guessed licence identifiers.

### Fresh OWASP ZAP DAST evidence

- Workflow: [run #46212542541](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212542541) · [artifact 15290556796](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212542541/artifacts/15290556796).
- Target: isolated local static application instance started by the workflow, not a public production website or an authenticated backend.
- Baseline report: 0 High, 2 Medium, 6 Low, 2 Informational (10 alert categories).
- Bounded active report: 0 High, 2 Medium, 6 Low, 3 Informational (11 alert categories).
- Medium categories: Content Security Policy header not set; missing anti-clickjacking header.
- Low categories: missing/invalid COEP, COOP, CORP, Permissions Policy and X-Content-Type-Options headers; local server version disclosure.
- Informational categories: suspicious comments and cacheable content; active scan also records User Agent Fuzzer.
- These are local test-server observations. They do not establish the same conditions in Android WebView, a production service, or RuStore. Do not modify application code to manipulate disposable test-server headers. The active scan did not report a High severity category in this run; that does not mean the target is vulnerability-free.

### Tablet validation

- Workflow: [tablet responsive validation run #46212542647](https://github.com/ErTapanJatakia/JestBox/actions/runs/46212542647).
- Tablet layout/browser validation and screenshot capture completed successfully; screenshots were retained in the workflow artifact.
- This is automated viewport validation, not a substitute for hands-on testing across physical devices and Android versions.

### Current assurance disposition

- PR #124 is merged and its 16/16 post-merge checks are successful.
- The source and Android runtime SBOMs are now explicitly distinguished, with four runtime licence metadata gaps retained as unknown.
- ZAP's test-server header observations remain documented and scoped to the local static target.
- Bearer observations remain open as reviewed static-analysis observations; no fresh Bearer run or formal alert closure is claimed.
- CodeQL jobs completed, but current GitHub Code Scanning alert states remain unverified through the available connector.
- No production signing, release version change, RuStore upload/publication, deployment, or SDK integration occurred.

