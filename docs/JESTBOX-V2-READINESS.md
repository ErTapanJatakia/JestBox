# JestBox v2 — Readiness and Integration Plan

**Status:** RuStore Review SDK 10.5.2 implementation validated in PR #129; App Update is the next planned integration  
**Assessment date:** 29 November 2026  
**Published baseline:** `com.jestbox.app`, version `1.1`, versionCode `2`

## 1. Purpose and guardrails

JestBox v1 is published on RuStore. V2 must be developed as a controlled successor while preserving the existing application identity, production signing identity, offline-first behavior, privacy posture, and release controls.

This document establishes the technical readiness baseline for the previously discussed RuStore SDK sequence. It is not authorization to add SDKs, change version metadata, sign a production APK, submit an update, or publish a release.

Non-negotiable constraints:

- Preserve package ID `com.jestbox.app`; do not create a second app identity.
- Preserve the existing production signing key and certificate. No key generation, rotation, export, or replacement.
- Keep development, debug, unsigned candidate, protected production signing, moderation, and publication as separate stages.
- Keep implementation and validation on the existing GitHub cloud workflow; no local-machine build requirement.
- Do not add paid APIs, hosting, analytics infrastructure, or a backend merely to support an SDK.
- Maintain offline-first joke browsing and graceful operation when RuStore is missing, unavailable, outdated, or the user is not signed in.
- Do not add telemetry, advertising, account registration, or unrelated permissions as incidental SDK side effects.
- No production signing, RuStore upload, moderation submission, or publication without a separate explicit release instruction.

## 2. V1 baseline and repository status

- Published application: `com.jestbox.app`, version `1.1`, versionCode `2`.
- Existing signing identity and release evidence are documented in `docs/ANDROID-RELEASE-SIGNING.md`.
- Main branch after v1 maintenance: `30d34b1db435d7a69850fb11f4b9e88c910140c9`.
- PRs #119–#127 are merged; latest PR #127 merge commit completed 16/16 post-merge checks successfully.
- Repository search currently returns no open PRs and no open issues.
- No identifiable v2 plan, v2 release branch, or formal GitHub Release was found in the repository search performed for this assessment.

Known assurance limitations remain visible and must not be erased by the v2 transition:

1. Four Bearer SARIF observations remain source-reviewed contextual false-positive candidates, not formally cleared or closed.
2. The connector has not exposed an authoritative historical Code Scanning alerts listing; successful CodeQL jobs do not prove zero open historical alerts.
3. ZAP evidence is scoped to a disposable local static server, not a production backend or Android WebView runtime.
4. Four Android runtime SBOM components still lack declared licence metadata; do not guess licence values.
5. CI builds and automated tests do not replace real-device testing or a human-led penetration test.

## 3. Current technical architecture

- Web application: JavaScript, bundled local joke collections, offline-first.
- Native container: Capacitor 8.6.2 (`@capacitor/core`, `@capacitor/android`, `@capacitor/cli`).
- Current repository build process generates the Android platform during CI using `npx cap add android`, then runs `npx cap sync android`.
- The generated `android/` project is not currently maintained as a committed native source tree. Android hardening is applied through repository scripts after generation/synchronization.
- Android build toolchain currently uses Java 21, Node.js 22 and Android API 36; the packaged app baseline is minSdk 29 / targetSdk 36.

### Native bridge consequence

RuStore SDKs are Kotlin/Java libraries. Capacitor 8 supports native Java/Kotlin plugins callable from JavaScript. Because the Android platform is generated afresh in CI, native SDK integration must be implemented as reproducible repository-owned source and generation steps (for example, a small local Capacitor plugin package or a fail-closed platform-generation script). A one-off edit to a generated `android/` directory is not durable and is not an acceptable implementation.

The eventual bridge must expose a narrow, typed API, validate all JS inputs, keep SDK exceptions and internal diagnostics out of user-facing UI, and provide a safe no-op/failure path on unsupported devices. No arbitrary JavaScript-to-native command execution or broad bridge surface is acceptable.

## 4. Official RuStore SDK research

