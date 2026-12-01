# JestBox v2 — External APK scan assessment and device acceptance addendum

**Assessment date:** 1 December 2026  
**Canonical source commit:** `05b99bb0d4ddaa7b258f445c6e378b695cb5d0a7`  
**Application:** `com.jestbox.app` — version `1.2`, versionCode `3`  
**Exact production-signed APK SHA-256:** `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`  
**Signing certificate SHA-256:** `bf24d400008bf790561b6a20e4724d95cbd312e9dd6a07a38d8872fb83dcc61f`

This addendum records the external scan reports and maintainer-reported physical-device acceptance for the exact signed APK above. It supersedes earlier statements in the release tracker and QA checklist that physical-device acceptance and production signing were still pending. It does not authorize RuStore upload, moderation submission, or publication.

## 1. Binary identity and acceptance

The MobSF and Hybrid Analysis reports both identify the exact APK SHA-256 recorded above. The hash also matches the protected production-signing workflow artifact for canonical main commit `05b99bb...`.

The maintainer reports all 13 physical-device acceptance checks passed:

1. Update installation over v1.1 without uninstalling.
2. Successful launch and retention of existing app data.
3. Offline operation without internet access.
4. Joke collections and categories.
5. Language selection and independent question-region behavior.
6. Theme rendering and persistence.
7. Navigation, orientation and tablet layout.
8. Accessibility and text scaling.
9. Reviews entry point under available RuStore conditions.
10. App Update screen and user-facing states.
11. Push opt-in and Android notification permission behavior.
12. Opt-out and permission-revocation behavior.
13. Background, foreground and resume without crashes.

**Evidence qualification:** these are maintainer-reported physical-device results; the repository does not contain device model/OS details or independently captured test logs. The reported passes are accepted as the current device-acceptance record, with that evidence boundary retained.

## 2. Hybrid Analysis report

