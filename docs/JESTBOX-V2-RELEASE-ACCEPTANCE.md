# JestBox v2 — Release acceptance tracker

**Assessment date:** 30 November 2026  
**Canonical source at this documentation update:** `main` at `bb9c917f473ccd4e4718aadcc68da4d5efd3c2af`  
**Target:** `com.jestbox.app`, version `1.2`, versionCode `3`

## Current verified position

- PR #145 and documentation PR #146 are merged. PR #147 adds the Settings & Superpowers App Update controls, localized UI and native bridge wiring; it is open and awaiting its CI checks.
- On the current main SHA, 11 completed workflows have passed; Android debug, OWASP ZAP and the main push workflow were still running at the latest refresh. This is not yet a final main-branch snapshot.
- Unsigned release candidate run #46371367039 succeeded on the prior main source SHA `427dd24187940ad473a5496d9ba63ee6658677dc`.
- Canonical-main SBOM run #46373862112 succeeded on `8c5b725ad16e47419c399980a3ae2bc8abab4ca1`.
- The SBOM binding reports APK SHA-256 `967d39cd7d19b4c3858979d6cf6fa45fcbeb87fcfe8bc032317fec596deb232d`, SBOM SHA-256 `6a106c35b1df43107cb88d73f9e33953749c4f9344df6336f3a04e727739ae40`, 115 components and 444 relationships.
- PR #146 validation run #46389074382 also completed successfully on the documentation-only PR head `b5203160555b40ba24740f6ca86c828d33b2c775`: unsigned APK size 15,929,512 bytes; APK SHA-256 `219e786b30b1c5244907d2af159f624e1b5be1262dd17c5ceceab5d35ee9b506`; SBOM SHA-256 `bed8c360fe446e84964cb8cefbed0690e84358215fb369eb646891e656f325de`; 115 components, 444 relationships, 14 without declared licence metadata. The packaged-manifest verifier passed for `com.jestbox.app`, minSdk 29, targetSdk 36 and `allowBackup=false`. Artifacts: SBOM/manifest report #15362890665 and SDK provenance #15363120057. This is PR-run evidence, not canonical-main release evidence, and PR #147 changes the app code, so a fresh candidate is still required after it merges.
- The canonical SBOM run collected RuStore SDK provenance. The separate licence register records what is and is not established.

## Permissions and packaged-manifest acceptance

The repository-owned `scripts/verify_android_apk_manifest.py` defines fail-closed checks for the packaged APK. These include:

- package identity `com.jestbox.app`, minSdk 29, targetSdk at least 28;
- `allowBackup=false`, no debuggable/testOnly APK, no explicit cleartext allowance;
- explicit `android:exported` values for application components and exactly one exported launcher;
- rejection of sensitive permissions including contacts, SMS, camera, microphone, phone and location permissions;
- rejection of optional VK backup-distributor provider/receiver components;
- narrowly reviewed exported AndroidX services/receivers and the RuStore Push messaging service/action.

**Evidence boundary:** the canonical SBOM workflow run proves release assembly and APK/SBOM binding. It does not, by itself, prove that the manifest verifier was run on the same canonical-main APK. Therefore packaged-manifest acceptance remains open until the release-candidate/manifest-validation workflow is run on the frozen main source and its JSON report is reviewed against the same APK SHA-256.

## SDK integration and privacy documentation decision

The integrated RuStore SDKs are retained as product functionality. The following is the engineering assessment based on the resolved dependencies, packaged provenance, bridge implementation and current official versioned documentation. It is not a legal opinion or a claim that every provider-side data field is publicly documented.

### App Update SDK 10.5.2

- The native SDK dependency and bridge are integrated. PR #147 adds the Settings & Superpowers update control and JavaScript wiring for user-initiated availability checks, explicit FLEXIBLE start, and explicit completion after download. The feature remains pending merge and physical-device acceptance until PR #147 passes CI and is merged.
- No startup/background polling, SILENT update, or IMMEDIATE update path is exposed. The user chooses when to check, whether to start the update, and when to complete a downloaded update.
- The bridge does not attach joke text, clipboard contents, or local display/accessibility preferences to SDK calls.
- The official guide documents update request, availability, download state and completion, but does not publish a complete provider-side technical data inventory or retention schedule. The eight privacy notices in PR #147 describe the implemented user-facing flow without inventing fields or retention claims.