The following official developer documentation was reviewed on 29 November 2026. SDK versions must be rechecked immediately before implementation; do not treat sample dependency versions as a final lock decision.

### 4.1 RuStore Ratings & Reviews — first candidate

Official documentation:
- https://www.rustore.ru/help/en/guides/sdk-reviews-ratings
- https://www.rustore.ru/help/en/sdk/reviews-ratings
- https://www.rustore.ru/help/en/sdk/reviews-ratings/kotlin-java

Observed behavior and constraints:

- The current Kotlin/Java documentation index identifies version 10.5.2 as current; the general guide shows `ru.rustore.sdk:review:10.5.2`.
- Requires Android 8.0+, RuStore installed and current, user signed in, and the app published in RuStore.
- The app requests a review flow in advance and launches it at a meaningful moment; the `ReviewInfo` is valid for about five minutes.
- RuStore controls whether the form is displayed. The API does not disclose the rating value or prove that a rating was submitted.
- The guide states a maximum request frequency of once per day. It advises against prompting during an action or asking users for a positive rating before the form.

JestBox implementation direction, if later approved:

- Consider a single low-friction prompt after repeated meaningful use, never on first launch, app startup, or during joke navigation.
- Prepare the review flow ahead of the eligible interaction; if preparation or launch fails, continue the app without interruption.
- Respect RuStore eligibility/rate limits and avoid repeated prompts or in-app rating pressure.
- Do not infer rating outcomes or build analytics around them.

Version-control caution: the official SDK compatibility matrix still lists the older unified 6.1.0 generation for its “App Feedback and Rating SDK” column, while the current Kotlin/Java Ratings & Reviews page lists 10.5.2. This documentation/version-family mismatch must be resolved against the current versioned Kotlin/Java dependency and release notes before selecting a version or BOM. Do not mix versions by guesswork.

### 4.2 RuStore App Update — second candidate

Official documentation:
- https://www.rustore.ru/help/en/guides/sdk-in-app-updates
- https://www.rustore.ru/help/en/sdk/updates
- https://www.rustore.ru/help/en/sdk/sdk-compatibility

Observed behavior and constraints:

- The current integration guide sample uses `ru.rustore.sdk:appupdate:6.0.0`.
- The compatibility matrix lists 6.1.0 as the latest common version in its 6.x family and recommends compatible SDK versions/BOM management. The exact current Kotlin/Java release must be verified before pinning.
- The app must be uploaded to RuStore Console and pass moderation; public publication is not required for the SDK to operate.
- The test build's signature and package identity must match the build registered in the Console; otherwise a separate project is needed for each build identity.
- Requires Android 8.0+, a current RuStore app, and RuStore permission to install applications.
- SDK update types include FLEXIBLE, SILENT and IMMEDIATE.

JestBox implementation direction, if later approved:

- Use only the user-confirmed FLEXIBLE flow as the default: explain that an update is available, invoke RuStore's confirmation UI, and allow the user to defer.
- Do not use SILENT or IMMEDIATE updates in the initial v2 implementation.
- No forced update gate, app-start blocking, or self-downloaded APK mechanism.
- If the SDK is unavailable or update check fails, keep the installed app usable and provide a normal store-page fallback only when a verified destination is available.
- Test update/no-update, offline, unavailable RuStore, unauthorized user, signature mismatch, download failure, install failure, and return-to-app behavior.

### 4.3 RuStore Tracer — conditional third candidate

Official documentation:
- https://www.rustore.ru/help/en/developers/tools/analytics-tools/app-tracer/android/modules/crash-anr
- https://www.rustore.ru/help/en/developers/tools/analytics-tools/app-tracer/android/start

Observed behavior and privacy implications:

- The Crash/ANR module documentation currently shows `ru.ok.tracer:tracer-crash-report:0.2.7`; native crash support is a separate optional dependency.
- The documented defaults enable crash reporting and ANR reporting. Native crash reporting behavior depends on whether the native module is added.
- Tracer supports sending non-fatal reports and optional additional event information.
- The documentation marks some configuration methods deprecated and warns against excessive non-fatal event reporting.

