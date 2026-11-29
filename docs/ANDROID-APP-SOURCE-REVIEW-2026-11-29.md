# JestBox Android App Source and Post-Merge Review — 29 November 2026

## Scope and conclusion

- Repository: `ErTapanJatakia/JestBox`
- Main commit reviewed: `3ea7fcf327e596c57ccd6ad986403a9cf174fbbf` (PR #125 merge)
- Product: published Android application, package `com.jestbox.app`
- Review: source, packaged-manifest, workflow and artifact evidence.
- No production signing, APK upload, RuStore publication, deployment, or SDK integration was performed.

This is a scoped engineering assessment, not an independent audit, human-led penetration test, certification, or guarantee that the app is vulnerability-free.

## Post-merge verification

PR #125 passed 26/26 checks before merge. Its merge commit completed 16/16 post-merge checks successfully, with zero failures.

- [PR #125](https://github.com/ErTapanJatakia/JestBox/pull/125)
- [Post-merge Android debug run #46215390853](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390853)
- [Post-merge ZAP run #46215390864](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390864)
- [Post-merge source SBOM run #46215390819](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390819)
- [Post-merge njsscan run #46215390834](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390834)

## Application source and privacy review

### Network and data flow

Reviewed entry points: `index.html`, `script.js`, `jokes.js`, `locale-detection.js`, `share-bridge.entry.js`, and `capacitor.config.json`.

- The app is offline-first; joke content is bundled locally.
- Reviewed `script.js` contains no `fetch()`, `XMLHttpRequest`, `WebSocket`, cookie access, `innerHTML`, `outerHTML`, `eval()`, `new Function()`, or `postMessage()` usage.
- Selected locale and non-sensitive display/accessibility preferences are stored locally under `jestbox.preferences.v1`. These are preferences, not credentials or user profiles; storage is not represented as encrypted.
- Locale detection reads browser/WebView language preferences only. It does not request location permission or access geolocation.
- Copy and share are user-initiated. Copy writes the displayed joke to the system clipboard and does not read existing clipboard contents. Capacitor Share delegates to the operating system's share mechanism; recipient selection and subsequent processing are outside JestBox's control.
- Reviewed app source does not implement account registration, analytics, advertising, telemetry, or external API calls. The packaged manifest assessment still shows INTERNET permission; permission presence alone is not proof of app-initiated network traffic. Reassess if remote services or SDKs are introduced.

### Rendering, validation and input handling

- Dynamic joke, locale, category, theme, and status content is assigned through text properties or DOM node construction in reviewed app code.
- The legal Markdown renderer creates DOM elements, uses text nodes and `textContent`, and permits only `https`, `http`, `mailto`, and `tel` link protocols. The WCAG image path is fixed to a local asset.
- PR #122 added hostile link-label and image-alt regression coverage. No HTML-string insertion sink was found in the reviewed renderer.
- Local preference JSON parsing is guarded; theme and text-scale values are normalized, and locale values are checked against supported locales.
- This standalone Android app has no server-side API authorization or tenant boundary to assess. That is not a substitute for backend review if a backend is added.

### Packaged Android manifest

The post-merge Android artifact includes a debug APK and an unsigned release APK. The packaged manifest assessment reports:

| Property | Observed result |
|---|---|
| Application ID | `com.jestbox.app` |
| Minimum SDK / target SDK | 29 / 36 |
| Backup | `allowBackup=false` |
| Cleartext traffic | Not enabled by target SDK default |
| Custom network security config | Not declared |
| Exported application components | Launcher activity only |
| FileProvider | Not exported |
| ProfileInstallReceiver | Not exported |
| InitializationProvider | Not exported |
| Declared permissions | `INTERNET` and app-specific `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` |
| Sensitive permission review | None detected |
| Manifest verifier | Passed |

The manifest report identifies `app-release-unsigned.apk`. Debug APK signature/alignment verification does not mean the release APK is signed. No production signing occurred in this run.

[Android artifact 15291573047](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390853/artifacts/15291573047) has three-day retention from 29 November 2026; download it before expiry if exact build evidence is needed.

## Scanner and SBOM evidence

### njsscan

[Run #46215390834](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390834) produced a JSON report with no scanner errors and empty `nodejs` and `templates` finding collections. This is njsscan evidence only, not a Bearer scan.

### Bearer

The latest fully inspected Bearer SARIF remains PR #122 [run #46176471384](https://github.com/ErTapanJatakia/JestBox/actions/runs/46176471384), [artifact 15276270687](https://github.com/ErTapanJatakia/JestBox/actions/runs/46176471384/artifacts/15276270687). It contained four observations: two DOM-construction rule hits in `scripts/legal-markdown-renderer.mjs` and two logger rule hits in the joke-diversity and Android version preparation scripts.

Source and regression evidence supports a contextual false-positive assessment for the reviewed use cases. Findings remain tracked. PR #125 was documentation-only and did not match the Bearer workflow's source-path filters; no fresh Bearer scan ran on this merge. No observation is claimed cleared, suppressed, or formally closed.

### ZAP

- [Run #46215390864](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390864)
- [Artifact 15291762095](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390864/artifacts/15291762095)
- Target: disposable local static build at `127.0.0.1:8080`, not a production website, API backend, authenticated service, or Android WebView runtime.

| Report | High | Medium | Low | Informational | Total alert categories |
|---|---:|---:|---:|---:|---:|
| Baseline | 0 | 2 | 6 | 2 | 10 |
| Bounded active | 0 | 2 | 6 | 3 | 11 |

The two Medium categories are missing CSP and anti-clickjacking response headers. Low categories are missing COEP, COOP, CORP, Permissions Policy and X-Content-Type-Options headers, plus local server version disclosure. Informational categories include suspicious comments and cacheability; active scan additionally records User Agent Fuzzer. These are test-server observations, not Android runtime vulnerabilities. Do not change app code merely to manipulate disposable test-server headers.

### SBOM

- [Source SBOM run #46215390819](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390819)
- [Source SBOM artifact 15291319266](https://github.com/ErTapanJatakia/JestBox/actions/runs/46215390819/artifacts/15291319266)
- CycloneDX source inventory: 95 component records; SPDX source inventory: 74 package records.
- This broad source-tree inventory is not the dependency inventory of the published/signed APK.
- The separately generated Android release-runtime SBOM contains 72 components; four components lack declared licence metadata. Do not infer or invent missing licence values.

Keep source/CI inventory and Android release-runtime inventory separate. Improve provenance and licence metadata without dropping workflow dependencies or silently changing inventory scope.

## Remaining limitations and follow-up

1. The GitHub connector has not exposed an authoritative Code Scanning alerts listing. Successful CodeQL jobs and “no new alerts in code changed by this pull request” messages do not establish zero open historical alerts.
2. Bearer observations remain tracked pending a fresh scan and, where applicable, authoritative alert disposition.
3. ZAP targets a local static test server; production server headers, backend security, authenticated flows and real-device WebView behavior are outside its scope.
4. This source/artifact review does not replace physical-device runtime testing, TLS interception assessment, accessibility user testing, or a human-led penetration test.
5. The published v1 remains the baseline. Do not initiate production signing, RuStore upload/publication, or SDK integration as part of this review.

## V2 sequencing

V2 planning follows completion of v1 maintenance and assurance reconciliation. Before implementation, review current official RuStore SDK compatibility and assess privacy, permissions, consent, data flows, and rollback behavior. The agreed order remains Review, Update, Tracer (privacy assessment first), then Push only if a genuine user-notification use case is established.


## PR #126 post-merge reconciliation — 29 November 2026

- [PR #126](https://github.com/ErTapanJatakia/JestBox/pull/126) merged into `main`.
- Merge commit: `90687bc97f050cfc172e2301bdf77b02d8ef5c5d`.
- PR checks: 26/26 successful, zero failures.
- Merge-commit checks: 16/16 successful, zero failures.
- [Post-merge Android debug run #46216190269](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190269), [artifact 15292280654](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190269/artifacts/15292280654). The debug APK build, signature/alignment/checksum verification, and unsigned release APK assembly/validation all completed successfully. The release APK remains unsigned; this was not a production-signing or RuStore-publication run. The debug artifact has short retention and is expected to expire on 2 December 2026.
- [Post-merge ZAP run #46216190225](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190225), [artifact 15292235669](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190225/artifacts/15292235669). The workflow completed against the disposable local application target; it does not represent production hosting, a backend, authenticated flows, or a real-device WebView assessment.
- [njsscan run #46216190255](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190255), [artifact 15291213999](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190255/artifacts/15291213999). This is njsscan, not Bearer.
- [Source SBOM run #46216190213](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190213), [artifact 15291803222](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190213/artifacts/15291803222).
- [Tablet validation run #46216190212](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190212), [artifact 15291673709](https://github.com/ErTapanJatakia/JestBox/actions/runs/46216190212/artifacts/15291673709).

### Bearer finding disposition after source review

The latest inspected Bearer SARIF remains [PR #122 run #46176471384](https://github.com/ErTapanJatakia/JestBox/actions/runs/46176471384), artifact 15276270687. Four observations remain:

| Rule | Location | Source-level disposition |
|---|---|---|
| `javascript_lang_dangerous_insert_html` | `scripts/legal-markdown-renderer.mjs` (two DOM insertion locations) | The renderer constructs fixed DOM elements, uses text nodes and `textContent`, validates link protocols, and assigns image attributes with DOM APIs. No HTML-string parsing sink was identified. PR #122 added hostile label/alt regression coverage. |
| `javascript_lang_logger_leak` | `scripts/audit-joke-diversity.mjs` | The CLI intentionally emits an aggregate content-quality report: locale/category identifiers, joke counts, distinct-line counts and uniqueness ratios. It does not emit joke text, credentials, personal data or secrets. The report is a documented diagnostic output, not an application telemetry channel. |
| `javascript_lang_logger_leak` | `scripts/prepare-android-release-version.mjs` | The CLI emits only public Android version name and version code after preparing the generated Gradle configuration. These are release metadata, not secrets. |

No code change is justified solely to evade these rules: replacing safe DOM APIs or removing useful aggregate CLI output would not improve the security properties. The four observations are therefore assessed as contextual false-positive candidates by source review, but remain in the scanner evidence and have not been suppressed or represented as formally closed. No fresh Bearer run occurred on PR #126: the check named “Scan JavaScript and Node.js security patterns” was njsscan, and the Bearer workflow is separately path-filtered. A future source change should trigger the configured Bearer evaluation.

### Code Scanning alert-state boundary and backlog

CodeQL and other scanner workflow checks on PR #126 completed successfully. Their PR annotations state that no new alerts were found in the changed code; this does not prove that the repository has zero historical open Code Scanning alerts. The available connector still does not provide an authoritative alerts listing, so historical alert closure remains unverified. No dismissal, suppression, or closure is claimed.

At this reconciliation, GitHub search returned no open pull requests and no open issues. This is a repository backlog snapshot, not a claim that all scanner alerts are closed.

No application code, dependency, workflow policy, release version, signing identity, production signing, APK upload, RuStore publication, deployment, or SDK integration changed as part of this reconciliation.


## RuStore Review SDK source-flow reassessment — PR #129

PR #129 introduces a narrowly scoped native RuStore Reviews & Ratings SDK 10.5.2 bridge. The existing JavaScript app does not gain direct fetch/XHR/WebSocket calls; the native SDK can communicate with RuStore only after the in-session engagement threshold is reached. JestBox passes no joke text, clipboard content, locale preference, or user-entered content to the SDK. The SDK does not return the user's rating value or review text to the app.

The app stores only a private local timestamp to enforce a 24-hour request cooldown. The bridge has no user-visible error path and continues normal app operation if preparation or launch fails. The repository-owned bridge source does not directly declare Android permissions; however, the resolved SDK dependency manifests add entries to the final merged manifest, including ACCESS_NETWORK_STATE and RECEIVE_BOOT_COMPLETED. This changes the previous network boundary: the app is no longer strictly free of application-runtime third-party network SDKs once this optional flow is invoked. The exact per-AAR permission origins are recorded as pending provenance review below.

Provider-side payload fields, retention and processing location are not fully specified in the public integration guide. Confirm those details and update the privacy notice before any public release containing an enabled Review flow. SDK licence/notice attribution must also be verified from the resolved artifact and terms; do not infer a licence.


## RuStore Review SDK resolved dependency and manifest impact — PR #129

The unsigned release SBOM for PR #129 (source commit 61bdb76ebc7b621e0ba3aae5fb049ccebd72bba3) resolves six RuStore runtime modules: review 10.5.2, activitylauncher 10.5.2, analytics 10.5.0, core 10.5.0, metrics 10.5.2, and reactive 10.5.0. The SBOM contains 80 components and 308 relationships; ten records lack declared licence metadata, comprising four generated Android project components and all six RuStore modules. No licence is inferred.

The release manifest verifier observed ACCESS_NETWORK_STATE, INTERNET, RECEIVE_BOOT_COMPLETED, and the app-specific DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION. It also observed non-exported RuStoreActivityLauncher, SendMetricsEventJobService, and androidx.startup.InitializationProvider components. The launcher activity remains the only exported application component in this verifier output. Per-AAR provenance is now established in the dedicated SDK provenance artifact and detailed below.

The Review SDK public guide does not fully disclose provider-side data categories, payloads, retention, or processing locations. RuStore's app-publication data-category guidance requires developers to declare user data transmitted through libraries/SDKs regardless of recipient. The current privacy notice and RuStore data-category declaration therefore remain release blockers pending vendor evidence. The feature is not approved for v2 public distribution.


### Per-AAR provenance and licensing evidence — 29 November 2026

The dedicated provenance artifact from Android release SBOM run 46221671973 (artifact 15294442449) contains all six resolved RuStore AAR manifests and POMs plus the Gradle manifest-merger report. The unsigned APK/SBOM binding artifact is 15293644683. It binds source merge commit 339f0d568adeac9321d7050d6c3eb2b130929ffa, package com.jestbox.app, version 1.1/code 2, unsigned APK SHA-256 b7b03f463548945d50ee495c36141e90733c62b83c9b73e92854c832aa14a4de, and SBOM SHA-256 4f762427444182fa4daf79b6c226c526a7763a94ed740e7cd142be53d94be8ce. The runtime SBOM has 80 components and 308 relationships; ten entries have no declared licence metadata, including all six RuStore modules.

Manifest origin is now established:
- metrics 10.5.2 declares ACCESS_NETWORK_STATE, RECEIVE_BOOT_COMPLETED, INTERNET, and the non-exported SendMetricsEventJobService protected by BIND_JOB_SERVICE. INTERNET was already declared by JestBox; the two additional permissions originate in metrics 10.5.2.
- activitylauncher 10.5.2 adds non-exported RuStoreActivityLauncher.
- analytics 10.5.0 adds a package-visibility query for ru.vk.store.provider.analytics.AnalyticsProvider.
- review 10.5.2 adds a package-visibility query for ru.vk.store.provider.review.RemoteReviewFlowProvider.
- core 10.5.0 adds package queries for ru.vk.store and ru.vk.store.qa plus an HTTPS browser intent query.
- AndroidX InitializationProvider is not a RuStore component; its metadata comes from emoji2, lifecycle-process, and profileinstaller.

None of the six RuStore POMs contains a Maven licenses element. The SBOM consequently reports no licence metadata for these modules. The public GitFlic sample repository states that the sample software is MIT-licensed; that licence does not establish the licence of the separately distributed Maven SDK artifacts. Do not attribute MIT (or any other licence) to the SDK without the vendor's SDK terms or written confirmation. The build provenance currently captures AAR manifests and POMs; embedded AAR licence/NOTICE files are being checked separately.

The official Review SDK example also says the app ID and signing certificate must match the app published in RuStore. The CI debug APK is debug-signed and the release candidate is unsigned; no production signing was run. Therefore the SDK's live review flow has not been end-to-end tested against RuStore. Do not sign a candidate or submit it for testing without the separate release-signing authorization.


## RuStore developer agreement: explicit-consent gate — 29 November 2026

The official RuStore developer distribution agreement, clause 4.9, states that the developer must not transmit user personal or technical information without the user's explicit consent. Clause 5.13 clarifies that RuStore SDK documentation provides integration methodology and examples, not a complete answer to every implementation question; RuStore may provide technical consultation. Official agreement: https://www.rustore.ru/help/legal/devs/developers-agreement (clauses 4.9 and 5.13). Review SDK guide: https://www.rustore.ru/help/en/sdk/reviews-ratings/kotlin-java/10-5-2. RuStore data-category declaration guidance: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app/declare-app-permissions/data-categories.

The current candidate calls requestReviewFlow() after 8 deliberate joke changes and launchReviewFlow() after 16 in the same session. There is no explicit user-consent step before the first SDK call. The public guide does not establish whether the Analytics/Metrics modules transmit personal or technical information, the exact fields, initialization/boot triggers, recipients, retention, processing locations, or transfer destinations. Do not assume the repeated joke interactions constitute explicit consent to unknown technical data processing. This is a hard release blocker: obtain written vendor data-flow and consent guidance, then implement an accurate just-in-time disclosure/consent mechanism if required before any SDK request is made. No merge or public release until this is resolved.

The final release candidate in run 46222395790 is still unsigned: APK SHA-256 fd7e7e1ccef92f3419dfb4710de0a7346fa1cd958a13f5f92d8336c2c10ead44; SBOM SHA-256 4e2ccbcf02754710deb3d45f1e254038ba0b02c0b872585ff3433f2447623093; source merge commit 2a87a867f4487b480f72e7e2c79412d66f4229b8; package com.jestbox.app; version 1.1/code 2. Runtime SBOM: 80 components, 308 relationships, 10 without declared licence metadata. Provenance artifact 15294264449 contains the six AAR manifests, POMs and manifest-merger report. The POMs contain no licenses element, and the AAR archive scan found no LICENSE/NOTICE/COPYING entries. RuStore's sample-project MIT licence does not establish the licence of the SDK binaries. Vendor SDK terms and attribution remain mandatory before release.


## Final PR #129 verification evidence — 29 November 2026

PR #129 head a657a440f70d32a2d8af59fc87869d3e9ff76492 completed **16/16 workflow runs successfully** (workflow set run on merge ref f90b7a21293a66eb803574d430d218498bc2bf2f). This is CI validation of the proposed change, not approval to merge or release.

- Android debug build passed, including debug APK signature/alignment/checksum validation. Unsigned release candidate build passed.
- Android release SBOM validation passed. Runtime SBOM: CycloneDX 1.6, 80 components, 308 relationships, 10 entries without declared licence metadata (six RuStore modules and four generated Android project entries). Binding: APK SHA-256 f3262b6cca26bde725fe8562d974969884c1e1cb6a566d45bf92d27d3f5fbb1b; SBOM SHA-256 4f8caaaac796c64a43cdc0db423ff6944afe3fb205c0dfdc422e918a7ead55e4; source merge commit f90b7a21293a66eb803574d430d218498bc2bf2f; package com.jestbox.app; version 1.1/code 2. The binding explicitly does not assert that the supplied APK is signed.
- SDK provenance artifact 15295110172 confirms the six AAR manifests and POMs. No POM has a Maven licenses element; no LICENSE, NOTICE, or COPYING file was found in the six AAR archives. The sample project's MIT licence is not evidence of the SDK binaries' licence.
- OWASP ZAP run 46222777269 / artifact 15295040265: passive baseline only against disposable local static build 127.0.0.1:8080; 0 High, 2 Medium, 6 Low, 2 Informational. Active scan was skipped on this PR event. Not production hosting, backend, authenticated flow, or Android WebView runtime.
- Bearer run 46222777371 / artifact 15294279875: five SARIF findings. Two existing dangerous_insert_html observations in scripts/legal-markdown-renderer.mjs:124 and :167; reviewed DOM construction/textContent/URL allowlist plus hostile-content regression coverage remains in place. One observable_timing observation at scripts/prepare-android-rustore-review.mjs:45 is a comparison of parsed public repository URL fields against fixed public constants; it involves no secret or authentication value and is retained as a contextual false-positive candidate, not suppressed. Two logger_leak observations are the existing aggregate joke-diversity CLI output and public version name/code output. No finding is claimed cleared or formally closed.
- CodeQL alerts #166 and #167 previously pointed at substring-based repository URL checks. The source now parses URLs and validates HTTPS, exact host, port, path, credentials, query and fragment, with a lookalike-host regression test. The connector did not provide authoritative current Code Scanning alert state; do not claim formal alert closure.
- DevSkim run 46222777282 / artifact 15294905991: 0 errors, 1 warning, 35 notes. The warning is an http://localhost URL in tests/test_android_apk_config_verifier.py (a local-origin test fixture). Notes are debug-string detections in tests/workflows and a fixed-delay UI toast timeout in script.js; these are source-reviewed contexts, not automatically cleared scanner alerts.
- Trivy run 46222777294 / artifact 15294543055: five licence-classification notes only (Playwright/Playwright Core Apache-2.0, Capacitor Core/Share MIT, tslib 0BSD); no vulnerability findings. OSV-Scanner run 46222777273 / artifact 15293744325: zero results. Gitleaks run 46222777286 / artifact 15294647024: zero results. njsscan run 46222777395 / artifact 15294642123: zero results.
- JestBox validation, tablet screenshots, Dependency Review, actionlint, zizmor, OpenSSF Scorecard and Syft completed successfully.

The Review SDK's live flow has not been end-to-end tested: RuStore's official example requires the application ID and signing certificate to match the published app, while CI's debug APK is debug-signed and the release candidate is unsigned. No production signing or store submission was performed.

**Release decision remains BLOCKED.** The current code calls requestReviewFlow() after 8 deliberate joke changes without an explicit-consent step. RuStore developer distribution agreement clause 4.9 requires explicit consent before transmitting user personal or technical information. The SDK data categories/triggers remain undisclosed, and the six SDK artifacts have no licence/notice metadata. Obtain written vendor data-flow, consent and licensing guidance; implement a precise consent gate if required; update the privacy notice and store data-category declaration; then retest. Do not merge or publish this candidate before those gates are satisfied.
