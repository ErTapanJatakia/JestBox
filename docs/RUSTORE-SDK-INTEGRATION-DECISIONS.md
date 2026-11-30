# JestBox — RuStore SDK integration decisions

**Decision date:** 30 November 2026  
**Scope:** RuStore Reviews & Ratings 10.5.2, App Update 10.5.2, Push 7.6.1  
**Purpose:** Record the practical engineering conclusions so incomplete public metadata does not repeatedly interrupt product delivery.

## 1. Operating principle

Privacy and security are engineering considerations, not a demand for a claim of perfect compliance or a reason to indefinitely suspend product work. Document known behavior accurately, avoid unsupported assertions, minimize unnecessary data flows, and continue implementing the agreed product scope. Reopen an item only when new evidence, a code change, or a concrete product requirement makes it material.

This document is an engineering assessment, not legal advice, certification, or a guarantee that a third-party provider collects no technical data.

## 2. Reviews & Ratings SDK 10.5.2

- Integrated through the native bridge and invoked after the configured engagement threshold.
- The app does not pass joke text, clipboard contents, local preference history, or user-entered content to the review SDK.
- RuStore controls whether its review UI is shown. The app does not receive the user's rating or review text.
- Public documentation does not enumerate every technical field or retention detail used by supporting SDK modules.
- Decision: retain the integration; describe its known interaction in the privacy notice; do not add speculative consent UI or claim a complete provider-side data inventory.

## 3. App Update SDK 10.5.2

- Integrated through a narrow native bridge.
- The native SDK dependency and bridge are integrated and registered, but source inspection confirms the current app UI does not yet expose an update-check control and no JavaScript call site invokes the bridge. Therefore no app-initiated update check currently occurs through this bridge.
- The bridge is implemented for update availability checks, user-confirmed FLEXIBLE start, and FLEXIBLE completion. SILENT and IMMEDIATE paths are not exposed.
- The next product implementation step is to add the Settings & Superpowers update control and wire it to this bridge. This is an outstanding feature task, not a privacy blocker.
- RuStore's documented update check evaluates service/client and account conditions and returns update availability and installation status.
- The bridge does not pass joke text, clipboard contents, or local display/accessibility preferences to the update SDK.
- The public guide does not provide a complete provider-side technical field list or retention schedule.
- Decision: retain the integration. The canonical and seven localized privacy notices now state the current bridge/UI status and describe the intended FLEXIBLE-only flow without inventing data fields or retention periods.

Official guide: https://www.rustore.ru/help/en/sdk/updates/kotlin-java/10-5-2

## 4. Push SDK 7.6.1

- Client integration is consent-aware: auto-initialization is disabled, opt-in is explicit, Android 13+ permission is requested after the user's action, and opt-out attempts token deletion.
- The client SDK does not provide a server-side sender. No service token is embedded in the app.
- Decision: retain the existing client integration. Do not build a server-side sender unless a concrete product use case and free, secure delivery architecture are approved. This is a product-scope decision, not a privacy blocker.

## 5. SDK licence and redistribution interpretation

- Resolved RuStore SDK POMs inspected for this project omit Maven `<licenses>` metadata; inspected AAR archives did not contain standalone LICENSE/NOTICE/COPYING files.
- An absent metadata declaration is not proof that an SDK is unlicensed, nor proof that use is prohibited.
- A sample project's MIT licence does not automatically apply to separately published Maven SDK artifacts. JestBox does not label the SDK binaries as MIT, Apache-2.0, or another open-source licence.
- The practical engineering interpretation is to treat the artifacts as vendor-provided RuStore SDK components and use them in the manner described by RuStore's official integration guides: resolve them from the official Maven repository and bundle them only as dependencies of the JestBox Android application. JestBox does not redistribute the AARs as standalone products, modify or relicense them, or claim ownership of them.
- No evidence reviewed identifies a prohibition on this ordinary app-integration pattern. The lack of a machine-readable licence field is recorded in provenance but is not treated as a release blocker. If an explicit SDK licence or restriction is later found, update this decision based on that actual text.

## 6. Release and product decision

The SDK documentation limitations above are recorded, not left as open-ended tasks. They do not require vendor support tickets, new consent screens, SDK removal, or pausing the agreed v2 implementation. Continue functional implementation, CI validation, release-candidate preparation and device acceptance.

Keep normal release controls separate: source freeze, candidate validation, protected signing, signed APK verification, and the user's explicit authorization for RuStore submission/publication. This decision does not authorize signing or publication.

## 7. Reopen criteria

Revisit this assessment only if:
- the app begins sending joke content, clipboard contents, account data, or other user content to an SDK;
- a new SDK version or integration changes permissions, network behavior, or payloads materially;
- an actual SDK licence/contract clause or bundled notice imposes a specific requirement;
- RuStore publishes reliable new technical data/retention details; or
- a concrete functional defect appears during device acceptance.

Do not reopen the topic solely because a POM lacks a licence field or a public guide does not publish every internal provider data field.
