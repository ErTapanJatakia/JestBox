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
