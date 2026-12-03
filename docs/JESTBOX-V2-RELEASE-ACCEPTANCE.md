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



## Superseding canonical-main CI, release-candidate and MobSF provenance update — 3 December 2026

This section supersedes the earlier statement that seven MobSF hardcoded-secret matches still required provenance triage, and updates the post-PR #157 canonical-main evidence position. Earlier evidence remains historical where its source SHA differs.

### Canonical-main validation and unsigned release evidence

- PR #157 was merged by squash. Canonical `main` is `0946238a6c1ba9523696b0a3369175ec642c942d`.
- The exact canonical-main commit completed **19/19 check runs successfully**, with zero failures and zero pending checks. This includes Android release-candidate validation, unsigned release/SBOM validation, Android debug build, Java/Kotlin CodeQL, JavaScript/TypeScript and Actions/Python CodeQL, OWASP ZAP, tablet-browser validation, dependency/security scans, workflow lint and smoke tests. Open PR count at verification: zero.
- Android release-candidate run [#47012481567](https://github.com/ErTapanJatakia/JestBox/actions/runs/47012481567) succeeded. Artifact `jestbox-android-unsigned-release-candidate`, ID `15675956363`, contains `app-release-unsigned.apk` (15,931,268 bytes) and its checksum. APK SHA-256: `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506`; independently recomputed bytes match the checksum file. The APK is unsigned and is not a production distribution artifact.
- Android release SBOM validation run [#47012481577](https://github.com/ErTapanJatakia/JestBox/actions/runs/47012481577) succeeded. Artifact `jestbox-android-release-sbom-validation`, ID `15674502648`, contains CycloneDX 1.6 SBOM, APK/SBOM binding and packaged-manifest report. The binding identifies the same unsigned APK SHA-256, source SHA `0946238a6c1ba9523696b0a3369175ec642c942d`, package `com.jestbox.app`, version 1.2 / versionCode 3, and Gradle `:app` `releaseRuntimeClasspath`. SBOM SHA-256: `dfcff77dc482ca6678eb0073f485b86979b988f4065aa69010a037056a6b33cd`; 115 components, 444 relationships, 14 components without declared licence metadata. The SBOM hash was independently recomputed and matches its binding.
- The exact packaged-manifest report passed: minSdk 29, targetSdk 36, `allowBackup=false`, no sensitive permissions detected, no explicit cleartext allowance, and the exported RuStore Push messaging service / AndroidX Work components are documented with their required actions or permissions.
- Refreshed RuStore SDK provenance artifact `jestbox-rustore-sdk-provenance`, ID `15674662456`, records dependency coordinates, POMs, AAR manifest extracts, hashes, merged manifest and manifest-merger report. Its artifact SHA-256 is `8388a2bf2f6ca8526dce8f10477cdeb7d06ffc91b6660d3bbdb51cae3b93426c`.
- The Android debug workflow [#47012481617](https://github.com/ErTapanJatakia/JestBox/actions/runs/47012481617) also succeeded and retained artifact #15675712408. This is a debug artifact, not the production-signed release.

### MobSF hardcoded-string provenance triage — resolved

The seven MobSF generic hardcoded-secret string matches in the exact production-signed APK report were mapped to their DEX class/method locations in the refreshed unsigned release candidate and corroborated against the resolved dependency/source context:

| MobSF string | DEX attribution | Assessment |
|---|---|---|
| `49f946663a8deb7054212b8adda248c6` | `androidx.work.impl.WorkDatabase_Impl.createOpenHelper` | Room-generated database schema identity metadata (current/legacy identity-hash pair is present in the same generated helper), not a credential |
| `c103703e120ae8cc73c9248622f3cd1e` | `androidx.work.impl.WorkDatabase_Impl.createOpenHelper` | Room-generated database schema identity metadata, not a credential |
| `5e41ace0-e748-11f1-bca5-fd04850a9543` | `ru.rustore.sdk.pushclient.TracerLibraryManifest.buildUuid` | SDK build UUID metadata, not an authentication secret |
| `661F20828EF780DE0B79BC59F26A30864316355F30E4F91CFA14A20791839914` and lowercase equivalent | `com.vk.push.core.ipc.RuStore.getAppInfo` and `ru.rustore.sdk.appupdate.o0.a` | The same 64-character SHA-256 digest in different letter case. The SDK method context includes package IDs `ru.vk.store` / `ru.vk.store.qa`, `SHA-256` and digest operations; this is SDK signing-certificate identity verification material, not an app credential |
| `ede11cc1950c698f92325ffba8a7c1152943d6f19ea714e2496703050395edb8` | `ru.rustore.sdk.appupdate.o0.a` | The companion SDK SHA-256 signing-certificate identity digest associated with the QA package verification path, not an app credential |
| `NzXZQN6scIGdWBTfSl6nyzbC62vjxFhS` | `com.jestbox.app.JestBoxApplication.onCreate` | RuStore Push project identifier injected by the repository's push preparation script and passed to the SDK initializer. The versioned Push SDK guide identifies this value as a project ID; it is not the server-side service token |

The uppercase/lowercase digest pair is one value, so the seven scanner matches resolve to six distinct values. No private key, server-side Push service token, password, or confirmed credential was identified among them. These findings are therefore **provenance-resolved scanner heuristics**, not seven secret exposures. Keep the original MobSF warnings in the report history; do not describe them as suppressed scanner findings or blanket-dismiss unrelated warnings.

### Transitive Tracer dependency note

The refreshed runtime dependency graph shows that RuStore Push SDK 7.6.1 brings in `ru.ok.tracer:tracer-lite-crash-report:1.1.7` and its Tracer support modules transitively through `push-core`. The app's `JestBoxApplication` extends Android `Application` and does not implement Tracer's `HasTracerConfiguration`; the packaged merged manifest contains no Tracer auto-initializer component. The current source/manifest evidence therefore shows no app-level Tracer configuration or explicit activation. This is not a standalone Tracer integration; keep that feature deferred and revisit if app code adds Tracer configuration or new evidence shows activation. The dependency's presence is recorded for transparency rather than treated as proof of active crash/ANR reporting.

### Evidence disposition

- Canonical-main CI, unsigned release assembly, checksum, packaged-manifest verification, APK-bound SBOM and SDK provenance are complete for source SHA `0946238a6c1ba9523696b0a3369175ec642c942d`.
- The seven MobSF hardcoded-string matches have been attributed; no confirmed secret leak was found. The other MobSF warnings remain scanner observations and retain their separate review status. MobSF remains static analysis, not dynamic testing or a human-led penetration test.
- The previously accepted production-signed APK remains bound to the same app source code; PR #157 and this documentation update are documentation-only changes. The exact production-signed APK and certificate evidence recorded in the preceding section remain the production-signature acceptance evidence. The fresh unsigned candidate is not a replacement for that signed APK.
- Release evidence freeze can proceed after this documentation update is merged and its checks pass. RuStore upload, moderation submission and publication remain gated until all other pending work is complete, under the maintainer's existing conditional authorization.


## Superseding canonical-main evidence freeze — 3 December 2026

This update supersedes the earlier canonical-main SHA and evidence snapshot above. It records fresh CI and release evidence generated from the exact current canonical-main commit.

### Canonical main and CI

- Canonical `main` source SHA: `da914b2a6881806866dfe1d34beff0313cc85a9a` (PR #158 documentation-only merge).
- Current-main check suite: **20/20 successful**, zero failures, zero pending checks. This includes Android release-candidate build, unsigned release/SBOM validation, Android debug build, Java/Kotlin and JavaScript/TypeScript/Python/Actions CodeQL, OWASP ZAP, tablet-browser validation, Gitleaks, OSV-Scanner, Trivy, DevSkim, njsscan, zizmor, OpenSSF Scorecard, Syft, actionlint and smoke tests.
- Final transient-artifact cleanup run [#47020485266](https://github.com/ErTapanJatakia/JestBox/actions/runs/47020485266) also completed successfully.
- Open pull requests at verification: zero.

### Fresh release candidate and SBOM — exact current source SHA

- Android release-candidate run [#47018840533](https://github.com/ErTapanJatakia/JestBox/actions/runs/47018840533) succeeded. Artifact `jestbox-android-unsigned-release-candidate`, ID `15678453361`, contains `app-release-unsigned.apk` (15,931,268 bytes) and its checksum. APK SHA-256: `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506`; independently recomputed bytes match the checksum file.
- Android release SBOM validation run [#47018840459](https://github.com/ErTapanJatakia/JestBox/actions/runs/47018840459) succeeded. Artifact `jestbox-android-release-sbom-validation`, ID `15677434148`, contains CycloneDX 1.6 SBOM, APK/SBOM binding and packaged-manifest report.
- The binding identifies source SHA `da914b2a6881806866dfe1d34beff0313cc85a9`, package `com.jestbox.app`, version 1.2 / versionCode 3, and Gradle `:app` `releaseRuntimeClasspath`. It binds APK SHA-256 `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506` to SBOM SHA-256 `734a337c9ba96ded6590d071a5de63a535a732639371bea2061bb94c3c1552f6`. Both hashes were independently recomputed from the downloaded artifact bytes and match the binding.
- The current SBOM contains 115 components and 444 relationships; 14 components have no declared licence metadata. Missing licence metadata is reported, not inferred or silently assigned.
- The packaged-manifest report passed: minSdk 29, targetSdk 36, `allowBackup=false`, no sensitive permissions detected, and no explicit cleartext allowance. Exported RuStore Push messaging and AndroidX Work components are documented with required actions/permissions.
- Fresh RuStore SDK provenance artifact `jestbox-rustore-sdk-provenance`, ID `15677728979`, records dependency coordinates, POMs, AAR manifest extracts, hashes, merged manifest and manifest-merger report. The resolved runtime dependency tree continues to show Tracer Lite 1.1.7 transitively through RuStore Push; no standalone Tracer activation is asserted.

### Production-signed APK relationship and release freeze

- The separately verified production-signed APK remains SHA-256 `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`, signed with the established production certificate SHA-256 `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`.
- That signed APK was built from source SHA `80e587ca25e10eb4dc6fa1a069f21a0524533d01`. Subsequent PRs #157 and #158 changed release-acceptance documentation only; the app source/build inputs are unchanged. The current unsigned candidate's byte-for-byte SHA-256 also matches the previously inspected unsigned candidate. This supports the source-equivalence assessment but does not relabel the unsigned APK as signed.
- Physical-device acceptance remains passed 13/13, including production-signed v1.2 installation over v1.1 without uninstalling and retention of existing data.
- **Evidence freeze is complete for canonical main SHA `da914b2a6881806866dfe1d34beff0313cc85a9`.** This freeze is an engineering/evidence milestone, not RuStore submission or publication.
- RuStore Console upload, moderation submission and publication have not occurred. They remain gated until all other pending work is complete, under the maintainer's existing conditional authorization.


## Superseding canonical-main CI and release-evidence confirmation — 3 December 2026

This section records the post-merge validation of the exact canonical-main commit created by merging PR #159. It supersedes the previous statement that post-merge CI was still pending. It is a documentation/evidence update; it does not change application source or binary inputs.

### Canonical main and complete check-run snapshot

- Canonical `main` SHA: `fe2f1adbb80826a328b68eb38d091f7f9d403283` (PR #159, documentation-only).
- Exact SHA check-run enumeration: **19/19 successful**, zero failures, zero queued or in-progress checks.
- Open pull requests at verification: **zero**.
- Successful workflows include Android release candidate, Android release SBOM validation, Android debug build, CodeQL (Java/Kotlin, JavaScript/TypeScript, Python and Actions), OWASP ZAP, Gitleaks, OSV-Scanner, Trivy, DevSkim, njsscan, zizmor, OpenSSF Scorecard, Syft, actionlint, JestBox validation and tablet responsive validation.

### Fresh release candidate and APK-bound SBOM on this SHA

- Android release-candidate workflow [#47021489842](https://github.com/ErTapanJatakia/JestBox/actions/runs/47021489842) succeeded. Retained artifact `jestbox-android-unsigned-release-candidate`, ID `15680640242`, contains `app-release-unsigned.apk` and its checksum. APK size: **15,931,268 bytes**. SHA-256: `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506`. The workflow independently computed the checksum and uploaded the APK/checksum pair. This is an unsigned candidate, not a production-distributable APK.
- The release workflow passed source regression tests, canonical package identity checks, release APK assembly, release flags/assets/alignment validation, and artifact upload.
- Android release SBOM validation workflow [#47021489834](https://github.com/ErTapanJatakia/JestBox/actions/runs/47021489834) succeeded. Artifact `jestbox-android-release-sbom-validation`, ID `15679626465`, contains the CycloneDX 1.6 runtime SBOM, APK/SBOM binding and packaged-manifest report.
- The binding records APK SHA-256 `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506` and SBOM SHA-256 `e03316f16ec633ec0903707af58828999eeddd71abc4dbc73d2d942b078cfb8a`. The SBOM validation step succeeded and bound the SBOM to the exact unsigned APK.
- The exact packaged-manifest verifier passed on the same APK: package `com.jestbox.app`; minSdk 29; targetSdk 36; `allowBackup=false`; no sensitive permissions detected; no explicit cleartext allowance. The workflow also checked APK alignment and required packaged assets.
- Fresh RuStore SDK provenance artifact `jestbox-rustore-sdk-provenance`, ID `15679246557`, was generated from this same release dependency resolution. Its uploaded ZIP SHA-256 digest is `66a41595ebacd25f7005e77f4ace93571c93c8979dfb72a3a768af6b3a3abe82`. It includes dependency coordinates, POMs, AAR manifest extracts and hashes, merged manifests and the manifest-merger report. Tracer Lite remains a transitive dependency through RuStore Push; no standalone Tracer activation is asserted.
- Source SBOM workflow [#47021489951](https://github.com/ErTapanJatakia/JestBox/actions/runs/47021489951) also succeeded and retained source inventory artifact #15680455121.

### Production-signed APK relationship and acceptance boundary

- The separately verified production-signed APK remains SHA-256 `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`, signed with the established production certificate SHA-256 `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`.
- That signed APK was built from source SHA `80e587ca25e10eb4dc6fa1a069f21a0524533d01`. PRs #157, #158, #159 and this evidence update are documentation-only; no application source/build inputs changed after that signed build. The fresh unsigned candidate hash remains identical to the previously inspected unsigned candidate. This supports the established source-equivalence assessment; it does not relabel the unsigned candidate as signed or claim a new signing operation.
- Physical-device acceptance remains passed **13/13**, including installation of production-signed v1.2 over v1.1 without uninstalling and retention of existing data.
- **Canonical-main CI and release evidence generation are complete for SHA `fe2f1adbb80826a328b68eb38d091f7f9d403283`.** This evidence update itself will require its own PR checks and post-merge canonical-main check cycle.
- RuStore Console upload, moderation submission and publication have not occurred. They remain gated until all other pending work is complete, under the maintainer's existing conditional authorization.



## Superseding final canonical-main evidence confirmation — 3 December 2026

This section supersedes the prior CI/evidence snapshot above and records the post-merge result for PR #161. The PR changes only the Android debug workflow's Maven Central mirror fallback; application source and release build inputs are unchanged.

### Canonical main and complete CI

- PR #161 was squash-merged as `c4524c91b4abecb0eef831714155142e4484a1e6`; its head was `89b78def61ef2d299489abc29da4170d4de4257e`.
- The exact PR head completed **27/27 checks successfully**, including Android debug, unsigned release/SBOM validation, all CodeQL analyses, OWASP ZAP, tablet validation and configured security/supply-chain scans.
- The merged canonical-main SHA `c4524c91b4abecb0eef831714155142e4484a1e6` completed **19/19 check runs successfully**, with zero failures or pending checks. This includes the Android debug build, Android release candidate, APK-bound SBOM/manifest validation, CodeQL, OWASP ZAP, Gitleaks, Trivy, OSV-Scanner, DevSkim, njsscan, zizmor, OpenSSF Scorecard, Syft, actionlint, smoke tests and tablet validation.
- Open pull requests after the merge: zero.
- The Android debug workflow's Google-hosted Maven Central mirror fallback succeeded on the PR head and the merged main SHA. The earlier HTTP 429 failure on the prior main commit is remediated.

### Fresh unsigned release candidate and checksum

- Canonical-main Android release-candidate workflow: [#47028152527](https://github.com/ErTapanJatakia/JestBox/actions/runs/47028152527).
- Artifact `jestbox-android-unsigned-release-candidate`, ID `15682895856`, contains `app-release-unsigned.apk` and its checksum.
- APK size: **15,931,268 bytes**.
- APK SHA-256: `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506`. The APK bytes were independently hashed after downloading the artifact; the result matches the embedded checksum file.
- This remains an unsigned engineering candidate, not the production-signed APK for distribution.

### Fresh APK-bound SBOM and packaged manifest

- Canonical-main SBOM/manifest validation workflow: [#47028152488](https://github.com/ErTapanJatakia/JestBox/actions/runs/47028152488).
- Artifact `jestbox-android-release-sbom-validation`, ID `15682271920`, contains CycloneDX 1.6 SBOM, APK/SBOM binding and packaged-manifest report.
- SBOM SHA-256: `07ef0b9f56b20c7f0fcd8c3574b3e06eed26789c30152630f9bfe1b077bf81ce`.
- The binding independently records source SHA `c4524c91b4abecb0eef831714155142e4484a1e6`, APK SHA-256 `d5c33da29bfa7a37fa322b173c96c3f0120ac9c605d9a9756e479e22b8360506`, SBOM SHA-256 above, package `com.jestbox.app`, version 1.2 / versionCode 3, and Gradle `:app` `releaseRuntimeClasspath`.
- Runtime inventory: **115 components**, **444 relationships**; **14 components have no declared licence metadata**. These omissions are explicitly reported and are not silently assigned a licence or treated as proof of prohibited use.
- Packaged-manifest validation result: **passed**. Package `com.jestbox.app`; minSdk 29; targetSdk 36; `allowBackup=false`; no sensitive permissions detected by the verifier; cleartext traffic not enabled. The exported RuStore Push messaging service and AndroidX Work components are documented with their required action/permissions.
- Manifest report SHA-256: `fa28a754ae81b04da58674375ce316c94db530cb7bd3c46ea66215c9e635c421`.

### Fresh RuStore SDK provenance

- Artifact `jestbox-rustore-sdk-provenance`, ID `15681937515`, generated by SBOM validation run #47028152488.
- It contains resolved release runtime dependencies, RuStore SDK POMs, AAR manifest extracts and hashes, merged manifests, manifest-merger report and dependency tree.
- The evidence retains the established SDK version coordinates and transitive dependency information. The Tracer Lite dependency remains recorded as transitive through RuStore Push; no standalone Tracer activation is asserted.

### Production-signing and physical acceptance relationship

- The separately verified production-signed v1.2 APK remains SHA-256 `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`, signed with the established production certificate SHA-256 `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`.
- It was built from source SHA `80e587ca25e10eb4dc6fa1a069f21a0524533d01`. PRs #157–#161 after that signed build are documentation/workflow-only and do not change application source or release build inputs. The fresh unsigned candidate's APK hash matches the previously inspected unsigned candidate.
- Physical-device acceptance remains **13/13 passed**, including production-signed v1.2 installation over v1.1 without uninstalling and retention of existing data. No repeat device test is required.
- The existing MobSF report on the exact signed APK remains as documented above: score 66, 0 High, 9 Warning, 2 Informational; seven generic hardcoded-string matches were attributed to generated metadata/SDK identifiers and no confirmed credential was found. MobSF is static analysis, not dynamic testing or a human-led penetration test.

### Final engineering evidence disposition and store gate

- Canonical-main CI, fresh unsigned release candidate/checksum, APK-bound CycloneDX SBOM, packaged-manifest verification and fresh RuStore SDK provenance are complete for SHA `c4524c91b4abecb0eef831714155142e4484a1e6`.
- PR #161 is merged and no engineering PRs remain open. This documentation update itself will undergo normal PR checks and a final post-merge check cycle.
- No RuStore Console upload, moderation submission or publication has occurred. The maintainer's existing conditional authorization permits those actions only after all other pending work is complete. Once this documentation update is merged and its required checks pass, the remaining sequence is final release-gate reconciliation followed by RuStore upload, moderation and publication.


## Superseding release status — 3 December 2026

This update supersedes earlier historical pending statements in this tracker where they conflict with the evidence below. Detailed signed-release checksums and provenance are recorded in [JESTBOX-V2-FINAL-SIGNED-RELEASE-2026-12-03.md](JESTBOX-V2-FINAL-SIGNED-RELEASE-2026-12-03.md).

- Final main commit after PR #165: `57006ba50d0d18adc5f694b58f2b502a7364cbe7`.
- Post-merge push workflows on that commit: **17/17 successful**, zero failures/cancellations/pending runs.
- Open pull requests at latest check: **0**.
- Protected production signing run #47044484042 succeeded from source commit `6726353196cc223126faae52a0a1493c4e534291`. The signed APK was independently downloaded and inspected; its checksum, v3 signature, original certificate identity, packaged manifest and APK-bound SBOM all match.
- The one-commit delta from the signing source to final main contains only workflow, documentation, SBOM initialization and screenshot test changes; no application runtime source or release identity changed. The signed APK is correctly attributed to the earlier source SHA, not relabelled as built from final main.
- The canonical-main unsigned release candidate run #47049086560 and SBOM validation run #47049086622 both succeeded. Their unsigned candidate is distinct from the production-signed APK and is not a substitute for it.
- Screenshot library generation and listing curation are complete; the maintainer has confirmed curation is already done.
- Physical-device acceptance remains maintainer-reported **13/13 passed**, including installation of the production-signed v1.2 update over v1.1 without uninstalling and retention of existing data.
- RuStore upload, moderation submission and publication remain pending. The maintainer's conditional authorization applies only after all other release tasks are complete.

### Remaining publication controls

1. Complete the final listing and release-evidence cross-check; screenshot curation is not outstanding.
2. Upload the exact production-signed APK and already-curated listing screenshots to RuStore Console.
3. Submit for moderation only after the upload/listing validation succeeds.
4. Publish after RuStore moderation acceptance.

No additional physical-device acceptance is requested by this update. Deferred push-server functionality and optional Tracer reporting remain outside the v2 publication gate as previously documented.


## Final post-PR-166 release evidence reconciliation — 3 December 2026, 13:30 IST

This update supersedes the prior post-PR-165 CI snapshot and historical pending statements where they conflict with the evidence below.

- Final main commit: `e1c89c26e136c94d57844b1c40bb2533160f05e7`, following merge of PR #166.
- Post-merge push workflows: **16/16 successful**, zero failures/cancellations/pending runs. The final-main Android release SBOM validation, Android release candidate, Android debug build, JestBox validation, CodeQL, Gitleaks, Trivy, OSV-Scanner, OpenSSF Scorecard, OWASP ZAP and remaining configured validation/security workflows all passed.
- Open pull requests: **0**.
- Final-main SBOM validation run [#47055247066](https://github.com/ErTapanJatakia/JestBox/actions/runs/47055247066) passed every job step, including release assembly, packaged-manifest verification, CycloneDX generation, exact unsigned APK binding, RuStore SDK provenance and evidence uploads.
- Unsigned SBOM/manifest artifact #15695707922 has digest `sha256:2ec9607a36f102023d7f34a3c9d0f32780248fe80374d00e895c8794002e3b7a`. Its binding records source commit `e1c89c26e136c94d57844b1c40bb2533160f05e7`, package `com.jestbox.app`, version 1.2 / versionCode 3, unsigned APK SHA-256 `ba6638200d906946e5fedf1a08304baa5799ba031f2b4f4e3ca63b1c9145f49d`, SBOM SHA-256 `bd632cde9fe007e0f8fc5c3e26c6cb067717c96d0b909a3124f9c7c838db66b2`, 115 runtime components and 444 relationships. The SBOM hash was independently checked against its binding.
- Packaged-manifest validation passed: minSdk 29, targetSdk 36, `allowBackup=false`, and no sensitive permissions detected by the verifier. The exported RuStore Push messaging service and AndroidX system components are documented with their expected action/permission boundaries.
- RuStore SDK provenance artifact #15696560273 has digest `sha256:544ec6e0053da5d334e1367605ab537c5c10e34c608871da314d9b214b3c6ece` and contains POMs, AAR manifest extracts and hashes, merged manifests, dependency tree and runtime dependency evidence. Fourteen SBOM components have no declared licence metadata; this remains an explicit metadata limitation, not an inferred licence or an automatic release blocker.
- The production-signed v1.2 APK remains separately verified at SHA-256 `1fe42011468259d974a221fb1f897a58ac0d2ee272713645674eb72e3ac55e9f`, signed by the established production certificate and bound to signing source commit `6726353196cc223126faae52a0a1493c4e534291`. The unsigned candidate hash above is not interchangeable with this signed APK hash.
- Physical-device acceptance remains maintainer-reported **13/13 passed**, including update installation over v1.1 without uninstalling and retention of existing app data. No repeat device acceptance is required.
- Screenshot library generation and user curation are complete; screenshot curation is not an outstanding task.

### Remaining publication controls

1. Complete the final RuStore Console listing cross-check against the approved listing draft (current Console values, category/age rating, available tags, developer contact, and final text). The repository listing document remains a draft and cannot prove the live Console fields or native-language review.
2. After that listing check and the release-evidence cross-check are complete, upload the exact production-signed APK and already-curated screenshots to RuStore Console under the existing conditional authorization.
3. Validate the uploaded package and listing, then submit for moderation.
4. Publish only after RuStore moderation acceptance.

No RuStore upload, moderation submission or publication has occurred as part of these CI runs. No additional physical-device acceptance is requested. Deferred push-server functionality and optional Tracer reporting remain outside the v2 publication gate.
