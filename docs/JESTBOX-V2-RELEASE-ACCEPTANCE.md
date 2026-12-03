# JestBox v2 — Release acceptance tracker

**Assessment date:** 1 December 2026  
**Canonical source at this documentation update:** `main` at `f6f4f6136bcf3296d4b705a4a85b9dd7f73ed429`  
**Target:** `com.jestbox.app`, version `1.2`, versionCode `3`

## Current verified position

- PR #145, documentation PR #146 and feature PR #147 are merged. PR #147 delivered the Settings & Superpowers App Update controls, localized UI and native bridge wiring.
- Main-branch Android debug workflow run #46520212632 completed successfully on this exact SHA. Its Android job passed all steps, including debug APK assembly, unsigned release APK assembly, APK configuration verification and packaged-manifest verification. The last enumerated check-run snapshot before this completion was 17 successful and 1 in progress with no failures; the available GitHub integration did not expose a fresh full check-run enumeration after completion.
- Main-branch Android workflow run #46520212632 assembled an unsigned release APK on `a99894651b54b3f38529eefa72bb24abbe96bf48`; APK size 15,931,268 bytes; SHA-256 `893cdc9ee7ed16f28f6ae90f4bdcfa2665dba8b37d5cb2e26ea39412e1903450`. Packaged configuration and manifest verification passed. The release APK and manifest JSON were produced in the runner workspace but were not included in the retained `jestbox-android-debug` artifact, so the workflow log is the available evidence for this build.
- Canonical-main SBOM run #46373862112 succeeded on `8c5b725ad16e47419c399980a3ae2bc8abab4ca1`.
- The SBOM binding reports APK SHA-256 `967d39cd7d19b4c3858979d6cf6fa45fcbeb87fcfe8bc032317fec596deb232d`, SBOM SHA-256 `6a106c35b1df43107cb88d73f9e33953749c4f9344df6336f3a04e727739ae40`, 115 components and 444 relationships.
- PR #146 validation run #46389074382 also completed successfully on the documentation-only PR head `b5203160555b40ba24740f6ca86c828d33b2c775`: unsigned APK size 15,929,512 bytes; APK SHA-256 `219e786b30b1c5244907d2af159f624e1b5be1262dd17c5ceceab5d35ee9b506`; SBOM SHA-256 `bed8c360fe446e84964cb8cefbed0690e84358215fb369eb646891e656f325de`; 115 components, 444 relationships, 14 without declared licence metadata. The packaged-manifest verifier passed for `com.jestbox.app`, minSdk 29, targetSdk 36 and `allowBackup=false`. Artifacts: SBOM/manifest report #15362890665 and SDK provenance #15363120057. This is PR-run evidence, not canonical-main release evidence, and PR #147 changes the app code, so a fresh candidate is still required after it merges.
- The canonical SBOM run collected RuStore SDK provenance. The separate licence register records what is and is not established.

## Post-merge main-branch evidence — 1 December 2026

- PR #148 was merged by squash as commit `f6f4f6136bcf3296d4b705a4a85b9dd7f73ed429`.
- The exact merge commit completed **17/17 GitHub check runs successfully**, with zero failures or pending checks. The post-merge Android debug build, dependency-free validation, source SBOM inventory, tablet validation and other configured workflows passed.
- Android debug workflow run #46525219152 succeeded and retained the `jestbox-android-debug` artifact (#15430091348; expires 3 December 2026). The workflow also assembled and validated an unsigned release APK in its runner workspace, but the retained artifact is the debug APK; do not treat it as a production-signed release candidate.
- Source SBOM workflow run #46525220001 succeeded and retained `jestbox-source-sbom` artifact (#15429865343; expires 30 December 2026). This is a source inventory, not an APK-bound runtime SBOM.
- **Still outstanding on this exact canonical main commit:** a retained unsigned release APK plus same-APK packaged-manifest report, APK-bound CycloneDX runtime SBOM and refreshed RuStore SDK provenance. Earlier PR-head evidence remains useful historical validation, but is not a substitute for the final frozen-main evidence package.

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