Official guide: https://www.rustore.ru/help/en/sdk/updates/kotlin-java/10-5-2

### SDK licence and redistribution interpretation

- The inspected RuStore SDK POMs omit Maven `<licenses>` declarations, and the inspected AARs do not contain separate LICENSE/NOTICE/COPYING files. This means the package metadata does not identify an open-source licence; it does not establish that the SDK is unlicensed or that use is prohibited.
- The MIT licence attached to an example/sample repository does not automatically apply to separately published SDK binaries. JestBox does not classify the RuStore SDK binaries as MIT, Apache-2.0, or another open-source licence.
- Engineering decision: treat these dependencies as vendor-provided RuStore SDK components, used through the official Maven repository and documented integration model, and bundled only as part of JestBox's Android application. Do not redistribute the SDK AARs as standalone products or relicense them. Preserve the dependency coordinates, versions and provenance in the SBOM/evidence package.
- No evidence reviewed indicates that the implemented app-bundling pattern is prohibited. The absence of a machine-readable licence field is therefore not treated as a release blocker. This is a documented engineering interpretation, not a vendor-issued legal warranty; revisit only if an actual SDK term, notice, or restriction is discovered.

### Proportionate privacy position

JestBox remains offline-first for its core joke-browsing experience. The app does not operate its own account, advertising, general analytics, or backend service. RuStore SDK network activity is limited to the integrated user-facing review/update/push capabilities and their documented runtime conditions. Do not infer that the SDKs collect no technical data; equally, do not invent undocumented collection. The app's notices describe the known interactions and explicitly avoid unsupported completeness claims.

**Decision:** No additional consent screen, SDK removal, vendor support ticket, or app-work pause is introduced solely because public SDK metadata does not enumerate every provider-side field. Continue the v2 implementation and functional acceptance work. Reassess only if code changes the data flow, a documented SDK term requires a change, or reliable new evidence identifies a material issue.

## Device acceptance still required

Perform the following on a compatible physical Android device with a build signed by the certificate registered for the corresponding RuStore Console project:

1. Fresh install and offline joke browsing, language selection, theme and accessibility preferences.
2. Review flow: expected graceful no-op when RuStore is unavailable, outdated or the user is not signed in; no app interruption.
3. App Update feature: after PR #147 is merged, test user-initiated availability checks, RuStore confirmation, defer/resume, download completion and explicit FLEXIBLE completion. Verify no SILENT or IMMEDIATE path is invoked.
4. Push: no SDK initialization or permission prompt before opt-in; opt-in permission behavior on Android 13+; restart initialization; revoked permission; opt-out and retry behavior when token deletion fails.
5. Distributor absent/present behavior and a controlled end-to-end notification test, if a sender/Console test facility is available.
6. Regression of offline functionality and existing joke collections.

A debug or unsigned APK cannot establish production-signature compatibility with the RuStore Console project.

## Remaining release sequence

1. Complete and merge PR #147 after all required checks pass.
2. Complete physical-device acceptance, including the user-initiated FLEXIBLE update lifecycle.
3. Run a fresh canonical-main release candidate and packaged-manifest validation; preserve the report.
4. Run/refresh the canonical-main APK-bound SBOM and RuStore SDK provenance evidence.
5. Freeze exact source SHA, APK, SBOM, manifest report, provenance, privacy notices and test evidence.
6. Use the existing protected production-signing workflow and approval checkpoint.
7. Verify the signed APK and its certificate identity, checksum, alignment, manifest and signed-APK-bound SBOM.
8. Obtain separate explicit authorization before RuStore upload, moderation submission or publication.

## Explicit boundaries

No production signing, store upload, moderation submission, public release, or creation of a durable public release archive is authorized by this tracker. GitHub Actions artifacts are temporary and subject to repository retention.
