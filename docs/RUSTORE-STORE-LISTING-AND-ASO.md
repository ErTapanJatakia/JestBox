> **Screenshot plan update (3 December 2026):** The earlier five-image concept below is superseded by the expanded 60-image Russian/Indian Phone and Tablet library. See [RUSTORE-SCREENSHOT-LIBRARY-PLAN.md](RUSTORE-SCREENSHOT-LIBRARY-PLAN.md). RuStore currently accepts up to 10 screenshots per device group; the 60-image set is a retained source library from which the strongest 10 per device group will be selected.

# RuStore listing and install-conversion plan — JestBox

**Status:** Draft for the next RuStore Console listing review; not submitted  
**Audience:** Primarily Russian-speaking Android users  
**Product baseline:** Published package `com.jestbox.app`; current app name `JestBox`

This document focuses on helping a store visitor understand the app quickly and decide whether to install it. It is based on the current repository features and RuStore's published listing guidance. Confirm the current Console values and actual listing analytics before making any production listing changes.

## 1. Listing metadata draft

### App name

**JestBox**

Keep the existing app name consistent with the Android launcher name. RuStore requires the name to reflect the product, be unique, and fit within 30 characters. Do not rename the installed app solely for keyword stuffing.

### Short description

**Анекдоты и шутки на 8 языках — даже без интернета**

Character count: 49 / 80 maximum.

### Full description (Russian)

JestBox — приложение с шутками на каждый день. Открывайте подборку, выбирайте язык и регион, находите любимую категорию и делитесь тем, что рассмешило. Библиотека шуток встроена в приложение, поэтому читать её можно без подключения к интернету и без регистрации.

**Что внутри:**
- 800 шуток: по 100 для каждого из 8 языков и региональных вариантов.
- 5 категорий: повседневная жизнь, работа и учёба, технологии и интернет, еда и игра слов.
- 8 языковых вариантов: русский, американский английский, английский (Индия), испанский (Испания), испанский (Перу), хинди, урду (Индия) и урду (Пакистан).
- Ежедневная и случайная подборка — выбирайте настроение сами.
- Копирование текста и отправка через стандартное меню «Поделиться» Android.
- 10 цветовых тем, чтобы настроить внешний вид приложения.
- Настройки чтения и доступности: размер текста, контрастность, уменьшение движения, подчёркивание ссылок, увеличенные области нажатия и межстрочный интервал.

Выберите язык и регион через поиск, откройте категорию и начните читать. JestBox создан для коротких перерывов, дороги, компании друзей и тех моментов, когда хочется немного юмора.

Основная библиотека доступна офлайн. Для отдельных дополнительных функций, например встроенного запроса отзыва через RuStore, может потребоваться подключение к интернету.

### Search tags — candidates to select from Console

Choose only matching tags that actually exist in RuStore Console. Suggested concepts to look for:
- Юмор
- Развлечения
- Анекдоты
- Шутки
- Офлайн

Do not add unrelated high-traffic tags. RuStore allows up to five search tags; actual tag availability and taxonomy must be checked in Console.

## 2. Screenshot plan — priority asset work

RuStore requires at least three screenshots for each device type submitted. Keep one orientation throughout the set and show the real current app interface, not artwork-only slides or fabricated OS screens.

Recommended phone set (five screenshots, portrait):
1. **Первый смешной момент** — main joke screen in Russian, with the joke readable and the “Ещё шутку” action visible.
2. **Юмор по категориям** — show the category picker and the five actual categories.
3. **Ваш язык — ваши шутки** — show the searchable language/region selector with Russian selected and other available locales visible.
4. **Настройте под себя** — show the theme selector and accessibility settings (text size, contrast, reduced motion).
5. **Поделитесь улыбкой** — show the real share dialog/action, without displaying another app's UI or personal information.