- The native SDK dependency and bridge are integrated. PR #147 adds the Settings & Superpowers update control and JavaScript wiring for user-initiated availability checks, explicit FLEXIBLE start, and explicit completion after download. The feature is merged; physical-device acceptance remains pending.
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
3. App Update feature: test user-initiated availability checks, RuStore confirmation, defer/resume, download completion and explicit FLEXIBLE completion. Verify no SILENT or IMMEDIATE path is invoked.
4. Push: no SDK initialization or permission prompt before opt-in; opt-in permission behavior on Android 13+; restart initialization; revoked permission; opt-out and retry behavior when token deletion fails.
5. Distributor absent/present behavior and a controlled end-to-end notification test, if a sender/Console test facility is available.
6. Regression of offline functionality and existing joke collections.

A debug or unsigned APK cannot establish production-signature compatibility with the RuStore Console project.

## Remaining release sequence

1. Complete physical-device acceptance, including the user-initiated FLEXIBLE update lifecycle.
2. Run/refresh the canonical-main APK-bound SBOM and RuStore SDK provenance evidence on the frozen source; the available connector does not expose workflow dispatch, so this run remains pending.
3. Preserve the unsigned release APK and packaged-manifest report as downloadable candidate evidence from a canonical-main release validation run.
4. Freeze exact source SHA, APK, SBOM, manifest report, provenance, privacy notices and test evidence.
5. Use the existing protected production-signing workflow and approval checkpoint.
6. Verify the signed APK and its certificate identity, checksum, alignment, manifest and signed-APK-bound SBOM.
7. Obtain separate explicit authorization before RuStore upload, moderation submission or publication.

## Explicit boundaries

No production signing, store upload, moderation submission, public release, or creation of a durable public release archive is authorized by this tracker. GitHub Actions artifacts are temporary and subject to repository retention.


## Superseding canonical-main evidence update — 1 December 2026

This section supersedes the earlier historical status above. Earlier run IDs and hashes remain historical evidence only.

- Canonical `main` source SHA: `85fcb92fb0bcbf8916162dd326499ecec2d1bce3`.
- Canonical-main check runs: **19/19 successful**, zero failures or pending checks. PR #150 is merged; open PR count at verification was zero.
- Android unsigned release candidate workflow run #46537430528 succeeded. Retained artifact: `jestbox-android-unsigned-release-candidate`, artifact ID `15435253088` (14-day GitHub Actions retention). APK: `app-release-unsigned.apk`, 15,931,268 bytes; SHA-256 `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506`. The checksum file inside the artifact independently matches the APK bytes.
- The exact packaged-APK manifest assessment passed: package `com.jestbox.app`; minSdk 29; targetSdk 36; `allowBackup=false`; `debuggable=false` (platform default); `testOnly=false` (platform default); cleartext traffic not enabled; no sensitive permissions detected by the verifier. Exported components are explicitly reviewed, including the RuStore Push messaging service and required AndroidX services/receivers. Manifest report result: `passed`.
- Canonical-main SBOM workflow run #46537430926 succeeded. Artifact `jestbox-android-release-sbom-validation`, ID `15434233396` (30-day retention), contains CycloneDX 1.6 SBOM, APK/SBOM binding and packaged-manifest report. APK SHA-256 in the binding matches the release APK above. SBOM SHA-256: `f3548b1737f22812d4e04c021b1b692a4e0093732b738168ef94ffa0907fec7c`. Runtime inventory: 115 components, 444 relationships; 14 components have no declared licence metadata. Missing metadata is reported, not interpreted as proof of an absent licence.
- Canonical-main RuStore SDK provenance artifact: `jestbox-rustore-sdk-provenance`, ID `15434193230` (30-day retention). It contains resolved release runtime dependencies, RuStore SDK POMs, AAR manifest extracts and hashes, merged manifests and the manifest-merger report.
- Canonical-main Android debug workflow run #46537430783 succeeded and retained debug artifact ID `15433844375`. This is a debug build, not the unsigned release APK and not a production-signed candidate.
- Canonical-main OWASP ZAP run #46537430455 succeeded; report artifact ID `15434943428`.

