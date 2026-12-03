# JestBox RuStore screenshot library plan

**Target:** 60 genuine application-interface captures — at least 30 Phone and 30 Tablet.  
**Priority markets:** Russian Federation and India.  
**Locales:** `ru-RU`, `en-IN`, `hi-IN`, and `ur-IN`.  
**Themes:** all ten production themes.  
**Source:** the production JestBox application built from the checked-out Git commit.

## Capture matrix

| Device | Russian | Indian-market | Total |
|---|---:|---:|---:|
| Phone, portrait 432 × 768 | 5 | 25 | 30 |
| Tablet, landscape 1280 × 720 | 5 | 25 | 30 |
| **Total** | **10** | **50** | **60** |

The matrix intentionally gives India more coverage while preserving a dedicated Russian-language set. Indian-market coverage spans Indian English (`en-IN`), Hindi (`hi-IN`), and Indian Urdu (`ur-IN`). Pakistani Urdu (`ur-PK`) is not counted as an Indian-market locale.

The five primary Russian categories and five representative Indian categories are selected from the live locale-specific category picker. Ten themes are rotated across the captures. Additional Indian captures vary locale, category, and theme to bring each device library to 30.

## Capture and quality controls

- A dedicated GitHub Actions workflow builds the current web application and renders its real UI with pinned Playwright/Chromium tooling.
- No fabricated screens, fake device frames, synthetic app controls, third-party app UI, or operating-system chrome are added.
- Each capture must show the requested locale, a non-empty real joke, the selected category, and the selected production theme.
- Every screenshot is checked for horizontal overflow, browser runtime errors, and file-size limits.
- Phone output is portrait PNG, maximum 3 MB each. Tablet output is landscape PNG, maximum 5 MB each.
- The artifact includes a manifest with locale, market, device dimensions, category, theme index, byte size, and SHA-256 for each image.
- This is a cloud-only workflow; no local build or local-machine capture is required.

## RuStore upload limit and curation

The 60 images are a **reusable source library**, not a proposal to upload all 60 at once. RuStore's current publishing documentation allows up to 10 screenshots per device type, requires at least 3 for each uploaded device type, and specifies one orientation per device group. The tablet group is therefore landscape and the phone group portrait.

For the first RuStore submission, curate a maximum of 10 per device group, balancing Russian and Indian-market representation. Keep all 60 in the retained GitHub Actions artifact for future listing experiments and updates.

Before upload, inspect the generated artifact visually, verify the manifest hashes, and select the strongest 10 Phone and 10 Tablet images. The screenshots must remain representative of the shipped v1.2 interface and content.

## Workflow

Run `.github/workflows/rustore-screenshot-library.yml` from the `main` branch after merge. The resulting artifact is named `jestbox-rustore-60-screenshot-library`.

Official RuStore requirements:
- https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication
- https://www.rustore.ru/developer/en/blog/app-listing-in-rustore-what-to-check-before-moderation
