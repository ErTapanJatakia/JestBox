# JestBox Network Transport and Cryptography Review

## Scope and current architecture

The product is designed as an offline-first static application with locally bundled content. The Android wrapper uses Capacitor and a narrow native sharing integration. Build workflows download dependencies, SDK components, scanner images and reports; those CI interfaces are distinct from application runtime network access.

## Review requirements

For every new runtime network interface, record:
- destination, purpose, data categories and direction;
- transport protocol and minimum TLS version;
- certificate and hostname verification behaviour;
- authentication and secret scope;
- redirects, proxy handling, timeout and retry behaviour;
- logging, retention and privacy implications;
- test evidence and owner.

Do not disable certificate verification or allow cleartext transport as a convenience workaround. Any exception requires explicit risk acceptance and a documented expiry.

## Cryptography

Use platform-maintained cryptographic libraries and APIs. Do not invent custom cryptographic protocols. Signing key material must remain in the protected production-signing boundary. Public certificate fingerprints may be documented; private keys, keystore bytes and passwords must never be committed or logged.

## Current review boundary

No independent runtime network interception or TLS penetration test is claimed by this policy. Reassess if JestBox adds remote APIs, telemetry, analytics, authentication, remote content, sync or other application-initiated network calls.

## RuStore Review SDK network boundary — v2 integration

The Review SDK is invoked only after sustained user engagement. The app passes no joke text, clipboard contents, locale preference, or other user-entered content to the SDK. The SDK itself communicates with RuStore to prepare and display its review flow. RuStore requires a current installed client, an authenticated RuStore user, and a published app. The SDK result does not expose the rating or review text to JestBox.

The native bridge uses a narrow two-method API (prepare, launch), returns a no-op/failure result when the SDK cannot operate, and enforces a private on-device 24-hour request cooldown plus the documented short-lived ReviewInfo window. The bridge script does not directly add manifest permissions, but the resolved SDK dependency graph contributes runtime modules named Analytics and Metrics and the merged manifest now declares ACCESS_NETWORK_STATE and RECEIVE_BOOT_COMPLETED in addition to the existing INTERNET permission. No JestBox-owned telemetry endpoint or backend is introduced; the manifest merger attributes both additional permissions and SendMetricsEventJobService to RuStore metrics 10.5.2. The exact data payloads, triggers, retention, and processing locations remain unverified and are a release blocker.

**Release gate:** the public integration guide does not fully enumerate provider-side request fields, retention, or processing locations. Confirm these with current RuStore SDK terms/privacy documentation and reconcile the app privacy notice before enabling the Review flow in a public release. A successful build is not a substitute for that review.