JestBox implementation direction, if later approved:

- Do not add Tracer by default merely to collect telemetry.
- First establish the exact event payloads, collection/transmission triggers, retention, processing roles, hosting/transfer locations, opt-out/consent behavior, and privacy-policy implications from current official documentation and contractual terms.
- Default to the minimum necessary collection. Do not attach joke content, clipboard contents, locale preference history, device identifiers, or user-generated data to reports.
- Explicitly configure reporting behavior rather than relying on SDK defaults. Crash/ANR reporting must not silently become enabled without a completed privacy review.
- Do not enable native crash collection unless a demonstrated diagnostic need justifies the additional scope.
- Add an opt-out/consent design if required by the applicable privacy assessment and update the privacy notice before any data collection begins.

### 4.4 RuStore Push — deferred / not justified by current product

Official documentation:
- https://www.rustore.ru/help/en/sdk/push-notifications/send-push-notifications
- https://www.rustore.ru/help/sdk/push-notifications
- https://www.rustore.ru/help/en/sdk/sdk-compatibility

Observed behavior and constraints:

- RuStore's documentation states that its Push SDK is developed by VK and is not itself a RuStore product.
- Sending messages requires a project ID and service token from RuStore Console. The service token is sent in a server-side Authorization header.
- A service token must never be embedded in the Android APK, JavaScript bundle, repository, or client-side configuration.
- The current JestBox app is standalone/offline-first and has no backend or established notification use case.

Decision:

- Do not integrate Push in the initial v2 scope.
- Reconsider only if a concrete user-benefiting notification requirement is approved and a secure, free server-side delivery design is demonstrated. Do not add a paid backend or expose a service token to manufacture a push capability.

## 5. Proposed implementation order and gates

| Sequence | Candidate | Readiness decision | Required gate |
|---|---|---|---|
| 1 | Ratings & Reviews | Implemented in PR #129 | Native bridge, engagement/frequency guard, offline fallback, runtime SBOM and CI validation; public docs do not enumerate every technical data field or retention detail |
| 2 | App Update | Suitable second integration candidate | Verify Console project, package/signature identity and exact SDK version; FLEXIBLE only |
| 3 | Tracer | Conditional; defer until privacy assessment | Data-flow, retention, consent, privacy notice and explicit runtime configuration review |
| 4 | Push | Excluded from initial v2 | Real notification use case plus secure server-side token custody and free infrastructure feasibility |

Each integration must be delivered independently, with a minimal dependency diff, updated runtime SBOM/licence review, native bridge tests, JS fallback tests, Android build and manifest review, scanner checks, and documented rollback path. Avoid combining all SDKs in one large change.

## 6. V2 versioning and release baseline

- Keep application ID `com.jestbox.app`.
- The next candidate version would normally be `1.2` / versionCode `3`, subject to the RuStore Console's actual version state and release policy. This is a planning value only; do not modify Gradle or release scripts yet.
- Preserve the current production signing identity.
- Do not create or publish a GitHub Release until the exact signed APK and evidence are verified and release approval is given.
- Keep v1 available and usable throughout v2 development. Do not overwrite or silently replace v1 evidence.

## 7. Required v2 acceptance checks

1. Existing v1 behavior and joke collections remain unchanged unless a separately scoped product change is approved.
2. All supported locales and RTL behavior remain correct.
3. Offline browsing works with RuStore absent, network unavailable, or SDK failure.
4. Native bridge calls are narrow, validated, asynchronous where required, and fail gracefully.
5. Review flow respects eligibility, timing, and request limits without coercive rating prompts.
6. Update flow is user-controlled and FLEXIBLE only.
7. Tracer remains disabled until privacy gates are met; no accidental collection of content or clipboard data.
8. Push remains absent unless a separate approved use case and secure server architecture are established.
9. Debug and unsigned release builds pass CI; production signing remains separately protected.
10. Runtime SBOM, source SBOM, licences, permissions, privacy notice, release evidence and rollback notes are reconciled.
11. Real-device RuStore acceptance testing is completed before a release candidate is approved.
12. No RuStore submission, publication, or public distribution occurs without separate explicit release instruction.

