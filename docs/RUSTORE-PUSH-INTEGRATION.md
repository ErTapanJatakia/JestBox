# RuStore Push integration

JestBox integrates RuStore Push SDK **7.6.1** using the Console project ID for package `com.jestbox.app`.

## Consent and data boundaries

- Notification permission is requested only through the explicit `RuStorePush.requestNotificationPermission()` Capacitor method.
- Android 13+ requires runtime `POST_NOTIFICATIONS` permission. Earlier Android versions do not expose this runtime permission.
- The SDK project ID is a public client configuration value, not a credential.
- The RuStore service token is a server-side secret. It must never be committed, placed in the APK, or exposed to JavaScript.
- Push tokens and message payloads are not persisted, logged, or transmitted by JestBox.
- The user can disable notifications in Settings & Superpowers. Opt-out clears the local preference and, if the SDK is initialized, requests deletion of the current SDK token. If token deletion fails, the UI reports that it could not be confirmed and keeps the disable action available for retry; future launches still skip SDK initialization.
- Data-only payloads are ignored. Notification payloads with notification fields are rendered by the SDK.
- No joke text, clipboard content, analytics identifiers, or user-entered content is collected.

## Build integration

`scripts/prepare-android-rustore-push.mjs` runs after Capacitor sync and the Review/App Update preparation scripts. It adds the pinned SDK dependency, trusted Maven repository, consent-aware Application class, service declaration, native service, and Capacitor permission bridge. It fails closed on an unexpected app ID, lookalike RuStore repository hostname, or conflicting project ID.

The project ID may be overridden for a separate build with `RUSTORE_PUSH_PROJECT_ID`; do not use a different ID unless the corresponding Console project matches the package name and signing certificate.

## Current limitations

This is client-side SDK integration only. No server-side push sender, token registration endpoint, topic subscription, or automatic promotional notification flow is included. A service token is not needed by the Android client. Production delivery still requires a build signed with the certificate registered in RuStore Console, a compatible distributor app on the device, and a real-device test.
