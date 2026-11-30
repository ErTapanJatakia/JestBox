# RuStore SDK licence and provenance register

**Assessment date:** 30 November 2026  
**Repository baseline:** `main` at `8c5b725ad16e47419c399980a3ae2bc8abab4ca1`  
**Scope:** RuStore Android SDK runtime components in JestBox v2

## Executive disposition

**Status: vendor terms confirmation required; no licence identifiers are inferred.**

The canonical-main CycloneDX 1.6 runtime SBOM (run #46373862112) contains 115 components and 444 relationships. Its APK binding records 14 components without declared licence metadata. The separate provenance artifact contains the ten RuStore SDK POMs and AAR manifest extracts. The inspected POMs do not contain Maven `<licenses>` declarations. The collected AARs did not expose LICENSE/NOTICE/COPYING entries.

These observations describe the metadata available in the inspected build artifacts. They do **not** establish that any SDK is unlicensed, prohibit use, or determine the applicable contractual terms. Do not assign SPDX identifiers based on assumption.

## Runtime RuStore SDK inventory

| Maven component | Version | Integration |
|---|---:|---|
| `ru.rustore.sdk:activitylauncher` | 10.5.2 | RuStore SDK support module |
| `ru.rustore.sdk:analytics` | 10.5.0 | RuStore SDK support module |
| `ru.rustore.sdk:appupdate` | 10.5.2 | Flexible App Update |
| `ru.rustore.sdk:core` | 10.5.0 | RuStore SDK support module |
| `ru.rustore.sdk:metrics` | 10.5.2 | RuStore SDK support module |
| `ru.rustore.sdk:push-common` | 7.6.1 | Push support module |
| `ru.rustore.sdk:push-core` | 7.6.1 | Push support module |
| `ru.rustore.sdk:pushclient` | 7.6.1 | Push client |
| `ru.rustore.sdk:reactive` | 10.5.0 | RuStore SDK support module |
| `ru.rustore.sdk:review` | 10.5.2 | Ratings & Reviews |

The SBOM's remaining four components without declared licence metadata are generated first-party Android/Capacitor project modules, not additional RuStore vendors.

## Evidence references

- Canonical-main validation: [run #46373862112](https://github.com/ErTapanJatakia/JestBox/actions/runs/46373862112)
- CycloneDX binding and SBOM artifact: [artifact 15356415182](https://github.com/ErTapanJatakia/JestBox/actions/runs/46373862112/artifacts/15356415182)
- RuStore SDK provenance archive: [artifact 15355159508](https://github.com/ErTapanJatakia/JestBox/actions/runs/46373862112/artifacts/15355159508)
- RuStore developer distribution agreement: https://www.rustore.ru/help/legal/devs/developers-agreement
- RuStore SDK catalog: https://www.rustore.ru/help/sdk
- RuStore SDK compatibility documentation: https://www.rustore.ru/help/en/sdk/sdk-compatibility

The developer distribution agreement governs distribution through RuStore. It is not, by itself, a component-by-component SDK licence schedule. The public SDK pages reviewed describe integration and compatibility but do not establish the licence grant for each binary component.

## Required vendor clarification

Before release-source freeze, obtain written confirmation from RuStore (or the relevant SDK rights holder) covering:

1. The licence/terms governing redistribution of each listed SDK AAR and its transitive runtime components inside a third-party app.
2. Whether the terms are free for the intended commercial/non-commercial use and whether attribution, notices, source disclosure, or other obligations apply.
3. Whether separate terms apply to Reviews, App Update and Push SDKs or to their shared support modules.
4. Whether the terms permit distribution through RuStore by an individual developer located outside the Russian Federation.
5. The authoritative versioned terms URL and effective date.

For Push SDK questions, the official RuStore developer update directs developers to `notifysupport@vk.company`; for other SDKs it lists `support@rustore.ru`. Confirm the appropriate rights-holder contact if support redirects the request.

## Release rule

- Keep missing licence metadata visible in the SBOM.
- Do not invent SPDX IDs or convert absence of metadata into an assumed Apache/MIT/proprietary licence.
- Preserve the POMs, AAR checksums and provenance artifact with the release evidence.
- Record the vendor's response and applicable terms before declaring this gate complete.
- This register does not itself grant permission to sign, upload or publish JestBox v2.