Production checklist:
- Capture from the actual Android build after the UI and content are frozen.
- Use the Russian locale for the primary store set.
- Ensure text is legible at listing-card size; keep the main value proposition in the first three images.
- Use the same orientation for all screenshots in a device group.
- Confirm image format, dimensions, and size against the current Console requirements before upload.
- Do not use mock ratings, fake review quotes, badges, unsupported feature claims, or fake device chrome.
- Consider a separate tablet set only if the tablet layout is polished and there are at least three meaningful tablet screenshots.

## 3. Optional FAQ copy

**Работает ли JestBox без интернета?**  
Да. Основная библиотека шуток встроена в приложение и доступна офлайн. Для отдельных дополнительных функций, например запроса отзыва через RuStore, может понадобиться интернет.

**Нужна ли регистрация?**  
Нет. Для чтения шуток и настройки приложения аккаунт не требуется.

**Какие языки доступны?**  
Русский, американский английский, английский (Индия), испанский (Испания), испанский (Перу), хинди, урду (Индия) и урду (Пакистан).

**Можно ли изменить оформление?**  
Да. Доступны десять цветовых тем и настройки чтения: размер текста, контрастность, уменьшение движения и другие параметры доступности.

**Как отправить шутку друзьям?**  
Используйте кнопку копирования или системное меню Android «Поделиться».

## 4. Store funnel and measurement priorities

Do not assume the app has zero downloads solely because no download count is visible in a public search. Check the RuStore Console for the actual baseline and date range before drawing conclusions.

Track these stages if the Console exposes them:
1. Search impressions and listing views.
2. Listing-view-to-install conversion.
3. Installations and first launches.
4. Retained users / repeat launches, where available.
5. Reviews, rating trend, and recurring user feedback.

Interpretation:
- **Low impressions:** improve search relevance, category/tag selection, and external discovery.
- **Impressions but few listing views:** test the app icon/name and search-result clarity.
- **Listing views but few installs:** improve the first screenshots, first 2000 characters of the description, and clarity of offline value.
- **Installs but weak repeat use:** inspect joke quality, regional relevance, content variety, first-session usability, and crash/device feedback before adding more SDKs.

Do not buy traffic or add paid analytics infrastructure at this stage. Start with RuStore Console's available statistics, organic distribution, and a small number of measurable listing improvements.

## 5. Organic discovery plan

- Add a clear RuStore app-page link to the developer's existing public profiles and project page once the canonical listing URL is confirmed.
- Prepare short Russian-language posts showing actual app screens and one representative joke; link directly to the RuStore listing.
- Invite genuine early users to try the app and report bugs or confusing screens. Do not incentivize ratings or ask only satisfied users to rate.
- Reply to store reviews constructively and use recurring feedback to prioritize fixes.
- Refresh screenshots and the “What's new” text when meaningful product improvements ship; avoid cosmetic releases solely to manipulate ranking.

## 6. Console verification checklist

- [ ] Confirm current app name, category, age rating, package identity, and published listing URL.
- [ ] Confirm actual impressions, listing views, installs, and available retention metrics.
- [ ] Confirm the current description and search tags; compare them with this draft.
- [ ] Confirm the Russian text with a native Russian reviewer before submission.
- [ ] Capture at least three genuine phone screenshots; five are recommended above.
- [ ] Verify icon consistency with the installed launcher icon.
- [ ] Confirm developer contact route is current and accessible to Russian users.
- [ ] Review the listing after publication on both RuStore app and web surfaces.

## 7. Official RuStore guidance consulted

- App listing fields and publication requirements: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication
- Listing quality, text, screenshots and FAQ: https://www.rustore.ru/developer/en/blog/app-listing-in-rustore-what-to-check-before-moderation
- Search relevance, tags and install conversion: https://www.rustore.ru/developer/en/blog/search-and-ranking-of-apps-in-rustore-what-a-developer-should-know
- Preparing an app for Russian users: https://www.rustore.ru/developer/en/blog/how-to-prepare-an-app-for-launch-in-russia
- App page as seen by users: https://www.rustore.ru/help/en/users/start/app-page

**Important:** This is a draft and operational plan. It does not change the live RuStore listing, upload screenshots, submit a build, or authorize publication.
