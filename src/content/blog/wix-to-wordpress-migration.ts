import type { Post } from "../types";

export const post: Post = {
  slug: "wix-to-wordpress-migration",
  category: "cms-ecommerce",
  date: "2026-11-27",
  services: ["cms-migration", "wordpress-development"],
  en: {
    title: "How to migrate from Wix to WordPress without losing SEO",
    description:
      "A step-by-step Wix to WordPress migration plan: URL mapping, 301 redirects, content export, design rebuild, testing and launch without losing rankings.",
    excerpt:
      "Rankings survive a Wix to WordPress move when every old URL has a new home. Here is the plan we follow: URL inventory, 301 map, content export, rebuild, testing, launch day and the weeks after.",
    body: `You can move a site from Wix to WordPress and keep its search traffic, as long as you treat the migration as an SEO project first and a design project second. The short version: list every URL Wix serves today, give each one a matching page on WordPress or a 301 redirect to the closest equivalent, carry over titles, descriptions, headings and alt text, and verify all of it before and after you switch DNS.

Rankings are attached to URLs and to the content on them. Lose the URL without a redirect, or strip the content that earned the ranking, and Google has to rediscover the page from scratch. Below is the process we use, in the order we use it.

## Why Wix to WordPress migrations lose rankings

Most traffic drops after a platform switch come from a short list of avoidable mistakes:

- **Changed URLs with no redirects.** Wix uses its own URL patterns, such as \`/post/...\` for blog posts and \`/product-page/...\` for store items. WordPress uses different defaults. If nobody maps old to new, every inbound link and indexed page becomes a 404.
- **Lost on-page SEO.** Wix does not give you a clean export of page titles, meta descriptions and image alt text. They get dropped while content is copied by hand.
- **Thinner pages.** A redesign that "simplifies" pages often removes exactly the text that ranked.
- **Blocked indexing.** WordPress has a "Discourage search engines from indexing this site" setting that is often left on after staging.
- **Slower pages.** A heavy theme plus a dozen plugins can make the new site slower than the old one, which hurts Core Web Vitals.

Every step below exists to prevent one of these.

## Step 1: Inventory every URL and its SEO data

Before touching WordPress, build a complete list of what exists today. Combine three sources:

1. The Wix sitemap at \`/sitemap.xml\` (it links to sub-sitemaps for pages, posts, products and so on).
2. A crawl of the live site with a crawler such as Screaming Frog, which also captures titles, meta descriptions, H1s, canonical tags and image alt text.
3. Google Search Console: the Pages report and the Performance report (export the top pages by clicks and impressions for the last 12 months).

Put it all in one spreadsheet. For each URL record the title, meta description, H1, word count and whether it gets clicks or has backlinks. This sheet becomes your migration plan, your QA checklist and your proof that nothing was lost.

## Step 2: Design the new URL structure and the 301 map

Where you can, keep URLs identical. A page at \`/services\` on Wix should stay \`/services\` on WordPress. Set WordPress permalinks to "Post name" and create pages with the same slugs.

Where URLs must change (blog posts are the usual case), add a column to your sheet with the new URL and redirect old to new with a **301** (permanent) redirect. Rules we follow:

- Redirect each old URL to its closest equivalent, not to the home page. Mass redirects to the home page are treated like 404s.
- Avoid chains: old URL to final URL in one hop.
- Keep the redirects in place long term. Google's site move guidance says to keep them for at least a year; we simply never remove them.

On Apache, redirects can live in \`.htaccess\`:

~~~apache
Redirect 301 /post/how-to-choose-a-dentist /blog/how-to-choose-a-dentist/
Redirect 301 /product-page/whitening-kit /shop/whitening-kit/
RedirectMatch 301 ^/post/(.*)$ /blog/$1/
~~~

On Nginx, the same idea:

~~~nginx
location = /post/how-to-choose-a-dentist { return 301 /blog/how-to-choose-a-dentist/; }
location ~ ^/post/(.*)$ { return 301 /blog/$1/; }
~~~

If you have no server access, a redirect plugin works too, but server-level rules are faster and do not depend on WordPress loading.

## Step 3: Export content and media

Wix has no one-click export of a whole site, so plan for a mix of methods:

- **Blog posts:** Wix publishes an RSS feed that the WordPress RSS importer can read. Check the post count afterwards; feeds do not always contain every post, so missing ones are copied manually.
- **Pages:** copy text section by section into the new templates, keeping headings in the same hierarchy (one H1, then H2s and H3s).
- **Images:** download originals rather than the resized versions Wix serves, upload them to the WordPress media library, convert to WebP or AVIF, and re-enter the alt text from your inventory.
- **Products:** Wix Stores can export products to CSV, which can be adapted for WooCommerce import. Check variants, prices and images by hand.
- **Forms, bookings, members:** these are Wix apps, not content. They need a WordPress replacement (a form plugin, a booking plugin or an integration with the tool you already use).

Then restore every title and meta description from your sheet with an SEO plugin. This is tedious, and it is where rankings are usually lost.

## Step 4: Rebuild the design on WordPress

A migration is a good moment to fix the design, but keep the ranking content intact. Move sections around, improve layout and calls to action, but keep the text, headings and internal links that pages ranked for.

For the build itself:

- Use a lightweight theme or a custom one, and keep plugins to what you actually need.
- Build reusable blocks or global elements (header, footer, contact block, CTAs) so editors change them once, not on every page.
- Add structured data that Wix provided or that you were missing: Organization, LocalBusiness, BreadcrumbList, Article.
- Aim for the Core Web Vitals "good" thresholds: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

This is the approach we took on our own Wix-to-WordPress projects. For Venus Med Clinic it was an exact migration with the SEO content preserved and a design update; for Brillant Dental we moved the site from Wix to WordPress and added new pages, sections and global reusable elements. Both are medical practices that depend on being found in local search, which is why we work this way for [healthcare websites](/industries/healthcare).

## Step 5: Test on staging before launch

Build on a staging domain that is password-protected or set to noindex, then run a full check before DNS moves:

### Content and SEO checks

- Every URL in the inventory either returns 200 on the new site or has a 301 to a page that returns 200.
- Titles, meta descriptions, H1s and alt text match the sheet (crawl staging and compare).
- Canonical tags point to the production domain, not to staging.
- The XML sitemap lists only canonical, indexable URLs.

### Technical checks

- Forms deliver email, and confirmation messages work.
- Analytics and conversion tracking fire.
- Mobile layout works on real phones, not only in a desktop browser at narrow width.
- Lighthouse and PageSpeed results are at least as good as the Wix site.

## Launch day and the first weeks

### On launch day

1. Lower the DNS TTL a day or two before so the switch propagates quickly.
2. Point the domain to the new hosting and confirm the SSL certificate is active, with HTTP redirecting to HTTPS and one version of www.
3. Turn off "Discourage search engines" in WordPress and check \`robots.txt\`.
4. Deploy the redirect rules and test a sample of old URLs, including the top pages from Search Console.
5. Submit the new sitemap in Search Console and request indexing for key pages.

### After launch

Some movement in rankings during the first weeks is normal while Google recrawls. What you watch for is anything that does not settle:

- **Search Console Pages report:** new 404s or "Page with redirect" spikes on URLs you did not expect.
- **Performance report:** compare clicks per page with the same period before launch, using your inventory.
- **Crawl the old URL list again** a week after launch to confirm every redirect still resolves in one hop.
- **Backlinks:** for your most valuable external links, ask the linking site to update the URL where possible.

## Checklist

- Full URL inventory with titles, descriptions, H1s and traffic data
- 301 map: every old URL to its closest new URL, one hop, permanent
- Titles, descriptions and alt text restored, content not thinned out
- Forms, bookings and tracking replaced and tested
- Staging crawled and compared before launch
- Indexing enabled, sitemap submitted, redirects verified after launch
- Search Console monitored for several weeks

Planning a move off Wix and want it done without losing the traffic you have? Our [CMS migration service](/services/cms-migration) covers the whole process, from URL inventory to post-launch monitoring. [Tell us about your site](/contact) and we will reply with a plan.`,
  },
  uk: {
    title: "Як перенести сайт з Wix на WordPress і не втратити SEO",
    description:
      "Покроковий план переїзду з Wix на WordPress: карта URL, 301-редиректи, експорт контенту, новий дизайн, тестування й запуск без втрати позицій.",
    excerpt:
      "Позиції в пошуку зберігаються, коли кожна стара URL-адреса має нову. Ось план, за яким працюємо ми: інвентаризація URL, карта 301, експорт, перебудова, тести, день запуску й перші тижні.",
    body: `Перенести сайт з Wix на WordPress і зберегти пошуковий трафік можна, якщо сприймати міграцію насамперед як SEO-проєкт, а вже потім як дизайнерський. Коротко: складіть список усіх URL, які зараз віддає Wix, для кожного створіть відповідну сторінку на WordPress або 301-редирект на найближчий аналог, перенесіть title, description, заголовки й alt-тексти та перевірте все це до і після перемикання DNS.

Позиції в пошуку прив'язані до URL і до контенту на них. Якщо адреса зникла без редиректу або зі сторінки прибрали текст, завдяки якому вона ранжувалася, Google доведеться відкривати її заново. Нижче описано процес, яким користуємося ми, у тому самому порядку.

## Чому під час переїзду з Wix на WordPress падають позиції

Більшість просідань трафіку після зміни платформи спричиняє короткий список помилок, яких можна уникнути:

- **Нові URL без редиректів.** Wix має власні шаблони адрес, наприклад \`/post/...\` для статей блогу і \`/product-page/...\` для товарів. У WordPress інші. Якщо ніхто не зіставить старі адреси з новими, кожне зовнішнє посилання та кожна проіндексована сторінка стануть 404.
- **Втрачена on-page оптимізація.** Wix не дає зручно вивантажити title, meta description і alt-тексти зображень. Під час ручного копіювання вони губляться.
- **Порожніші сторінки.** Редизайн, який «спрощує» сторінки, часто прибирає саме той текст, що приносив позиції.
- **Заблокована індексація.** У WordPress є налаштування «Не дозволяти пошуковим системам індексувати сайт», яке часто забувають вимкнути після staging.
- **Повільніші сторінки.** Важка тема й десяток плагінів можуть зробити новий сайт повільнішим за старий, а це б'є по Core Web Vitals.

Кожен крок нижче існує, щоб запобігти одній із цих помилок.

## Крок 1. Інвентаризація всіх URL та їхніх SEO-даних

Перш ніж братися за WordPress, складіть повний перелік того, що є зараз. Поєднайте три джерела:

1. Sitemap Wix за адресою \`/sitemap.xml\` (він посилається на окремі sitemap для сторінок, статей, товарів тощо).
2. Обхід живого сайту краулером, наприклад Screaming Frog, який заодно збере title, meta description, H1, canonical і alt-тексти.
3. Google Search Console: звіт «Сторінки» і звіт «Ефективність» (вивантажте сторінки з найбільшою кількістю кліків і показів за останні 12 місяців).

Зведіть усе в одну таблицю. Для кожної адреси зафіксуйте title, meta description, H1, обсяг тексту, а також чи має сторінка кліки або зовнішні посилання. Ця таблиця стане планом міграції, чеклістом для тестування й доказом того, що нічого не загубилося.

## Крок 2. Нова структура URL і карта 301-редиректів

Де можливо, залишайте адреси без змін. Сторінка \`/services\` на Wix має залишитися \`/services\` на WordPress. Увімкніть у WordPress постійні посилання за назвою запису й створіть сторінки з тими самими slug.

Там, де URL обов'язково зміниться (найчастіше це блог), додайте в таблицю колонку з новою адресою і налаштуйте **301** (постійний) редирект зі старої на нову. Наші правила:

- Редирект веде на найближчий за змістом аналог, а не на головну. Масові редиректи на головну Google сприймає як 404.
- Жодних ланцюжків: зі старої адреси на кінцеву за один крок.
- Редиректи залишаються надовго. У рекомендаціях Google щодо переїзду сайту сказано тримати їх щонайменше рік; ми їх просто ніколи не видаляємо.

На Apache редиректи можна прописати в \`.htaccess\`:

~~~apache
Redirect 301 /post/how-to-choose-a-dentist /blog/how-to-choose-a-dentist/
Redirect 301 /product-page/whitening-kit /shop/whitening-kit/
RedirectMatch 301 ^/post/(.*)$ /blog/$1/
~~~

На Nginx те саме виглядає так:

~~~nginx
location = /post/how-to-choose-a-dentist { return 301 /blog/how-to-choose-a-dentist/; }
location ~ ^/post/(.*)$ { return 301 /blog/$1/; }
~~~

Якщо доступу до сервера немає, підійде плагін для редиректів, але правила на рівні сервера швидші й не залежать від завантаження WordPress.

## Крок 3. Експорт контенту й медіа

У Wix немає експорту всього сайту одним кліком, тож доведеться поєднати кілька способів:

- **Статті блогу:** Wix публікує RSS-стрічку, яку може прочитати RSS-імпортер WordPress. Після імпорту звірте кількість статей: стрічка не завжди містить усі записи, тож відсутні доведеться перенести вручну.
- **Сторінки:** переносьте текст поблоково в нові шаблони, зберігаючи ієрархію заголовків (один H1, далі H2 і H3).
- **Зображення:** завантажуйте оригінали, а не зменшені версії, які віддає Wix, додайте їх у медіабібліотеку WordPress, конвертуйте у WebP або AVIF і поверніть alt-тексти з таблиці.
- **Товари:** Wix Stores вміє експортувати товари в CSV, який можна адаптувати для імпорту у WooCommerce. Варіанти, ціни й фото перевірте вручну.
- **Форми, онлайн-запис, кабінети:** це застосунки Wix, а не контент. Для них потрібна заміна на WordPress: плагін форм, плагін бронювання або інтеграція з сервісом, яким ви вже користуєтеся.

Після цього відновіть усі title і meta description з таблиці за допомогою SEO-плагіна. Робота клопітка, і саме на ній найчастіше втрачають позиції.

## Крок 4. Новий дизайн на WordPress

Міграція — добра нагода оновити дизайн, але контент, що приносить позиції, має залишитися. Переставляйте секції, покращуйте верстку й заклики до дії, але зберігайте тексти, заголовки й внутрішні посилання, за якими сторінки ранжувалися.

Щодо самої розробки:

- Беріть легку або власну тему й залишайте лише ті плагіни, які справді потрібні.
- Зробіть багаторазові блоки чи глобальні елементи (шапка, футер, блок контактів, CTA), щоб редактори змінювали їх в одному місці, а не на кожній сторінці.
- Додайте структуровані дані, які були на Wix або яких бракувало: Organization, LocalBusiness, BreadcrumbList, Article.
- Орієнтуйтеся на «добрі» пороги Core Web Vitals: LCP ≤ 2,5 с, INP ≤ 200 мс, CLS ≤ 0,1.

Саме так ми працювали над власними проєктами переїзду з Wix на WordPress. Для Venus Med Clinic це була точна міграція зі збереженням SEO-контенту та оновленням дизайну; Brillant Dental ми перенесли з Wix на WordPress, додавши нові сторінки, секції й глобальні багаторазові елементи. Обидва — медичні заклади, яким важливо, щоб їх знаходили в локальному пошуку, тому так ми підходимо до всіх [сайтів для медицини](/industries/healthcare).

## Крок 5. Тестування на staging перед запуском

Розробляйте на тестовому домені, закритому паролем або з noindex, і перед перемиканням DNS проведіть повну перевірку:

### Контент і SEO

- Кожна адреса з таблиці або віддає 200 на новому сайті, або має 301 на сторінку, що віддає 200.
- Title, meta description, H1 і alt-тексти збігаються з таблицею (зробіть обхід staging і порівняйте).
- Canonical вказують на робочий домен, а не на staging.
- XML-sitemap містить лише канонічні адреси, відкриті для індексації.

### Технічна частина

- Форми надсилають листи, повідомлення про успішне надсилання працюють.
- Аналітика й відстеження конверсій спрацьовують.
- Мобільна версія коректна на справжніх телефонах, а не лише у вузькому вікні браузера.
- Результати Lighthouse і PageSpeed щонайменше не гірші, ніж у сайту на Wix.

## Запуск і перші тижні

### У день запуску

1. За день-два зменште TTL для DNS, щоб перемикання поширилося швидко.
2. Спрямуйте домен на новий хостинг і переконайтеся, що SSL-сертифікат активний, HTTP перенаправляє на HTTPS, а версія з www або без неї лише одна.
3. Вимкніть у WordPress заборону індексації та перевірте \`robots.txt\`.
4. Розгорніть правила редиректів і перевірте вибірку старих адрес, зокрема топові сторінки з Search Console.
5. Надішліть новий sitemap у Search Console і запросіть індексацію ключових сторінок.

### Після запуску

Певні коливання позицій у перші тижні — нормальна річ, поки Google переобходить сайт. Стежити варто за тим, що не стабілізується:

- **Звіт «Сторінки» в Search Console:** нові 404 або неочікуваний сплеск «Сторінка з переадресацією».
- **Звіт «Ефективність»:** порівнюйте кліки по сторінках з аналогічним періодом до запуску, спираючись на таблицю.
- **Повторний обхід старих адрес** через тиждень після запуску, щоб переконатися, що всі редиректи спрацьовують за один крок.
- **Зовнішні посилання:** для найцінніших беклінків попросіть власників сайтів оновити адресу, якщо це можливо.

## Чекліст

- Повний перелік URL з title, description, H1 і даними про трафік
- Карта 301: кожна стара адреса веде на найближчу нову, за один крок, назавжди
- Title, description і alt-тексти відновлено, контент не урізано
- Форми, онлайн-запис і аналітику замінено та протестовано
- Staging перевірено краулером і порівняно до запуску
- Індексацію увімкнено, sitemap надіслано, редиректи перевірено після запуску
- Search Console під наглядом кілька тижнів

Плануєте переїзд з Wix і хочете зберегти трафік, який уже маєте? Наша послуга [міграції CMS](/services/cms-migration) охоплює весь процес, від інвентаризації URL до моніторингу після запуску. [Розкажіть про свій сайт](/contact), і ми надішлемо план.`,
  },
};