## 8. Current decision

V1 maintenance PR backlog is clear and the latest main-branch validation is green. The maintainer has been notified and authorized the first integration. RuStore Review SDK 10.5.2 is now under implementation in PR #129. App Update remains next; Tracer remains behind a privacy gate; Push is deferred. The Review integration has passed its native build, SBOM and CI checks. Its data-flow and SDK licence metadata limitations are recorded below; they are not treated as reasons to invent unsupported claims or block the integration.

## 9. RuStore Review SDK implementation — branch validation

The first implementation is being developed independently on feature/rustore-review-sdk:

- Pinned dependency: ru.rustore.sdk:review:10.5.2, from the current versioned Kotlin/Java guide. The compatibility matrix is a legacy unified-version table (through 6.1.0); the current version-specific guide explicitly identifies 10.5.2 and also publishes BOM 2026.10.01. Because this change uses only Review, a direct version pin is used instead of adding an otherwise-unused BOM.
- A repository-owned Java Capacitor bridge and fail-closed Android-generation script keep the integration reproducible without committing generated Android files.
- The bridge exposes only prepare and launch; no broad native command surface is added.
- The review flow is prepared after 8 deliberate "another joke" actions and can launch after 16 in the same session. It is not shown on first launch or during initial navigation. The local Android cooldown prevents another request within 24 hours.
- No joke content, clipboard contents, user-entered text, or rating/review outcome is collected by JestBox. The public guide confirms the SDK does not return the rating value or review text.
- The SDK's complete provider-side payload/retention/processing details and final third-party licence attribution must be verified from the resolved artifact/terms before release. Privacy notice reconciliation remains a release gate.
- The SDK dependency is applied to generated debug, release-candidate, SBOM, MobSF and protected-signing builds through the same script. Production signing/publication behavior and version metadata are not changed by this integration.

This branch is implementation work, not a release approval. Do not sign, upload, submit for moderation, or publish it until the release/privacy/licence gates are complete.


## 10. RuStore Review SDK dependency, manifest, and privacy gate update

PR #129's unsigned release SBOM confirms six RuStore runtime modules: Review 10.5.2, Activity Launcher 10.5.2, Analytics 10.5.0, Core 10.5.0, Metrics 10.5.2, and Reactive 10.5.0. Runtime inventory: 80 components, 308 relationships, and 10 components without declared licence metadata (four generated Android project entries plus the six RuStore modules). No licence classification is inferred.

The release manifest verifier observed ACCESS_NETWORK_STATE, INTERNET, RECEIVE_BOOT_COMPLETED, and com.jestbox.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION; components include non-exported RuStore Activity Launcher and Metrics Job Service plus AndroidX Startup. The two additional Android permissions are a real manifest change even though the repository-owned bridge script does not directly declare them. Per-AAR manifest provenance is being collected before assigning exact origin.

**Documented limitation (not a build or integration blocker):** The public Review SDK guide explains the request/launch flow and eligibility behaviour but does not enumerate every technical data field, retention period, or processing location used by its Analytics/Metrics transitive modules. The app's privacy notice therefore states that the Review SDK may contact RuStore and avoids claiming a complete data inventory. The app does not pass joke text, clipboard contents, or local preference history to the Review SDK. The merged manifest and dependency provenance are recorded above. Revisit the provider-side data inventory and RuStore Console data-category declaration if RuStore publishes more detail or the SDK scope changes. No production signing, upload, moderation, or publication is authorized by this work.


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


## RuStore developer agreement and documented data boundary — 29 November 2026

The official RuStore developer distribution agreement, clause 4.9, addresses transmission of user personal or technical information without explicit consent. Clause 5.13 notes that SDK documentation provides integration methodology and examples, rather than a complete answer to every implementation question. Official agreement: https://www.rustore.ru/help/legal/devs/developers-agreement. Review SDK guide: https://www.rustore.ru/help/en/sdk/reviews-ratings/kotlin-java/10-5-2. RuStore data-category declaration guidance: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app/declare-app-permissions/data-categories.