### Release-candidate evidence disposition

The unsigned APK, checksum, manifest report, APK-bound CycloneDX SBOM and RuStore SDK provenance are now available and mutually bound to the same source SHA and APK SHA-256. This closes the canonical-main evidence-generation tasks. The unsigned APK is not installable as a normal production release and must not be distributed as a release build.

Physical-device acceptance remains pending. A debug-signed build can exercise general app behavior, but it cannot prove production certificate compatibility or RuStore Console-dependent review/update/push behavior. Those checks require a build signed with the registered production identity and the relevant RuStore runtime conditions. Keep production signing behind the protected Environment approval and retain the separate RuStore publication authorization gate.

The GitHub artifact links are available from workflow runs #46537430528 and #46537430926. Their retention windows are temporary; preserve the evidence package before expiry. No RuStore upload or publication is authorized.


## Superseding protected production-signing acceptance — 3 December 2026

This section supersedes the earlier historical signing/publication status above.

- Protected workflow [#47004606317](https://github.com/ErTapanJatakia/JestBox/actions/runs/47004606317) completed successfully on `main` source `80e587ca25e10eb4dc6fa1a069f21a0524533d01`; all build, test, signing, SBOM, upload, MobSF scan and cleanup steps succeeded.
- Signed APK artifact [#15672156224](https://github.com/ErTapanJatakia/JestBox/actions/runs/47004606317/artifacts/15672156224): 16,010,267 bytes; SHA-256 `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`. Independently recomputed APK hash matches the packaged checksum.
- Identity: `com.jestbox.app`, version 1.2, versionCode 3. APK Signature Scheme v3 verified. Certificate subject `CN=JestBox Android Release, OU=JestBox, O=JestBox`; certificate SHA-256 `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`; RSA 4096-bit. This is the established production identity.
- This APK hash is identical to the exact APK previously reported as physically accepted 13/13, so no repeat device test is required.
- Packaged manifest assessment passed; `allowBackup=false`; no sensitive permissions detected by the verifier. RuStore Push messaging service and AndroidX Work exported components are recorded with their required SDK/platform permissions.
- CycloneDX 1.6 SBOM: 115 release-runtime components, 444 relationships; 14 components lack declared licence metadata. SBOM SHA-256 `1fb5bd4b62a777b9212d56a9d4757ea24edadede0c238e3fbea2cd06b997c556`. The binding records the exact APK hash, SBOM hash, source SHA and package/version. Scope is Gradle `:app` release runtime classpath, not Android platform APIs, Gradle plugins or host runner packages.
- MobSF exact signed-APK artifact [#15672930103](https://github.com/ErTapanJatakia/JestBox/actions/runs/47004606317/artifacts/15672930103): v4.6.9, score 66, 0 High, 9 Warning, 2 Informational, 0 detected trackers and no network-security findings. Certificate identity matches the established certificate.
- The nine warnings include exported-component heuristics, hardcoded-value heuristics, raw SQL and weak-RNG patterns in RuStore/VK/Tracer/Capacitor SDK code, external-storage/temp-file patterns, and seven generic hardcoded-secret string matches. Those seven strings are not confirmed credentials; targeted source/SDK provenance triage remains open. Do not blanket-dismiss them or claim a verified secret leak. The two informational findings concern logging and app-directory writes. Positive indicators include certificate pinning and root-detection code.
- MobSF is static analysis, not dynamic testing or a penetration test. No network-security findings and zero detected trackers are scanner observations, not proof that no runtime data flow exists.
- Protected signing, checksum/certificate verification and signed evidence generation are complete. Final documentation freeze and RuStore Console upload/moderation/publication remain. No store upload or publication occurred in this workflow.
