import type { Post } from "../types";

export const post: Post = {
  slug: "website-cost-factors",
  category: "business",
  date: "2026-11-27",
  services: ["corporate-websites", "landing-pages", "web-applications"],
  en: {
    title: "What drives website cost and how to keep the budget in check",
    description:
      "What really sets the cost of a website: scope, content, design, integrations, languages, SEO and support, and how to keep your budget under control.",
    excerpt:
      "Page count is rarely what makes a website expensive. Here is what actually drives the budget, from templates and integrations to languages and support, and how to control each factor.",
    body: `The cost of a website is set by how much unique work it takes, not by how many pages it has. Seven factors account for almost all of it: scope, content, the design source, integrations, languages, performance and SEO requirements, and support after launch. Once you understand each one, you can read any estimate critically and decide where to spend and where to save.

We won't quote numbers here, because a number without a scope is meaningless. What we can do is show you what moves the number up or down, and which questions to settle before you ask anyone for a price.

## The short answer

Every estimate is a sum of hours, and hours follow uncertainty and uniqueness. A five-page site with a contact form and finished copy is a small, predictable job. The same five pages with a custom booking flow, three languages, a CRM integration and copy that doesn't exist yet is a different project, even though the sitemap looks identical.

So when two agencies give you very different figures for "the same website", they usually imagined different projects. The fix is not to haggle; it is to make the scope explicit.

## Scope and content

### Templates, not pages

Developers think in templates. A blog with 200 articles is one article template, one listing template and maybe a category page. A site with 12 pages where every page has a unique layout is 12 templates. The second is more work, even though it has fewer pages.

When you plan scope, list the page types:

- Home page
- Service or product page (one template, many instances)
- Case study or portfolio item
- Blog listing and article
- About, contact and legal pages
- Anything interactive: calculators, configurators, filters, account areas

Each interactive element is a small feature with its own states, validation and edge cases. A "simple" price calculator can easily take more time than the entire about page.

### Content readiness

Content is the most underestimated factor. If texts, images and product data are ready before development starts, the build is fast and predictable. If content arrives page by page during development, every late change means layout adjustments, extra review rounds and a launch date that slides.

Decide early:

1. Who writes the copy, and who approves it.
2. Where images come from: your own photos, a stock library or a shoot.
3. Whether existing content needs migrating from an old site, and how much of it is worth keeping.

Migration deserves its own line in the estimate. Moving content is easy; preserving URLs, redirects and search rankings is the careful part. When we moved Venus Med Clinic from Wix to WordPress, preserving its SEO content was part of the scope, not an afterthought.

## Design source

Where the design comes from changes the estimate more than most clients expect. There are three common starting points:

- **A finished Figma file.** The fastest and most predictable route, provided the file covers mobile and desktop and uses consistent components. Missing states (hover, error, empty, loading) are where hidden work hides.
- **A theme or template.** Cheaper at first, but bending a template beyond its intended layout often costs more than building that part from scratch.
- **No design yet.** Design becomes part of the project, with its own rounds of feedback. Budget time for decisions, not just for drawing.

If you work with a designer, ask them to deliver a small component library alongside the pages. It makes the build faster and every future page cheaper.

## Integrations and custom logic

Integrations are where estimates most often go wrong, because the work depends on a system nobody on the web side controls. Typical examples:

- CRM and email marketing (forms that create leads, tag contacts, start sequences)
- Payments and subscriptions
- Booking and scheduling
- ERP, inventory or price feeds
- Analytics and cookie consent
- Generating documents such as PDFs from user input

For each one, the questions are the same. Is there a documented API? Is there a sandbox or test account? Who owns the account and can grant access? What should happen when the external service is down? A well-documented API with a test environment is a predictable task. An undocumented internal system can turn into a research project.

If an integration is not needed on day one, move it to a second phase. Launching with a form that emails your team, and connecting the CRM later, is a perfectly sound way to protect the budget.

## Languages, performance and SEO

### Languages

A second language is not "the same site, translated". It adds a language switcher, localized URLs, hreflang tags, translated metadata, date and currency formats, and one more version of every page to review. Each language also needs someone who owns its content. Building multilingual support in from the start is far cheaper than retrofitting it, so if a second market is likely within a year, say so now. Our [multilingual website service](/services/multilingual-websites) covers exactly this setup.

### Performance and SEO

Speed and technical SEO cost the least when they are requirements from the start. Google's Core Web Vitals give you concrete targets for real users: Largest Contentful Paint at or under 2.5 seconds, Interaction to Next Paint at or under 200 ms, and Cumulative Layout Shift at or under 0.1. Hitting them depends on choices made early: the framework, how images and fonts load, and how many third-party scripts run on each page.

We ship every release with Lighthouse scores of 90+, and that is much easier when it is in the brief rather than requested after launch. The same goes for structured data, semantic markup, clean URLs and accessibility. Retrofitting any of them means reworking templates that are already built and tested.

## Support after launch

A website is not finished at launch. Plugins and dependencies need updates, security patches arrive, browsers change, and you will want new pages and small improvements. Ask every agency what happens after the handover:

- Who updates the CMS, plugins and dependencies, and how often?
- Who fixes bugs, and how quickly?
- Are backups and uptime monitoring included?
- How are small changes requested and billed?

A cheaper build with no support plan often costs more over two or three years than a sound build with predictable maintenance. Compare the total cost of ownership, not just the launch price.

## How to keep the budget under control

You have more control over cost than it seems. The most effective levers:

1. **Write the scope down.** List page templates, features and integrations. If it is not written, it is not in the estimate.
2. **Separate must-haves from nice-to-haves.** Launch with the must-haves and schedule the rest as a second phase.
3. **Have content ready before the build starts.** This alone removes a large share of the timeline risk.
4. **Choose one decision-maker.** Feedback from five people with conflicting opinions multiplies review rounds.
5. **Ask for a fixed price for a defined scope.** Changes are fine, but each one should come with its own estimate before work starts.
6. **Agree on acceptance criteria.** "Done" should mean specific things: pages, browsers, devices, speed targets.

At OK Studio, every project starts with a free call and a written estimate: scope, milestones, timeline and price, with risks named up front. You can see how that works on our [process page](/process).

## Checklist

Before you ask for an estimate, make sure you can answer:

- Which page templates and interactive features do you need?
- Is the content ready, and who approves it?
- Is there a design, a template, or nothing yet?
- Which external systems must the site connect to, and do they have APIs?
- How many languages do you need now, and within a year?
- What are your speed, SEO and accessibility requirements?
- Who maintains the site after launch?

If you want a second opinion on scope, or a written estimate for a [corporate website](/services/corporate-websites), landing page or web app, [tell us about your project](/contact). We'll reply with clear next steps and a fixed price for a defined scope.`,
  },
  uk: {
    title: "Від чого залежить вартість сайту і як контролювати бюджет",
    description:
      "Що насправді визначає вартість сайту: обсяг робіт, контент, дизайн, інтеграції, мови, SEO і підтримка. І як тримати бюджет під контролем.",
    excerpt:
      "Вартість сайту рідко залежить від кількості сторінок. Розбираємо, що насправді формує бюджет — від шаблонів та інтеграцій до мов і підтримки — і як контролювати кожен чинник.",
    body: `Вартість сайту визначає обсяг унікальної роботи, а не кількість сторінок. Майже весь бюджет складається із семи чинників: обсяг робіт, контент, джерело дизайну, інтеграції, мови, вимоги до швидкості та SEO, підтримка після запуску. Розуміючи кожен із них, ви зможете критично читати будь-яку оцінку й вирішувати, де варто вкладати, а де можна заощадити.

Цифр тут не буде: ціна без визначеного обсягу нічого не означає. Натомість покажемо, що саме збільшує чи зменшує суму і які питання варто закрити, перш ніж просити когось про оцінку.

## Коротка відповідь

Будь-яка оцінка — це сума годин, а години йдуть за невизначеністю та унікальністю. П'ять сторінок із контактною формою та готовими текстами — невелика й передбачувана робота. Ті самі п'ять сторінок із власним сценарієм бронювання, трьома мовами, інтеграцією з CRM і текстами, яких ще немає, — це вже інший проєкт, хоча карта сайту виглядає так само.

Тож коли дві агенції називають дуже різні суми за «той самий сайт», зазвичай вони уявили різні проєкти. Рішення — не торгуватися, а чітко зафіксувати обсяг.

## Обсяг робіт і контент

### Шаблони, а не сторінки

Розробники мислять шаблонами. Блог на 200 статей — це один шаблон статті, один шаблон списку і, можливо, сторінка категорії. Сайт на 12 сторінок, де кожна має унікальну верстку, — це 12 шаблонів. Другий варіант потребує більше роботи, хоча сторінок у ньому менше.

Плануючи обсяг, перелічіть типи сторінок:

- Головна
- Сторінка послуги чи продукту (один шаблон, багато сторінок)
- Кейс або елемент портфоліо
- Список статей блогу і сама стаття
- Про компанію, контакти, юридичні сторінки
- Усе інтерактивне: калькулятори, конфігуратори, фільтри, особисті кабінети

Кожен інтерактивний елемент — це окрема невелика функція зі своїми станами, валідацією та граничними випадками. «Простий» калькулятор вартості цілком може забрати більше часу, ніж уся сторінка «Про нас».

### Готовність контенту

Контент — найбільш недооцінений чинник. Якщо тексти, зображення й дані про товари готові до початку розробки, робота йде швидко й передбачувано. Якщо ж контент надходить посторінково під час розробки, кожна пізня зміна означає правки верстки, додаткові кола погоджень і перенесений запуск.

Вирішіть заздалегідь:

1. Хто пише тексти і хто їх затверджує.
2. Звідки беруться зображення: власні фото, стокова бібліотека чи зйомка.
3. Чи потрібно переносити контент зі старого сайту і скільки з нього варто зберегти.

Міграція заслуговує на окремий рядок в оцінці. Перенести контент нескладно; зберегти URL, редиректи й позиції в пошуку — ось де потрібна обережність. Коли ми переносили Venus Med Clinic з Wix на WordPress, збереження SEO-контенту було частиною обсягу робіт, а не чимось другорядним.

## Джерело дизайну

Те, звідки береться дизайн, впливає на оцінку сильніше, ніж очікує більшість клієнтів. Найпоширеніші варіанти:

- **Готовий файл у Figma.** Найшвидший і найпередбачуваніший шлях — якщо файл охоплює мобільну та десктопну версії й має узгоджені компоненти. Відсутні стани (hover, помилка, порожній стан, завантаження) — саме там ховається прихована робота.
- **Тема або шаблон.** Спочатку дешевше, але переробка шаблону за межі задуманої структури часто коштує більше, ніж розробка цієї частини з нуля.
- **Дизайну ще немає.** Тоді дизайн стає частиною проєкту зі своїми колами правок. Закладайте час на ухвалення рішень, а не лише на малювання.

Якщо ви працюєте з дизайнером, попросіть його разом зі сторінками передати невелику бібліотеку компонентів. Це пришвидшить розробку і здешевить кожну наступну сторінку.

## Інтеграції та нестандартна логіка

Саме на інтеграціях оцінки найчастіше розходяться з реальністю, бо робота залежить від системи, яку ніхто з боку веброзробки не контролює. Типові приклади:

- CRM та email-маркетинг (форми, що створюють ліди, додають теги контактам, запускають розсилки)
- Платежі та підписки
- Бронювання і запис
- ERP, складські залишки чи прайс-фіди
- Аналітика та згода на cookies
- Генерація документів, наприклад PDF, на основі даних користувача

Для кожної інтеграції питання ті самі. Чи є задокументований API? Чи є sandbox або тестовий акаунт? Хто власник акаунта і хто може надати доступ? Що має відбуватися, коли зовнішній сервіс недоступний? Добре задокументований API з тестовим середовищем — передбачуване завдання. Незадокументована внутрішня система може перетворитися на дослідницький проєкт.

Якщо інтеграція не потрібна з першого дня, перенесіть її на другий етап. Запуститися з формою, яка надсилає заявки на пошту вашій команді, і підключити CRM пізніше — цілком розумний спосіб захистити бюджет.

## Мови, швидкість і SEO

### Мови

Друга мова — це не «той самий сайт, тільки перекладений». Це перемикач мов, локалізовані URL, теги hreflang, перекладені метадані, формати дат і валют та ще одна версія кожної сторінки, яку треба перевірити. Кожній мові також потрібна людина, що відповідає за контент. Закласти багатомовність від початку значно дешевше, ніж додавати її згодом, тож якщо вихід на другий ринок імовірний протягом року, скажіть про це зараз. Саме таке налаштування охоплює наша послуга [розробки багатомовних сайтів](/services/multilingual-websites).

### Швидкість і SEO

Швидкість і технічне SEO коштують найменше, коли вони є вимогами від самого початку. Core Web Vitals від Google дають конкретні цілі для реальних користувачів: Largest Contentful Paint — не більше 2,5 с, Interaction to Next Paint — не більше 200 мс, Cumulative Layout Shift — не більше 0,1. Чи вдасться їх досягти, залежить від ранніх рішень: фреймворку, способу завантаження зображень і шрифтів, кількості сторонніх скриптів на кожній сторінці.

Ми здаємо кожен реліз із показниками Lighthouse 90+, і забезпечити це значно простіше, коли вимога є в брифі, а не з'являється після запуску. Те саме стосується структурованих даних, семантичної розмітки, чистих URL і доступності. Додавати будь-що з цього постфактум означає переробляти вже зверстані й протестовані шаблони.

## Підтримка після запуску

Із запуском робота над сайтом не завершується. Плагіни й залежності потребують оновлень, виходять патчі безпеки, змінюються браузери, а вам захочеться нових сторінок і дрібних покращень. Запитайте кожну агенцію, що відбувається після передачі проєкту:

- Хто оновлює CMS, плагіни й залежності і як часто?
- Хто виправляє помилки і як швидко?
- Чи входять резервні копії та моніторинг доступності сайту?
- Як замовляти дрібні зміни і як вони оплачуються?

Дешевша розробка без плану підтримки за два-три роки часто обходиться дорожче, ніж якісна розробка з передбачуваним супроводом. Порівнюйте повну вартість володіння, а не лише ціну запуску.

## Як тримати бюджет під контролем

Ви впливаєте на вартість більше, ніж здається. Найдієвіші важелі:

1. **Зафіксуйте обсяг письмово.** Перелічіть шаблони сторінок, функції та інтеграції. Чого немає на папері, того немає в оцінці.
2. **Відокремте обов'язкове від бажаного.** Запускайтеся з обов'язковим, а решту плануйте на другий етап.
3. **Підготуйте контент до старту розробки.** Уже одне це знімає значну частину ризиків для термінів.
4. **Визначте одну людину, яка ухвалює рішення.** Відгуки від п'ятьох людей із протилежними думками множать кола правок.
5. **Просіть фіксовану ціну за визначений обсяг.** Зміни — це нормально, але кожна має отримати власну оцінку до початку роботи.
6. **Узгодьте критерії приймання.** «Готово» має означати конкретні речі: сторінки, браузери, пристрої, цілі за швидкістю.

В OK Studio кожен проєкт починається з безкоштовного дзвінка та письмової оцінки: обсяг, етапи, терміни й ціна, а ризики названо одразу. Як це працює, дивіться на сторінці [нашого процесу](/process).

## Чеклист

Перш ніж просити оцінку, переконайтеся, що можете відповісти:

- Які шаблони сторінок та інтерактивні функції вам потрібні?
- Чи готовий контент і хто його затверджує?
- Чи є дизайн, шаблон або поки нічого?
- З якими зовнішніми системами має працювати сайт і чи є в них API?
- Скільки мов потрібно зараз і протягом року?
- Які у вас вимоги до швидкості, SEO та доступності?
- Хто підтримуватиме сайт після запуску?

Якщо вам потрібен незалежний погляд на обсяг робіт або письмова оцінка [корпоративного сайту](/services/corporate-websites), лендингу чи вебзастосунку, [розкажіть нам про свій проєкт](/contact). Ми відповімо з чіткими наступними кроками й фіксованою ціною за визначений обсяг.`,
  },
};
