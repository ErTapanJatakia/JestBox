# JestBox v2 — Release acceptance tracker

**Assessment date:** 30 November 2026  
**Canonical source:** `main` at `8c5b725ad16e47419c399980a3ae2bc8abab4ca1`  
**Target:** `com.jestbox.app`, version `1.2`, versionCode `3`

## Current verified position

- PR #142 and PR #143 are merged; no open PRs were reported in the latest repository refresh.
- The latest main commit check-run snapshot contains 19/19 successful checks.
- Unsigned release candidate run #46371367039 succeeded on the prior main source SHA `427dd24187940ad473a5496d9ba63ee6658677dc`.
- Canonical-main SBOM run #46373862112 succeeded on `8c5b725ad16e47419c399980a3ae2bc8abab4ca1`.
- The SBOM binding reports APK SHA-256 `967d39cd7d19b4c3858979d6cf6fa45fcbeb87fcfe8bc032317fec596deb232d`, SBOM SHA-256 `6a106c35b1df43107cb88d73f9e33953749c4f9344df6336f3a04e727739ae40`, 115 components and 444 relationships.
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

## Privacy-notice reconciliation

The current English and localized privacy notices already describe:
- offline-first joke browsing and on-device preferences;
- the RuStore Reviews & Ratings flow and the limits of publicly documented SDK data fields;
- optional Push opt-in, Android notification permission, push-token handling, and the absence of a server-side sender;
- general platform-provider processing.

The Android app also integrates RuStore App Update SDK 10.5.2 with a FLEXIBLE-only update flow. The current privacy notices do not clearly name this SDK or explain that update availability checks/update hand-off may involve RuStore. The exact technical fields processed by the SDK are not established by the reviewed public guide.

**Required action:** confirm the relevant data processing details with RuStore, then update the canonical privacy policy and all seven localized versions consistently. Until then, do not claim that the privacy notice fully enumerates App Update SDK processing. Do not add unsupported claims about data fields or retention.

## Device acceptance still required

Perform the following on a compatible physical Android device with a build signed by the certificate registered for the corresponding RuStore Console project:

1. Fresh install and offline joke browsing, language selection, theme and accessibility preferences.
2. Review flow: expected graceful no-op when RuStore is unavailable, outdated or the user is not signed in; no app interruption.
3. Flexible update: available update, user confirmation, defer/resume, download completion and explicit completion; verify no immediate/silent update path is invoked.
4. Push: no SDK initialization or permission prompt before opt-in; opt-in permission behavior on Android 13+; restart initialization; revoked permission; opt-out and retry behavior when token deletion fails.
5. Distributor absent/present behavior and a controlled end-to-end notification test, if a sender/Console test facility is available.
6. Regression of offline functionality and existing joke collections.

A debug or unsigned APK cannot establish production-signature compatibility with the RuStore Console project.

## Remaining release sequence

1. Obtain RuStore SDK licence/redistribution terms and record the authoritative response.
2. Confirm App Update SDK data processing and update all localized privacy notices consistently.
3. Run packaged-manifest validation against the frozen main-source candidate and preserve its report.
4. Complete physical-device acceptance.
5. Freeze exact source SHA, APK, SBOM, manifest report, provenance, privacy notice and test evidence.
6. Use the existing protected production-signing workflow and approval checkpoint.
7. Verify the signed APK and its certificate identity, checksum, alignment, manifest and signed-APK-bound SBOM.
8. Obtain separate explicit authorization before RuStore upload, moderation submission or publication.

## Explicit boundaries

No production signing, store upload, moderation submission, public release, or creation of a durable public release archive is authorized by this tracker. GitHub Actions artifacts are temporary and subject to repository retention.