The candidate calls requestReviewFlow() after 8 deliberate joke changes and launchReviewFlow() after 16 in the same session. The public Review guide documents the request/launch flow, eligibility and frequency behaviour, but does not enumerate every technical data field, retention period or processing location used by all transitive Analytics/Metrics modules. The app does not attach joke content, clipboard contents or local preference history to Review SDK calls. The privacy notices describe the review interaction and acknowledge the limits of the public documentation. No speculative consent screen has been added based solely on undocumented assumptions about payloads. Clause 4.9 remains applicable if the SDK's actual behaviour involves transmission of personal or technical information requiring explicit consent; revisit this assessment if official documentation, observed behaviour or the SDK scope changes.

The final release candidate in run 46222395790 is unsigned: APK SHA-256 fd7e7e1ccef92f3419dfb4710de0a7346fa1cd958a13f5f92d8336c2c10ead44; SBOM SHA-256 4e2ccbcf02754710deb3d45f1e254038ba0b02c0b872585ff3433f2447623093; source merge commit 2a87a867f4487b480f72e7e2c79412d66f4229b8; package com.jestbox.app; version 1.1/code 2. Runtime SBOM: 80 components, 308 relationships, 10 without declared licence metadata. Provenance artifact 15294264449 contains the six AAR manifests, POMs and manifest-merger report. The POMs contain no licenses element, and the AAR archive scan found no LICENSE/NOTICE/COPYING entries. RuStore's sample-project MIT licence does not establish the licence of the SDK binaries. Follow applicable RuStore SDK terms; no open-source licence is asserted for these artifacts.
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

**Integration decision:** The Review SDK implementation is technically validated and may proceed through the normal PR merge process. The public guide documents the review-flow calls, eligibility conditions and frequency limit, but not a complete provider-side technical data inventory. The privacy notice now describes the RuStore review interaction without claiming that all SDK data fields or retention details are known. Clause 4.9 is recorded as a contractual consideration; no additional consent UI has been added based solely on an undocumented assumption about SDK payloads. Six RuStore artifacts lack Maven licence metadata and embedded licence/notice files in the inspected archives; no open-source licence is asserted for them. Keep this provenance note and follow RuStore's applicable SDK terms. This limitation does not block integration. Production signing, RuStore upload, moderation submission and publication remain separately gated.


## RuStore App Update 10.5.2 — FLEXIBLE-only implementation candidate

**Implementation branch:** `feature/rustore-app-update-flexible`  
**SDK dependency:** `ru.rustore.sdk:appupdate:10.5.2`  
**Official versioned guide:** https://www.rustore.ru/help/en/sdk/updates/kotlin-java/10-5-2

The current versioned Kotlin/Java guide identifies 10.5.2 as current and documents the direct Maven dependency. The generated Android build receives the official RuStore Maven repository and a repository-owned Java Capacitor bridge through `scripts/prepare-android-rustore-app-update.mjs`.

The bridge exposes only:
- `checkForUpdate` — checks availability and retains the one-use update-info object for a subsequent user action.
- `startFlexibleUpdate` — starts the SDK's delayed/FLEXIBLE user-confirmed download flow only.
- `completeFlexibleUpdate` — requests FLEXIBLE completion after the SDK has downloaded the update.

No IMMEDIATE or SILENT update path is implemented. The app remains usable if RuStore is absent, outdated, unavailable, or the SDK call fails. The SDK's update-info object is treated as one-use; a fresh check is required before another start attempt. No app version metadata, package ID, signing configuration, production secrets, or release permissions are changed.

The generation script validates the canonical package ID, exact trusted RuStore Maven host/path, generated MainActivity shape, dependency pin, and idempotent plugin registration. The bridge is added to debug, unsigned release-candidate, SBOM, MobSF, and protected-signing build preparation so all generated Android variants use the same source integration.

