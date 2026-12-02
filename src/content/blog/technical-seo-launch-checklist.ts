import type { Post } from "../types";

export const post: Post = {
  slug: "technical-seo-launch-checklist",
  category: "performance-seo",
  date: "2026-11-27",
  services: ["technical-seo", "speed-optimization"],
  en: {
    title: "Technical SEO checklist before you launch or relaunch a website",
    description:
      "Pre-launch technical SEO checklist: indexing, canonicals, redirects, sitemaps, hreflang, structured data, speed, analytics and post-launch monitoring.",
    excerpt:
      "Launches lose rankings for boring reasons: a leftover noindex, missing redirects, broken canonicals. Here is the technical SEO checklist we run before and after every launch.",
    body: `Most traffic drops after a launch or redesign are not caused by Google "re-evaluating" the site. They are caused by technical mistakes that are easy to prevent: a staging \`noindex\` that ships to production, old URLs that return 404 instead of redirecting, canonicals pointing at the staging domain. This is the checklist we run on every launch and relaunch, in the order we run it.

## 1. Indexing: make sure Google is allowed in

Start with the controls that can block the whole site.

- **robots.txt** on production allows crawling of everything you want indexed and references your sitemap. Staging rules (\`Disallow: /\`) must not be copied over.
- **No leftover noindex.** Check the \`<meta name="robots">\` tag and the \`X-Robots-Tag\` HTTP header on key templates. WordPress has a "Discourage search engines" setting that is easy to forget.
- **Don't combine the two.** If a URL is blocked in robots.txt, Google cannot crawl it and never sees its \`noindex\`. To remove pages from the index, allow crawling and use \`noindex\`.
- **Staging is protected** with HTTP authentication, not just robots.txt, so it never gets indexed in the first place.
- **Important content is in the HTML.** If key text or links appear only after client-side JavaScript runs, rendering can be delayed. Server-side rendering or static generation removes that risk.

A quick check from the terminal:

~~~bash
curl -sI https://example.com/ | grep -i "x-robots-tag"
curl -s https://example.com/ | grep -i 'name="robots"'
curl -s https://example.com/robots.txt
~~~

## 2. URLs, canonicals and redirects

This is where relaunches lose the most. Every old URL that had traffic or backlinks needs a destination.

1. **Export the old URL list** before anything changes: from the old sitemap, a crawler, Search Console's Performance and Pages reports, and your analytics landing pages.
2. **Map each old URL to the most relevant new one.** Not everything to the homepage: Google tends to treat mass redirects to the homepage as soft 404s.
3. **Use permanent (301 or 308) redirects** for moved content, implemented on the server or at the edge, not with JavaScript or meta refresh.
4. **Avoid chains.** Old URL to final URL in one hop. Update internal links to point at the final URLs directly.
5. **Pick one canonical host and protocol**: HTTPS, with or without \`www\`, with or without a trailing slash. Everything else redirects to it.
6. **Self-referencing canonicals** on every indexable page, as absolute URLs on the production domain.

Remember that a canonical is a hint, not a directive. If your canonical, internal links, sitemap and redirects disagree, Google picks its own.

In Next.js, redirects live in \`next.config\` and are easy to review in a pull request:

~~~ts
// next.config.ts
export default {
  async redirects() {
    return [
      { source: "/old-services/:slug", destination: "/services/:slug", permanent: true },
    ];
  },
};
~~~

If you are moving from Wix, Squarespace or an old CMS, the redirect map is the core of the job. When we moved Venus Med Clinic from Wix to WordPress, preserving its SEO content was part of the scope. Our [CMS migration](/services/cms-migration) service is built around this.

### XML sitemaps

- Include only canonical, indexable URLs that return 200. No redirects, no \`noindex\` pages, no parameters.
- Keep each sitemap under 50,000 URLs and 50 MB uncompressed; use a sitemap index for more.
- Set \`lastmod\` only to real content changes. Google ignores \`priority\` and \`changefreq\`.
- Generate the sitemap automatically from your content, so it cannot drift out of date.
- Submit it in Google Search Console and Bing Webmaster Tools, and reference it in robots.txt.

## 3. Multilingual sites: hreflang

If you publish in more than one language, hreflang tells search engines which version to show to whom. The rules are strict:

- **Every version lists all versions, including itself**, and the links must be reciprocal. A missing return link invalidates the pair.
- **Codes are ISO 639-1 languages**, optionally with an ISO 3166-1 region: \`en\`, \`de-CH\`, \`uk\`. Note that Ukrainian is \`uk\`; \`ua\` is the country code for Ukraine, not a language code. Your URL folder can be \`/ua/\`, but the hreflang value must be \`uk\` (or \`uk-UA\`).
- **Add \`x-default\`** for the fallback page, usually the language selector or the main language.
- **hreflang URLs must be canonical**, and each language version should canonicalize to itself, not to the main language.

Don't auto-redirect users by IP or browser language without a way back: Googlebot mostly crawls from the US and may never see your other versions. More on this in our [multilingual websites](/services/multilingual-websites) service.

## 4. Structured data and metadata

- **Unique \`<title>\` and meta description** on every indexable page. Titles that are templated from the page H1 are fine; empty or duplicated ones are not.
- **One H1 per page** that says what the page is about.
- **JSON-LD structured data** for what applies: \`Organization\` and \`WebSite\` on the homepage, \`BreadcrumbList\`, \`Article\` on posts, \`Product\` on product pages, \`LocalBusiness\` for local businesses. Mark up only content that is visible on the page.
- **Validate** with the Rich Results Test and the Schema Markup Validator. Note that FAQ rich results are now limited to well-known authoritative government and health sites, so FAQ markup alone will not get you a rich result.
- **Open Graph and Twitter tags** so shared links render properly. Not a ranking factor, but launches get shared.
- **Image \`alt\` text** that describes the image.

## 5. Performance and mobile

Page experience is part of how Google evaluates pages, and a slow launch is also a conversion problem. Before launch, check on production hardware, not localhost:

- Core Web Vitals targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Lab tools give you LCP and CLS; INP needs real users, so add RUM from day one.
- Lighthouse on mobile for every main template, not just the homepage.
- Images in modern formats, with dimensions set; the hero image not lazy-loaded.
- Caching and compression on the server or CDN.
- No horizontal scroll or tiny tap targets on mobile. Google indexes the mobile version of your site.

Our Core Web Vitals guide on this blog goes deeper on fixing each metric.

## 6. Analytics and tracking

A launch without analytics is a launch you can't evaluate.

- Analytics installed on production, with the staging property removed and consent handled according to your markets.
- Key conversions tracked: form submissions, calls, sign-ups, purchases. Test each one end to end.
- Search Console verified for the production domain (a Domain property covers all protocols and subdomains). If the domain changes, use the Change of Address tool.
- An annotation in your analytics for the launch date, so you can compare before and after.

## 7. After launch: the first weeks

Launch day is the start of monitoring, not the end of the project.

- **Day 1:** crawl the live site with a crawler. Check status codes, redirects, canonicals, noindex and titles. Test a sample of old URLs from your redirect map.
- **Day 1:** submit sitemaps, and request indexing for the most important pages in Search Console's URL Inspection.
- **Week 1–2:** watch Search Console's Pages report for spikes in "Not found (404)", "Crawled – currently not indexed" and "Duplicate without user-selected canonical".
- **Week 2–6:** compare clicks and impressions per page against the pre-launch period. Some fluctuation is normal after a big change; a sharp drop on specific pages usually points to a missing redirect or a lost piece of content.
- **Ongoing:** keep the redirects in place long term. Don't delete them after a month.

## Key takeaways

- Export every old URL before the relaunch and redirect each one to its closest new equivalent.
- Remove staging \`noindex\` and robots.txt blocks on launch day, and protect staging with a password instead.
- Keep canonicals, internal links, sitemaps and hreflang consistent with each other.
- Use \`uk\` for Ukrainian in hreflang, whatever your URL folder is called.
- Measure Core Web Vitals and conversions from day one, then monitor Search Console for at least six weeks.

Planning a launch or a migration and want it done without losing traffic? Our [technical SEO](/services/technical-seo) service covers the full checklist above, from the redirect map to post-launch monitoring. [Get in touch](/contact) and tell us what you're launching.`,
  },
  uk: {
    title: "Технічне SEO: чекліст перед запуском або перезапуском сайту",
    description:
      "Чекліст технічного SEO перед запуском: індексація, canonical, редиректи, sitemap, hreflang, структуровані дані, швидкодія, аналітика й моніторинг.",
    excerpt:
      "Після запуску сайти втрачають позиції з банальних причин: забутий noindex, відсутні редиректи, зламані canonical. Ось чекліст технічного SEO, який ми проходимо до й після кожного запуску.",
    body: `Більшість просідань трафіку після запуску чи редизайну спричиняє не те, що Google «переоцінює» сайт. Їх спричиняють технічні помилки, яким легко запобігти: \`noindex\` зі staging, який потрапив у продакшн, старі URL, що віддають 404 замість редиректу, canonical, що вказують на тестовий домен. Ось чекліст, який ми проходимо на кожному запуску й перезапуску, — у тому самому порядку.

## 1. Індексація: переконайтеся, що Google пускають

Почніть із налаштувань, які можуть закрити весь сайт.

- **robots.txt** на продакшні дозволяє сканувати все, що має індексуватися, і містить посилання на sitemap. Правила зі staging (\`Disallow: /\`) не мають сюди потрапити.
- **Жодного забутого noindex.** Перевірте тег \`<meta name="robots">\` і HTTP-заголовок \`X-Robots-Tag\` на ключових шаблонах. У WordPress є налаштування «Попросити пошукові системи не індексувати сайт», про яке легко забути.
- **Не поєднуйте одне з іншим.** Якщо URL заблоковано в robots.txt, Google не може його просканувати й ніколи не побачить \`noindex\`. Щоб прибрати сторінки з індексу, дозвольте сканування й використайте \`noindex\`.
- **Staging закритий** HTTP-автентифікацією, а не лише robots.txt, щоб він узагалі не потрапив в індекс.
- **Важливий контент є в HTML.** Якщо ключовий текст або посилання з'являються лише після виконання JavaScript на клієнті, рендеринг може відкладатися. Серверний рендеринг або статична генерація знімають цей ризик.

Швидка перевірка з термінала:

~~~bash
curl -sI https://example.com/ | grep -i "x-robots-tag"
curl -s https://example.com/ | grep -i 'name="robots"'
curl -s https://example.com/robots.txt
~~~

## 2. URL, canonical і редиректи

Саме тут під час перезапуску втрачається найбільше. Кожен старий URL, який мав трафік або зворотні посилання, повинен кудись вести.

1. **Вивантажте список старих URL** до будь-яких змін: зі старого sitemap, через краулер, зі звітів «Ефективність» і «Сторінки» в Search Console та зі сторінок входу в аналітиці.
2. **Зіставте кожен старий URL із найбільш відповідним новим.** Не все на головну: масові редиректи на головну Google зазвичай вважає soft 404.
3. **Використовуйте постійні редиректи (301 або 308)** для перенесеного контенту, налаштовані на сервері чи на рівні CDN, а не через JavaScript чи meta refresh.
4. **Уникайте ланцюжків.** Зі старого URL на кінцевий — за один крок. Внутрішні посилання оновіть так, щоб вони вели одразу на кінцеві URL.
5. **Оберіть один канонічний хост і протокол**: HTTPS, з \`www\` чи без, зі слешем у кінці чи без. Усе інше перенаправляється туди.
6. **Canonical на себе** на кожній сторінці, що індексується, — абсолютним URL на продакшн-домені.

Пам'ятайте: canonical — це підказка, а не директива. Якщо canonical, внутрішні посилання, sitemap і редиректи суперечать одне одному, Google обере власний варіант.

У Next.js редиректи описуються в \`next.config\`, і їх зручно переглядати в pull request:

~~~ts
// next.config.ts
export default {
  async redirects() {
    return [
      { source: "/old-services/:slug", destination: "/services/:slug", permanent: true },
    ];
  },
};
~~~

Якщо ви переїжджаєте з Wix, Squarespace чи старої CMS, карта редиректів — серцевина всієї роботи. Коли ми переносили Venus Med Clinic з Wix на WordPress, збереження SEO-контенту було частиною обсягу робіт. На цьому побудована наша послуга [міграції CMS](/services/cms-migration).

### XML sitemap

- Додавайте лише канонічні URL, що індексуються й віддають 200. Без редиректів, без сторінок із \`noindex\`, без параметрів.
- Кожен sitemap — до 50 000 URL і до 50 МБ без стиснення; якщо більше, використовуйте sitemap index.
- Оновлюйте \`lastmod\` лише за реальних змін контенту. \`priority\` і \`changefreq\` Google ігнорує.
- Генеруйте sitemap автоматично з контенту, щоб він не застарівав.
- Надішліть його в Google Search Console і Bing Webmaster Tools та вкажіть у robots.txt.

## 3. Багатомовні сайти: hreflang

Якщо ви публікуєте контент кількома мовами, hreflang підказує пошуковим системам, яку версію кому показувати. Правила суворі:

- **Кожна версія перелічує всі версії, включно із собою**, і посилання мають бути взаємними. Без зворотного посилання пара не працює.
- **Коди — це мови за ISO 639-1**, за потреби з регіоном за ISO 3166-1: \`en\`, \`de-CH\`, \`uk\`. Зверніть увагу: українська — це \`uk\`, а \`ua\` — код країни Україна, а не мови. Папка в URL може називатися \`/ua/\`, але значення hreflang має бути \`uk\` (або \`uk-UA\`).
- **Додайте \`x-default\`** для резервної сторінки — зазвичай це вибір мови або основна мова.
- **URL у hreflang мають бути канонічними**, а кожна мовна версія має вказувати canonical на себе, а не на основну мову.

Не перенаправляйте користувачів автоматично за IP чи мовою браузера без можливості повернутися: Googlebot здебільшого сканує зі США й може так і не побачити інші версії. Детальніше — на сторінці послуги [багатомовні сайти](/services/multilingual-websites).

## 4. Структуровані дані й метадані

- **Унікальні \`<title>\` і meta description** на кожній сторінці, що індексується. Заголовки за шаблоном із H1 — це нормально, порожні чи дубльовані — ні.
- **Один H1 на сторінку**, який чітко каже, про що вона.
- **Структуровані дані JSON-LD** там, де вони доречні: \`Organization\` і \`WebSite\` на головній, \`BreadcrumbList\`, \`Article\` у статтях, \`Product\` на сторінках товарів, \`LocalBusiness\` для локального бізнесу. Розмічайте лише той контент, який видно на сторінці.
- **Перевіряйте** через Rich Results Test і Schema Markup Validator. Зверніть увагу, що розширені результати для FAQ тепер показуються лише для відомих авторитетних державних і медичних сайтів, тож сама розмітка FAQ розширеного результату не дасть.
- **Теги Open Graph і Twitter**, щоб посилання гарно виглядали під час поширення. На ранжування це не впливає, але запуском ділитимуться.
- **Атрибут \`alt\`** для зображень, який описує, що на них.

## 5. Швидкодія й мобільна версія

Page experience — частина того, як Google оцінює сторінки, а повільний сайт на старті — ще й проблема з конверсією. Перед запуском перевіряйте на продакшн-інфраструктурі, а не на localhost:

- Цілі Core Web Vitals: LCP ≤ 2,5 с, INP ≤ 200 мс, CLS ≤ 0,1. Лабораторні інструменти показують LCP і CLS, а INP потребує реальних користувачів, тож додайте RUM з першого дня.
- Lighthouse у мобільному режимі для кожного основного шаблону, а не лише для головної.
- Зображення в сучасних форматах і з заданими розмірами; головне зображення першого екрана — без лінивого завантаження.
- Кешування й стиснення на сервері або CDN.
- Жодного горизонтального скролу чи надто дрібних елементів для натискання на мобільних. Google індексує мобільну версію сайту.

Детальніше про кожну метрику — у нашому посібнику з Core Web Vitals у цьому блозі.

## 6. Аналітика й відстеження

Запуск без аналітики — це запуск, результат якого неможливо оцінити.

- Аналітика встановлена на продакшні, тестовий ресурс прибрано, згоду на cookies налаштовано відповідно до ваших ринків.
- Ключові конверсії відстежуються: заявки з форм, дзвінки, реєстрації, покупки. Перевірте кожну від початку до кінця.
- Search Console підтверджено для продакшн-домену (ресурс типу «Домен» охоплює всі протоколи й субдомени). Якщо змінюється домен, скористайтеся інструментом зміни адреси.
- В аналітиці є позначка з датою запуску, щоб порівнювати «до» і «після».

## 7. Після запуску: перші тижні

День запуску — це початок моніторингу, а не кінець проєкту.

- **День 1:** проскануйте живий сайт краулером. Перевірте коди відповіді, редиректи, canonical, noindex і заголовки. Протестуйте вибірку старих URL із карти редиректів.
- **День 1:** надішліть sitemap і запросіть індексацію найважливіших сторінок через перевірку URL у Search Console.
- **Тижні 1–2:** стежте у звіті «Сторінки» в Search Console за сплесками «Не знайдено (404)», «Проскановано, але наразі не проіндексовано» та «Дублікат, канонічну сторінку не вибрано користувачем».
- **Тижні 2–6:** порівнюйте кліки й покази по сторінках із періодом до запуску. Певні коливання після великої зміни — це нормально, а різке падіння на конкретних сторінках зазвичай означає пропущений редирект або втрачений фрагмент контенту.
- **Надалі:** залишайте редиректи надовго. Не видаляйте їх через місяць.

## Головне

- Вивантажте всі старі URL до перезапуску й перенаправте кожен на найближчий новий відповідник.
- У день запуску приберіть \`noindex\` і блокування в robots.txt зі staging, а сам staging закрийте паролем.
- Тримайте canonical, внутрішні посилання, sitemap і hreflang узгодженими між собою.
- Для української в hreflang використовуйте \`uk\`, хоч би як називалася папка в URL.
- Вимірюйте Core Web Vitals і конверсії з першого дня, а потім щонайменше шість тижнів стежте за Search Console.

Плануєте запуск чи міграцію й хочете пройти їх без втрати трафіку? Наша послуга [технічного SEO](/services/technical-seo) охоплює весь чекліст вище — від карти редиректів до моніторингу після запуску. [Напишіть нам](/contact) і розкажіть, що ви запускаєте.`,
  },
};