**Report:** [Hybrid Analysis sample](https://www.hybrid-analysis.com/sample/2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23)  
**Analysis time:** 1 December 2026 00:27:10 UTC  
**Environment:** Android Static Analysis  
**Verdict:** Suspicious  
**Threat score:** 35/100  
**AV results:** 0 of 27 engines flagged the sample as malicious; the listed engines report `undetected`.

### Interpretation

The report's one “Malicious” behavioral indicator is the presence of `android.permission.RECEIVE_BOOT_COMPLETED`, sourced from the static parser. Its “Suspicious” indicator groups `INTERNET`, `RECEIVE_BOOT_COMPLETED`, and `WAKE_LOCK`, also from static parsing. These are permission-presence heuristics. They do not establish that JestBox executes code after reboot, maintains malicious persistence, or performs malicious network activity.

The repository's SDK provenance records `RECEIVE_BOOT_COMPLETED` as originating from RuStore Metrics 10.5.2. `INTERNET` is required for the RuStore SDK interactions and was already present. The permissions are therefore consistent with packaged SDK functionality, but their presence should not be described as proof that no background activity occurs.

The report also lists SQL statements in VK/RuStore metrics database classes, certificate and Base64 strings, generic HTTP/HTTPS strings, and ordinary APK/JAR/Kotlin metadata files. Those static strings do not demonstrate SQL injection, exfiltration, command-and-control, or malicious file drops.

**Internal report inconsistency:** the report says 0/27 engines flagged the APK as malicious and lists every engine as `undetected`, but a later informative sentence says 0/27 vendors “marked sample as clean.” “Undetected” is not the same as “marked clean.” The engine table and explicit malicious-detection count are the reliable interpretation; do not present this as 27 clean verdicts.

**Disposition:** the Suspicious 35/100 result is retained as a heuristic static-analysis verdict, not a confirmed malware finding. No malware detection was reported by the 27 listed engines.

## 3. MobSF report

**Report:** uploaded `MobSF-JestBox-v1.2.pdf`  
**Scanner:** MobSF 4.6.9  
**Scan time:** 1 December 2026, 00:27 UTC  
**Score/grade:** 66/100, Grade A, Low Risk  
**Findings:** 0 High, 9 Medium, 2 Informational, 3 Secure, 2 Hotspots  
**APK identity:** SHA-256 matches the production-signed candidate.

### Findings and contextual disposition

| Finding | Report location / code family | Assessment |
|---|---|---|
| Exported `JestBoxPushMessagingService` | Manifest, page 4 | Deliberate RuStore Push SDK integration. The official RuStore Push SDK 7.6.1 guide requires an exported service extending `RuStoreMessagingService` with the `ru.rustore.sdk.pushclient.MESSAGING_EVENT` action. The repository service has empty callbacks and deliberately does not persist, forward, or log tokens or message data. This is an intentional vendor-required exported component, not an accidental app activity. It remains an exposed component surface and must not be described as non-exported or risk-free. |
| AndroidX Work `SystemJobService` and `DiagnosticsReceiver` | Manifest, pages 4–5 | Framework components protected by `BIND_JOB_SERVICE` and `DUMP`. MobSF asks for the platform permission protection levels to be checked. The APK manifest verifier recognises these exact permission/component pairs; the report does not demonstrate an exploitable access path. |
| Logging | Code, pages 5–6 | Informational heuristic across Capacitor, RuStore, VK Push and Tracer SDK classes. It does not identify a concrete leaked secret or user-content log entry. |
| Raw SQL / possible SQL injection | Code, page 7 | Locations are VK Push/RuStore metrics persistence classes. The report does not identify attacker-controlled input reaching these statements; SQL syntax alone is not proof of injection. |
| Possible hardcoded sensitive information | Code, page 7; possible secrets, page 13 | The listed locations are largely Capacitor and SDK classes. The identifiable JestBox configuration string is the RuStore Push project ID, which is an application/project identifier used by the SDK, not the RuStore service token. The report does not establish that any listed opaque hash/UUID is a credential. Do not treat the heuristic as a confirmed secret disclosure. |
| Insecure random number generator | Code, page 8 | Locations are VK Push metrics and Tracer SDK classes. The report does not show use of these values for security-sensitive key, token, or authentication generation in JestBox. |
| External-storage access and temporary files | Code, page 8 | Locations are Capacitor file/share/WebChrome bridge classes. The report does not demonstrate that sensitive JestBox content is written to a world-readable location; these generic paths can support user-initiated file selection and sharing. |
| App-directory writes | Code, page 8 | Informational SDK path; app-private storage is not equivalent to public external storage. |
| APKiD resource-confusion, DexGuard, anti-debug and anti-VM indicators | Pages 3–4 | Tool heuristics identify obfuscation/packing-like and environment-check patterns in DEX/resources. These labels are not malware verdicts and do not establish malicious intent. |
| SMS-inbox behavior signatures | Pages 9–10 | The report maps generic file utility code to an SMS-related behavior rule. The listed manifest permissions do not include SMS permissions; this is not evidence that JestBox reads SMS messages. |
| Domain extraction | Pages 11–13 | Domains include RuStore/Tracer-related endpoints and general framework/documentation hosts. The domain malware check reports `ok`; the OFAC section lists no domains. Static domain extraction does not prove a connection was made or establish what data was transmitted. |

The report's page 13 “Possible Secrets” section lists several opaque values and the RuStore Push project ID. The project ID is present as a public SDK configuration value in the repository's Push preparation script. It is not a substitute for, or disclosure of, the protected RuStore service token. The service token must remain outside the APK, source tree and client configuration.

The report also identifies `ru.ok.tracer.*` classes and `sdk-api.apptracer.ru`. The appearance of these classes/hostnames in the APK is recorded as an SDK provenance observation; static extraction alone does not establish that the deferred Tracer product feature is enabled or that runtime telemetry is sent by JestBox.

### MobSF limitations

This is an automated static analysis report. It does not provide dynamic runtime traffic capture or prove exploitability for the listed code warnings. The report's score and grade should be quoted as scanner output, not as a universal security certification. No High finding was reported.

## 4. VirusTotal report status

**User-provided report URL:** [VirusTotal file report](https://www.virustotal.com/gui/file/2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23)

The URL points to the same APK SHA-256. The report contents and current engine ratio were not retrievable by the review tooling at the time this addendum was prepared. No VirusTotal verdict, engine count, or detection ratio is inferred here. Add those details only after the report content is available for direct inspection.

## 5. Consolidated assessment

- No supplied report establishes that this APK is malware.
- Hybrid Analysis returned a Suspicious static heuristic verdict, while its listed AV engines reported no malicious detections.
- MobSF returned Grade A / Low Risk, with no High findings and nine Medium warnings. The warnings have been contextually classified above; they are not automatically declared false positives or formally suppressed.
- The exported RuStore messaging service is required by the official SDK integration guide and is intentionally exported. That requirement explains the design but does not remove the component's exposure.
- The reports identify SDK/framework code and endpoint strings that should be distinguished from JestBox-owned behavior.
- Static reports do not replace dynamic testing, targeted component testing, or vendor-side review. The reported 13/13 physical acceptance passes complement the static results but do not prove the absence of vulnerabilities.

**Release disposition:** retain both reports as evidence for the exact signed candidate. No source-code modification or APK rebuild is justified solely by these heuristic findings. Keep the external scan record open for the VirusTotal result to be directly reviewed and appended. This is not a declaration that every warning is cleared.

## 6. Evidence references

- Production signing workflow: https://github.com/ErTapanJatakia/JestBox/actions/runs/46540606629
- Signed APK artifact: https://github.com/ErTapanJatakia/JestBox/actions/runs/46540606629/artifacts/15435514515
- MobSF report artifact: https://github.com/ErTapanJatakia/JestBox/actions/runs/46540606629/artifacts/15437246547
- Hybrid Analysis: https://www.hybrid-analysis.com/sample/2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23
- VirusTotal: https://www.virustotal.com/gui/file/2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23
- RuStore Push SDK 7.6.1 guide: https://www.rustore.ru/help/en/sdk/push-notifications/kotlin-java/7-6-1

## 7. Publication boundary

The exact production-signed v1.2 acceptance APK has been installed over v1.1 and passed the maintainer-reported 13-item device checklist. This does not authorize RuStore upload, moderation submission, or publication. Those actions remain subject to separate explicit authorization.


## 8. Zenbox Android static-analysis report

**Report generated:** 1 December 2026 00:30:52  
**Guest system:** Android Ultimate  
**Verdict:** Non Malicious  
**Score:** 31/100  
**File:** `JestBox-v1.2-production-signed-acceptance.apk`  
**SHA-256:** `2941cf6cd12c70b4a4b802e2039eff3289cfc1b79e0ff156eadf8dfa7a103b23`  
**Identity:** exact match to the production-signed v1.2 acceptance APK documented above.

### Indicator interpretation

Zenbox lists heuristic indicators across permissions, reflection, shortcut installation, wake locks, boot permissions, process discovery, crypto APIs, OS/device information queries, debugger/root checks, network access, overlay capability, file operations, keyguard access, installed-package queries, camera and GPS access, and a possible root-access request.

These are static or sandbox classification signals, not individually verified actions. The report explicitly states: **“Unable to instrument or execute APK, no dynamic information has been logged.”** Consequently, the report supplies no observed runtime event sequence, network session, data transmission, persistence action, overlay display, camera capture, GPS collection, or privilege escalation. The listed indicators should not be represented as proof that those actions occurred.

The report's system-summary entries include potentially dangerous permissions, settings reads and SQLite table creation. Data-obfuscation/reflection, persistence/installation, boot-survival, anti-analysis, device fingerprinting, networking, overlay, file and sensitive-information categories are heuristic labels. The score of 31/100 and verdict of Non Malicious are scanner outputs, not a guarantee of safety or a universal certification.

### MITRE ATT&CK mappings

Zenbox maps the static indicators to:
- **Stealth:** T1421 System Network Connections Discovery (medium), T1430 Location Tracking (medium), T1426 System Information Discovery (medium), T1424 Process Discovery (medium).
- **Credential Access:** T1430 Location Tracking (medium).
- **Command and Control:** T1573 Encrypted Channel (low), T1095 Non-Application Layer Protocol (low), T1071 Application Layer Protocol (low).

These are vendor-generated mappings with stated confidence levels. The low-confidence C2 mappings are not evidence of an established C2 channel. In particular, the report records no dynamic instrumentation or execution and therefore no observed C2 traffic. The ATT&CK labels should remain attributed to Zenbox rather than being stated as confirmed JestBox techniques.

### Network indicators

Zenbox extracted 16 URL strings, including Android XML/schema references, Apache licensing, Kotlin/JetBrains and Chromium issue references, Tracer and RuStore SDK endpoints, and URLs embedded in `JestBox-Original.png` metadata (including Trufo/C2PA certificate and provenance references). It separately resolved `lh3.googleusercontent.com` and listed IP addresses associated with Google infrastructure and other hosting networks.

The report does not establish that these URLs or IP addresses were contacted by the app. Several are static documentation/schema/license references or embedded image metadata rather than application endpoints. SDK hostnames such as `sdk-api.apptracer.ru`, `trk.mail.ru` and `stats-dg.rustore.ru` should be recorded as strings found in the sample; their presence alone does not prove that Tracer is enabled, that a request was sent, or that personal data was transmitted. The dynamic-analysis limitation is decisive here.

### Dropped-file result

The only listed dropped item is:

`/data/user/0/com.jestbox.app/app_webview/webview_data.lock`

It is identified as a data file, not an executable. Its app-private WebView path and lock-file name are consistent with WebView runtime state. This finding does not establish a malicious payload drop.

### Disposition and limitations

- Record the **Non Malicious, 31/100** result as a favourable additional static-analysis opinion for the exact signed APK.
- Do not treat the score as a probability of malware or as a security certification.
- Do not treat the permission/API/ATT&CK indicators as confirmed runtime behaviour.
- Do not infer C2, GPS exfiltration, camera capture, overlay abuse, root escalation, boot persistence, or malicious file creation from this report.
- No source modification or APK rebuild is justified by these heuristic indicators alone.
- This report does not replace dynamic network capture or targeted runtime verification; it explicitly failed to instrument or execute the APK.

**Consolidated scanner position:** Hybrid Analysis reported Suspicious (35/100) with 0/27 AV engines flagging the sample as malicious; MobSF reported Grade A / Low Risk with 0 High findings; Zenbox reported Non Malicious (31/100) but no dynamic telemetry. The differing labels reflect different static-analysis heuristics and should be presented together, with their limitations, rather than averaged into a single score.

**Evidence source:** user-provided Zenbox Android report generated 1 December 2026 00:30:52; exact APK identity verified by matching SHA-256.