**Verification boundary:** source integration and CI checks are pending PR validation. Live update behaviour cannot be confirmed by an unsigned/debug build: RuStore requires the package identity and signing certificate to match the app registered in Console, as well as a moderated app and a current/authorised RuStore client. The Console Push Projects configuration remains unresolved and may also affect App Update readiness. No production signing, upload, moderation submission, or publication is part of this implementation.

The official guide documents that a downloaded FLEXIBLE update is completed through `completeUpdate(AppUpdateOptions...FLEXIBLE)`; the SDK does not require an app-controlled silent or forced update path. See https://www.rustore.ru/help/en/sdk/updates/kotlin-java/10-5-2.


## 11. V2 release acceptance reconciliation — 30 November 2026

**Canonical main commit:** `8c5b725ad16e47419c399980a3ae2bc8abab4ca1`  
**Canonical SBOM validation run:** [46373862112](https://github.com/ErTapanJatakia/JestBox/actions/runs/46373862112) — successful  
**Canonical runtime SBOM:** CycloneDX 1.6; 115 components; 444 relationships; 74 AndroidX components; 14 components without declared licence metadata.  
**APK SHA-256:** `967d39cd7d19b4c3858979d6cf6fa45fcbeb87fcfe8bc032317fec596deb232d`  
**SBOM SHA-256:** `6a106c35b1df43107cb88d73f9e33953749c4f9344df6336f3a04e727739ae40`.

The run's binding report matches the APK to source commit, package `com.jestbox.app`, version `1.2`, and versionCode `3`. The APK remains unsigned. The two evidence artifacts are the SBOM validation artifact [15356415182](https://github.com/ErTapanJatakia/JestBox/actions/runs/46373862112/artifacts/15356415182) and SDK provenance artifact [15355159508](https://github.com/ErTapanJatakia/JestBox/actions/runs/46373862112/artifacts/15355159508).

### Privacy disclosure reconciliation

The privacy policy is maintained in the default English file and the en-IN, es-PE, es-ES, ru-RU, hi-IN, ur-IN and ur-PK variants. The Android v2 disclosure now describes RuStore App Update SDK 10.5.2: update availability checks may contact RuStore; only the user-controlled FLEXIBLE flow is used; the app does not force or silently install updates; and the public guide does not enumerate every provider-side technical data field or retention detail. Existing disclosures for Reviews & Ratings and explicit Push opt-in remain in place. No claim is made that JestBox receives review ratings or review text, and no joke text, clipboard contents or local preference history is attached to Review or App Update requests.

### RuStore SDK licence/provenance status

The canonical runtime SBOM and provenance artifact identify ten RuStore runtime modules: Review 10.5.2, Activity Launcher 10.5.2, Analytics 10.5.0, Core 10.5.0, Metrics 10.5.2, Reactive 10.5.0, App Update 10.5.2, Push Common 7.6.1, Push Core 7.6.1 and Push Client 7.6.1. The ten version-specific POMs have no Maven licence declarations, and the inspected AAR archives contain no LICENSE, NOTICE or COPYING entries. No SPDX licence is inferred from the sample application. `THIRD_PARTY_NOTICES.html` now records all ten modules and explicitly marks vendor terms and attribution confirmation as pending. This is not licence clearance; it remains a release gate before public distribution.

### Remaining acceptance gates

1. Obtain and document applicable RuStore SDK terms, redistribution permissions and required attribution.
2. Reconcile the final packaged Android manifest and store data-category declarations with the privacy policy and the actual app behaviour.
3. Complete supported-device acceptance, including offline operation, Reviews, FLEXIBLE update and Push opt-in/opt-out. Live store SDK flows require a build identity accepted by RuStore; the current candidate is unsigned.
4. Freeze the exact source commit, unsigned APK, SBOM and evidence hashes.
5. Only then use the existing protected production-signing workflow and verify the signed artifact. Signing, RuStore upload, moderation and publication remain separate actions requiring explicit authorization.

The successful canonical SBOM run and green CI establish reproducible build/evidence status; they do not replace vendor licence confirmation, device acceptance, production signing or publication approval.
