# JestBox v2 — Final signed release evidence

**Evidence date:** 3 December 2026  
**Signing workflow:** [Run #46996879218](https://github.com/ErTapanJatakia/JestBox/actions/runs/46996879218)  
**Canonical source commit:** `bf4b0e88c168307f1f722e133acc4984d1cb3c90`  
**Application:** `com.jestbox.app`, version `1.2`, versionCode `3`  
**Signed APK SHA-256:** `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`  
**Signing certificate SHA-256:** `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`

## 1. Protected production signing

The protected production-signing workflow completed successfully from canonical `main` commit `bf4b0e88c168307f1f722e133acc4984d1cb3c90`.

All production-signing job steps completed successfully, including checkout of the exact trusted main commit, locked dependency installation and regression tests, canonical application ID verification, release build, protected-secret verification and signing with the original production identity, SBOM generation and binding, artifact upload, isolated MobSF scan, and cleanup of temporary signing/scanner material.

The run-level check snapshot contains **20 checks: 20 successful, 0 failed, 0 pending**.

### Signature and binary verification

- APK SHA-256: `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`
- APK size: 16,010,267 bytes
- Package: `com.jestbox.app`
- Version: `1.2` (versionCode `3`)
- Signing certificate SHA-256: `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`
- Key algorithm and size: RSA 4096
- APK Signature Scheme v3: verified
- APK alignment: verified
- `debuggable=false`
- Manifest assessment: passed

The certificate fingerprint matches the established production signing identity. The exact signed APK SHA-256 was independently recomputed from the downloaded workflow artifact and matches the checksum file and SBOM binding.

The signed APK bytes have the same SHA-256 as the previously assessed v1.2 acceptance APK. Therefore, the maintainer-reported 13/13 physical-device acceptance results and previously supplied Hybrid Analysis, MobSF, VirusTotal URL and Zenbox evidence refer to the same APK bytes. The current workflow additionally binds those bytes to canonical main and refreshed SBOM provenance. No device retest is implied.

## 2. Signed APK and SBOM artifacts

- [Production-signed APK artifact](https://github.com/ErTapanJatakia/JestBox/actions/runs/46996879218/artifacts/15668751596)
- [MobSF signed APK report and evidence artifact](https://github.com/ErTapanJatakia/JestBox/actions/runs/46996879218/artifacts/15668231803)

CycloneDX runtime SBOM binding:
- SBOM SHA-256: `e852b7dd47adf836c982a0f4be112f3cf7b9fe5777ca27e81a22711b7483787a`
- APK SHA-256: `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`
- Runtime components: 115 (115 Maven; 74 AndroidX)
- Dependency relationships: 444
- Components without declared licence metadata: 14

The 14 components without declared licence metadata remain disclosed; no licence has been inferred. The SBOM describes the Gradle `:app` release runtime classpath, not Android platform APIs, build plugins or host-runner packages.

## 3. MobSF scan of the exact signed APK

The workflow used a pinned MobSF container, scanned the exact signed APK, retained the JSON report and human-readable summary, then removed the temporary container.

- MobSF security score: 66
- High findings: 0
- Warning findings: 9
- Informational findings: 2
- Tracker detections: 0
- Network-security findings: none reported by the MobSF network-security section

Warning categories in the JSON include exported-component/manifest permission-protection heuristics, raw SQL query patterns in VK Push and RuStore metrics SDK code, possible hardcoded values in Capacitor and SDK classes, external-storage and temporary-file patterns, and insecure-random patterns in SDK code. Informational findings include generic SDK logging. MobSF also reports secure root-detection and SSL-pinning indicators.

These are automated static-analysis classifications, not confirmed exploitable vulnerabilities. The exported JestBox push messaging service is an intentional RuStore Push SDK integration; it remains an exposed component surface and is not described as risk-free. The report does not establish attacker-controlled SQL input, leaked credentials, sensitive log contents, or malicious network activity. The full JSON report is retained in the MobSF artifact.

## 4. Existing acceptance and external scan evidence

The APK hash matches the previously assessed and physically accepted v1.2 APK. The maintainer-reported physical-device checklist remains **13/13 passed**, including update installation over v1.1 without uninstalling and retention of existing app data.

Existing external scan interpretations remain as documented in [the external scan assessment](JESTBOX-V2-EXTERNAL-SCAN-ASSESSMENT-2026-12-01.md):
- Hybrid Analysis: Suspicious heuristic verdict (35/100); 0/27 listed AV engines flagged the sample as malicious. `undetected` is not equivalent to `clean`.
- MobSF external report: Grade A / Low Risk, 0 High findings; warning dispositions are contextual, not blanket false-positive declarations.
- Zenbox: Non Malicious (31/100), with the explicit limitation that it could not instrument or execute the APK and logged no dynamic information.
- VirusTotal: the supplied URL is hash-matched, but its report contents and current engine ratio have not been independently retrieved. No verdict or detection ratio is inferred.

Static scan results do not replace dynamic network capture, targeted runtime component testing or vendor review. No source change or APK rebuild is justified solely by the heuristic findings described above.

## 5. Current release boundary

This evidence establishes that a production-signed v1.2 APK has been built from canonical main, verified against the original signing certificate, bound to an SBOM, and scanned by MobSF. It does **not** by itself constitute final release sign-off or publication.

Remaining release controls:
1. Complete source/evidence freeze and final documentation review.
2. Preserve the VirusTotal evidence limitation unless the report becomes directly inspectable.
3. Review outstanding CodeQL Java/Kotlin extraction-quality diagnostics; the check passed and results uploaded, but available logs did not establish improved extraction-quality metrics.
4. Complete final release acceptance.
5. Only after all other pending tasks are complete, proceed with the already-authorized conditional RuStore upload, moderation submission and publication.

No RuStore upload, moderation submission or publication was performed by workflow run #46996879218.


## Superseding signed-release evidence — 3 December 2026, 12:04 IST

This addendum supersedes the earlier signing-run, artifact, checksum and source-commit references above. It records the latest independently inspected production-signed APK artifact.

- Protected signing workflow: [run #47044484042](https://github.com/ErTapanJatakia/JestBox/actions/runs/47044484042), successful; all 15 substantive steps passed.
- Signing source commit: `6726353196cc223126faae52a0a1493c4e534291`.
- Production-signed APK artifact: [artifact #15688594146](https://github.com/ErTapanJatakia/JestBox/actions/runs/47044484042/artifacts/15688594146); uploaded artifact digest `sha256:29b53bba3e3c53e0f696690199abad4aae76e7061940679ff62bc497226e5ab2`.
- Companion MobSF evidence artifact: [artifact #15690780247](https://github.com/ErTapanJatakia/JestBox/actions/runs/47044484042/artifacts/15690780247); uploaded artifact digest `sha256:e8032348ab7db5d22847e7c73cb0e265b7f34003cf514d93c652a00da2a2aefe`.
- APK size: 16,010,267 bytes; package `com.jestbox.app`; version `1.2`; versionCode `3`.
- Signed APK SHA-256 independently recomputed after downloading and extracting the artifact: `1fe42011468259d974a221fb1f897a58ac0d2ee272713645674eb72e3ac55e9f`. It matches the included checksum file and the APK hash in the signed-APK SBOM binding.
- Signing certificate SHA-256: `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`; RSA 4096-bit; APK Signature Scheme v3 verified.
- Packaged-manifest assessment: `passed`; minSdk 29; targetSdk 36; `allowBackup=false`; no sensitive permissions detected by the verifier. Exported RuStore push service and AndroidX services are explicitly reviewed in the report.
- Signed-APK CycloneDX SBOM SHA-256: `cd734e2288ce81c1144688246064f5e220b4e01a8ec9f6e2a07888c91393a234`; 115 runtime components, 444 relationships, 14 components without declared licence metadata. The binding explicitly identifies the exact signed APK hash and source commit.
- MobSF assessment is scoped to this exact signed APK; the existing report records score 66, zero High findings, nine Warning findings, two Informational findings and zero tracker detections. See the companion evidence artifact for the complete report.

### Relationship to final main

The final post-PR-165 main commit is `57006ba50d0d18adc5f694b58f2b502a7364cbe7`. A GitHub compare of signing source `6726353196cc223126faae52a0a1493c4e534291` to final main shows one subsequent commit, changing only:
- `.github/workflows/android-release-sbom-validation.yml`
- `.github/workflows/rustore-screenshot-library.yml`
- `docs/RUSTORE-SCREENSHOT-LIBRARY-PLAN.md`
- `docs/RUSTORE-STORE-LISTING-AND-ASO.md`
- `scripts/android-release-sbom.init.gradle`
- `tests/rustore-screenshot-library.mjs`

No application runtime source, native bridge, joke content, package/version metadata, or production-signing workflow file changed in that comparison. Therefore the signed APK remains traceable to the immediately preceding source commit, and the final-main delta is non-runtime workflow/documentation/test scope. Do not mislabel the APK as having been built from commit `57006ba`; its exact source commit remains `6726353`.

The post-merge unsigned candidate and SBOM validation run #47049086622 are separate CI evidence. Its unsigned APK hash must not be substituted for the signed APK hash above.

The production-signed artifact is retained as a GitHub Actions artifact and has not been uploaded to RuStore. No moderation submission or publication is claimed by this addendum.


## Final post-PR-166 main-branch validation — 3 December 2026, 13:30 IST

This addendum supersedes the earlier post-PR-165 workflow snapshot above. It records the completed main-branch validation after PR #166 was merged.

- PR #166, [docs: reconcile final signed v2 release evidence](https://github.com/ErTapanJatakia/JestBox/pull/166), merged at 2026-12-03 07:06:27 UTC as commit `e1c89c26e136c94d57844b1c40bb2533160f05e7`.
- All **16/16** push-triggered workflows for that exact main commit completed successfully; zero failed, cancelled, or pending runs. This includes the Android release candidate, Android debug build, JestBox validation, CodeQL, Gitleaks, Trivy, OSV-Scanner, OpenSSF Scorecard, OWASP ZAP, DevSkim, njsscan, actionlint, zizmor, Syft, tablet screenshot validation, and Android release SBOM validation.
- Open pull requests at the final check: **0**.

### Final-main unsigned release and SBOM validation

- Android release SBOM validation: [run #47055247066](https://github.com/ErTapanJatakia/JestBox/actions/runs/47055247066), successful. All job steps passed, including locked dependency installation and regression tests, unsigned release build, exact packaged-manifest verification, CycloneDX generation, APK/SBOM binding, RuStore SDK provenance collection, and both evidence uploads.
- Unsigned SBOM/manifest artifact: [artifact #15695707922](https://github.com/ErTapanJatakia/JestBox/actions/runs/47055247066/artifacts/15695707922); uploaded artifact digest `sha256:2ec9607a36f102023d7f34a3c9d0f32780248fe80374d00e895c8794002e3b7a`.
- RuStore SDK provenance artifact: [artifact #15696560273](https://github.com/ErTapanJatakia/JestBox/actions/runs/47055247066/artifacts/15696560273); uploaded artifact digest `sha256:544ec6e0053da5d334e1367605ab537c5c10e34c608871da314d9b214b3c6ece`.
- Binding source commit: `e1c89c26e136c94d57844b1c40bb2533160f05e7`; package `com.jestbox.app`; version `1.2`; versionCode `3`.
- Unsigned APK SHA-256 recorded by the binding: `ba6638200d906946e5fedf1a08304baa5799ba031f2b4f4e3ca63b1c9145f49d`; APK size 15,931,072 bytes.
- CycloneDX 1.6 SBOM SHA-256: `bd632cde9fe007e0f8fc5c3e26c6cb067717c96d0b909a3124f9c7c838db66b2`. The hash was independently recomputed from the artifact and matches the binding.
- Runtime inventory: 115 components, 115 Maven components, 74 AndroidX components, 444 dependency relationships; 14 components lack declared licence metadata. Missing licence metadata remains disclosed, not inferred.
- The packaged-manifest report result is `passed`: minSdk 29, targetSdk 36, `allowBackup=false`, no explicit cleartext allowance, and no sensitive permissions detected by the verifier. The RuStore Push messaging service and AndroidX exported services/receivers are documented with their expected actions or required permissions.
- The provenance archive contains resolved release runtime dependencies, RuStore SDK POMs, AAR manifest extracts and hashes, merged manifests, manifest-merger report, and dependency tree. The Tracer Lite dependency remains identified as transitive through RuStore Push; no standalone Tracer activation is asserted.

**Evidence boundary:** this run validates an unsigned candidate and its runtime dependency graph. Its APK hash is not the production-signed APK hash and must not replace the signed APK SHA-256 recorded in the preceding signed-release addendum. The production-signed v1.2 artifact remains the separately verified release artifact built from source commit `6726353196cc223126faae52a0a1493c4e534291`; no application-runtime change is implied by the documentation/workflow merge.

The production-signed APK has not been uploaded to RuStore. No moderation submission or publication is claimed.
