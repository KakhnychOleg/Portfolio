import type { Post } from "../types";

export const post: Post = {
  slug: "core-web-vitals-guide",
  category: "performance-seo",
  date: "2026-11-27",
  services: ["speed-optimization", "technical-seo"],
  en: {
    title: "Core Web Vitals in practice: what actually moves LCP, INP and CLS",
    description:
      "How to measure Core Web Vitals with field and lab data, what really drives LCP, INP and CLS, and which fixes to ship first on Next.js and WordPress.",
    excerpt:
      "A practical guide to Core Web Vitals: the thresholds, field vs lab data, the usual causes of slow LCP, laggy INP and layout shifts, and fixes in the order that pays off first.",
    body: `Core Web Vitals are three numbers Google collects from real Chrome users: **Largest Contentful Paint (LCP)** for loading, **Interaction to Next Paint (INP)** for responsiveness and **Cumulative Layout Shift (CLS)** for visual stability. A page passes when at least 75% of visits meet the "good" threshold for all three. Anything between "good" and "poor" counts as "needs improvement":

- **LCP**: good at 2.5 s or less, poor above 4 s.
- **INP**: good at 200 ms or less, poor above 500 ms.
- **CLS**: good at 0.1 or less, poor above 0.25.

Mobile and desktop are assessed separately, and mobile is almost always the harder one. Below is how we approach them on client projects: measure correctly first, then fix in the order that moves the numbers most.

## Field data vs lab data: measure the right thing

Most wasted performance work starts with optimizing the wrong number. There are two kinds of data, and they answer different questions.

**Field data** comes from real users. It is what Google uses for the page experience signal. Sources:

- **Chrome UX Report (CrUX)**, shown in PageSpeed Insights ("Discover what your real users are experiencing") and in Search Console's Core Web Vitals report. It is a rolling 28-day window, so a fix takes weeks to show up fully.
- **Your own RUM** (real user monitoring), for example the \`web-vitals\` JavaScript library sending metrics to your analytics. This gives you per-page, per-template detail and immediate feedback.

**Lab data** comes from a simulated load: Lighthouse, the PageSpeed Insights diagnostics section, Chrome DevTools. It is reproducible and great for debugging, but it runs one device profile on one network. A Lighthouse score of 95 does not guarantee passing field data, and Lighthouse cannot measure INP at all, because there is no real user clicking. Total Blocking Time (TBT) is the closest lab proxy.

Our rule: **field data decides what to fix, lab data shows how.** If a low-traffic page has no CrUX data, Search Console groups it with similar URLs; when even that is missing, set up RUM before you spend days on tuning.

## LCP: get the main content on screen fast

LCP is the render time of the largest image or text block in the viewport. On marketing sites it is usually the hero image or the H1; on web apps it is often a heading or a chart container that waits on data.

Break LCP into four parts (DevTools shows them in the Performance panel) and fix the biggest one:

1. **Time to First Byte.** Slow hosting, uncached server rendering, redirect chains. Fix with full-page or CDN caching, static generation where possible and fewer redirects.
2. **Resource load delay.** The browser discovers the hero image late, because it is a CSS background, injected by JavaScript or lazy-loaded. This is the most common problem we find.
3. **Resource load duration.** The image is too heavy. Serve AVIF or WebP, size it to the layout with \`srcset\` and \`sizes\`, and don't ship a 2,400 px file to a 390 px screen.
4. **Element render delay.** The resource is ready, but rendering is blocked by CSS, web fonts or a client-side framework that has not hydrated.

The highest-leverage fix is usually a single line: make the LCP image discoverable in the HTML and tell the browser it matters.

~~~html
<img
  src="/hero-1200.avif"
  srcset="/hero-800.avif 800w, /hero-1200.avif 1200w"
  sizes="(max-width: 768px) 100vw, 1200px"
  width="1200" height="675"
  fetchpriority="high"
  alt="..."
/>
~~~

And never put \`loading="lazy"\` on an above-the-fold image.

## INP: keep the main thread free

INP measures the delay from a click, tap or key press to the next frame the browser paints. It replaced First Input Delay in March 2024, and it is stricter: it looks at interactions throughout the whole visit, not just the first one.

Slow INP almost always means the main thread is busy. Typical causes:

- **Third-party scripts**: chat widgets, A/B testing tools, tag managers stacked with pixels. Each runs on the same thread as your click handlers.
- **Heavy event handlers**: filtering a long list, re-rendering a whole React tree on every keystroke, synchronous analytics calls before the UI updates.
- **Large hydration work** on page load, which blocks the first interactions.
- **Huge DOM**: thousands of nodes make every style recalculation and layout expensive.

Fixes, in the order we try them:

1. Audit and remove or delay third-party scripts. Load non-critical ones after user interaction or on idle.
2. Update the UI first, do the work after. Show the pressed state immediately, then yield to the browser before the expensive part:

~~~js
button.addEventListener("click", async () => {
  showSpinner();
  await new Promise((r) => setTimeout(r, 0)); // let the browser paint
  runExpensiveFilter();
});
~~~

3. In React, mark non-urgent updates with \`startTransition\` or \`useDeferredValue\`, and debounce input-driven work.
4. Split long tasks (over 50 ms) and move pure computation to a Web Worker.

## CLS: reserve space for everything

CLS adds up unexpected layout shifts. It is the easiest metric to fix once you find the cause, and the causes are predictable:

- **Images and video without dimensions.** Always set \`width\` and \`height\` (or \`aspect-ratio\` in CSS) so the browser reserves space.
- **Web fonts swapping in** with different metrics than the fallback. Use a metric-matched fallback (\`size-adjust\`, \`ascent-override\`) or a framework font loader that does it for you.
- **Banners and embeds injected above content**: cookie bars, promo strips, ads, iframes. Reserve their height with \`min-height\` or render them as overlays.
- **Animations of layout properties.** Animate \`transform\` and \`opacity\`, not \`top\`, \`height\` or \`margin\`.

Shifts within 500 ms after a user interaction don't count, so an accordion that opens on click is fine. A bar that pushes the page down three seconds after load is not.

## Next.js and WordPress specifics

The principles are the same everywhere, but each platform has its own traps.

### Next.js

Next.js gives you good defaults, but they are easy to undo.

- **next/image**: mark the hero image with \`preload\` (the older \`priority\` prop is deprecated in Next.js 16) so it gets a preload and high fetch priority, and always pass \`sizes\` for responsive images.
- **next/font** self-hosts fonts and generates a size-adjusted fallback, which removes most font-related CLS. Load only the weights you actually use.
- **Server Components by default.** Every \`"use client"\` at the top of a large tree adds JavaScript to hydrate. Push client boundaries down to the interactive leaf components.
- **next/script** with \`strategy="lazyOnload"\` for chat widgets and other non-critical third parties.
- **Static rendering and caching** for marketing pages, so TTFB comes from a CDN, not a cold function.

### WordPress

On WordPress the theme and plugins decide most of the result.

- **Plugin weight.** Page builders and "all-in-one" plugins load CSS and JavaScript on every page. Audit what loads where and dequeue what a template does not need.
- **LCP image.** Since WordPress 6.3, core adds \`fetchpriority="high"\` to the image it guesses is the LCP and skips lazy loading for it. Custom themes and sliders often defeat that guess, so check the actual HTML.
- **Caching.** Full-page caching on the server or CDN is the single biggest TTFB fix. Object caching helps with dynamic and WooCommerce pages.
- **Sliders and carousels** in the hero are a frequent cause of bad LCP and CLS at the same time. A static hero usually performs better and converts no worse.

If the theme is the bottleneck, a rebuild can be cheaper than endless tuning. Our [WordPress development](/services/wordpress-development) work starts from a lean custom theme for exactly this reason.

## Fixes in priority order

When we audit a site, we work through this list top to bottom and re-measure after each step:

1. Confirm which metric fails in field data, on which templates, on mobile or desktop.
2. Fix LCP discovery: hero image in HTML, \`fetchpriority="high"\`, no lazy loading, proper sizes and formats.
3. Fix TTFB with caching and fewer redirects.
4. Remove or defer third-party scripts.
5. Reserve space for images, embeds and banners; fix font fallbacks.
6. Reduce JavaScript: client boundaries, code splitting, unused libraries.
7. Optimize slow interactions found in RUM.
8. Add monitoring so regressions are caught before CrUX shows them.

## Checklist

- Check CrUX in PageSpeed Insights and Search Console before touching code.
- Find the LCP element per template and make it load early.
- Keep every above-the-fold image eager, sized and in a modern format.
- Treat every third-party script as a cost that needs a reason.
- Give every image, embed and banner reserved space.
- Measure INP with real users, not Lighthouse.
- Re-check after every release, not once a year.

If your pages are stuck in "needs improvement" or you are about to launch and want to pass Core Web Vitals from day one, our [speed optimization](/services/speed-optimization) service covers the audit and the fixes, and we ship releases to Lighthouse 90+. [Tell us about your site](/contact) and we'll suggest where to start.`,
  },
  uk: {
    title: "Core Web Vitals на практиці: що реально впливає на LCP, INP і CLS",
    description:
      "Як вимірювати Core Web Vitals у полі й лабораторії, що реально впливає на LCP, INP і CLS та які виправлення робити першими на Next.js і WordPress.",
    excerpt:
      "Практичний посібник з Core Web Vitals: порогові значення, польові й лабораторні дані, типові причини повільного LCP, загальмованого INP і зсувів макета та виправлення в порядку пріоритету.",
    body: `Core Web Vitals — це три показники, які Google збирає з браузерів реальних користувачів Chrome: **Largest Contentful Paint (LCP)** — швидкість завантаження, **Interaction to Next Paint (INP)** — швидкість реакції на дії та **Cumulative Layout Shift (CLS)** — візуальна стабільність. Сторінка проходить оцінку, якщо щонайменше 75% відвідувань вкладаються в «добрий» поріг за всіма трьома. Усе між «добре» і «погано» вважається зоною «потребує покращення»:

- **LCP**: добре — до 2,5 с, погано — понад 4 с.
- **INP**: добре — до 200 мс, погано — понад 500 мс.
- **CLS**: добре — до 0,1, погано — понад 0,25.

Мобільні пристрої й десктоп оцінюються окремо, і з мобільними майже завжди складніше. Нижче — як ми працюємо з цими метриками на клієнтських проєктах: спершу правильно вимірюємо, потім виправляємо в тому порядку, який дає найбільший ефект.

## Польові й лабораторні дані: вимірюйте правильну річ

Більшість марної роботи над швидкодією починається з оптимізації не того показника. Даних є два види, і вони відповідають на різні запитання.

**Польові дані** збираються з реальних відвідувань. Саме їх Google використовує як сигнал page experience. Джерела:

- **Chrome UX Report (CrUX)** — його видно в PageSpeed Insights (блок про досвід реальних користувачів) і у звіті Core Web Vitals у Search Console. Це ковзне вікно за 28 днів, тож результат виправлення повністю проявляється лише за кілька тижнів.
- **Власний RUM** (real user monitoring), наприклад бібліотека \`web-vitals\`, яка надсилає метрики у вашу аналітику. Так ви бачите дані окремо по сторінках і шаблонах і отримуєте зворотний зв'язок одразу.

**Лабораторні дані** — це симуляція завантаження: Lighthouse, діагностика в PageSpeed Insights, Chrome DevTools. Вони відтворювані й чудово підходять для пошуку причин, але це один профіль пристрою в одній мережі. Оцінка Lighthouse 95 не гарантує, що польові дані пройдуть, а INP Lighthouse не вимірює взагалі, бо там немає живого користувача, який клікає. Найближчий лабораторний замінник — Total Blocking Time (TBT).

Наше правило: **польові дані визначають, що виправляти, лабораторні — показують як.** Якщо сторінка має мало трафіку й даних CrUX для неї немає, Search Console групує її зі схожими URL. Якщо немає навіть цього, налаштуйте RUM, перш ніж витрачати дні на оптимізацію.

## LCP: швидко покажіть основний контент

LCP — це час відображення найбільшого зображення або текстового блоку у видимій області. На маркетингових сайтах це зазвичай головне зображення першого екрана або H1, у вебзастосунках — часто заголовок чи контейнер графіка, який чекає на дані.

Розкладіть LCP на чотири складові (DevTools показує їх на панелі Performance) і беріться за найбільшу:

1. **Time to First Byte.** Повільний хостинг, серверний рендеринг без кешу, ланцюжки редиректів. Рішення — кешування сторінок на сервері або CDN, статична генерація там, де можливо, і менше редиректів.
2. **Затримка завантаження ресурсу.** Браузер пізно дізнається про головне зображення, бо воно задане як CSS-фон, вставляється JavaScript або завантажується ліниво. Цю проблему ми знаходимо найчастіше.
3. **Тривалість завантаження ресурсу.** Зображення завелике. Віддавайте AVIF або WebP, підбирайте розмір під макет через \`srcset\` і \`sizes\` і не надсилайте файл на 2400 px на екран шириною 390 px.
4. **Затримка рендерингу елемента.** Ресурс уже завантажено, але відображення блокують CSS, вебшрифти або клієнтський фреймворк, який ще не пройшов гідрацію.

Найдієвіше виправлення часто вміщується в один рядок: зробіть LCP-зображення видимим у HTML і скажіть браузеру, що воно важливе.

~~~html
<img
  src="/hero-1200.avif"
  srcset="/hero-800.avif 800w, /hero-1200.avif 1200w"
  sizes="(max-width: 768px) 100vw, 1200px"
  width="1200" height="675"
  fetchpriority="high"
  alt="..."
/>
~~~

І ніколи не ставте \`loading="lazy"\` на зображення першого екрана.

## INP: звільніть основний потік

INP вимірює затримку від кліку, дотику чи натискання клавіші до наступного кадру, який малює браузер. У березні 2024 року ця метрика замінила First Input Delay і вона суворіша: враховує взаємодії впродовж усього візиту, а не лише першу.

Повільний INP майже завжди означає, що основний потік зайнятий. Типові причини:

- **Сторонні скрипти**: віджети чатів, інструменти A/B-тестування, менеджери тегів, обвішані пікселями. Кожен із них працює в тому самому потоці, що й ваші обробники кліків.
- **Важкі обробники подій**: фільтрація довгого списку, повний ререндер дерева React на кожне натискання клавіші, синхронні виклики аналітики до оновлення інтерфейсу.
- **Об'ємна гідрація** під час завантаження, яка блокує перші взаємодії.
- **Величезний DOM**: тисячі вузлів роблять дорогим кожен перерахунок стилів і макета.

Виправлення — в тому порядку, в якому ми їх пробуємо:

1. Проведіть аудит сторонніх скриптів і приберіть або відкладіть зайве. Некритичні завантажуйте після першої взаємодії або в час простою.
2. Спершу оновіть інтерфейс, потім робіть роботу. Покажіть натиснутий стан одразу, а перед важкою частиною дайте браузеру відмалювати кадр:

~~~js
button.addEventListener("click", async () => {
  showSpinner();
  await new Promise((r) => setTimeout(r, 0)); // даємо браузеру відмалювати кадр
  runExpensiveFilter();
});
~~~

3. У React позначайте нетермінові оновлення через \`startTransition\` або \`useDeferredValue\`, а роботу, що залежить від введення, обробляйте з debounce.
4. Розбивайте довгі задачі (понад 50 мс) і виносьте чисті обчислення у Web Worker.

## CLS: резервуйте місце для всього

CLS підсумовує неочікувані зсуви макета. Це найпростіша метрика для виправлення, коли причину знайдено, а причини передбачувані:

- **Зображення й відео без розмірів.** Завжди вказуйте \`width\` і \`height\` (або \`aspect-ratio\` у CSS), щоб браузер зарезервував місце.
- **Підміна вебшрифтів** з іншими метриками, ніж у резервного шрифту. Використовуйте резервний шрифт із підігнаними метриками (\`size-adjust\`, \`ascent-override\`) або завантажувач шрифтів фреймворку, який робить це за вас.
- **Банери й вбудовування над контентом**: cookie-плашки, промо-смуги, реклама, iframe. Резервуйте їхню висоту через \`min-height\` або показуйте їх поверх сторінки.
- **Анімація властивостей макета.** Анімуйте \`transform\` і \`opacity\`, а не \`top\`, \`height\` чи \`margin\`.

Зсуви впродовж 500 мс після дії користувача не враховуються, тож акордеон, що розкривається по кліку, — це нормально. А плашка, яка зсуває сторінку вниз через три секунди після завантаження, — ні.

## Особливості Next.js і WordPress

Принципи скрізь однакові, але кожна платформа має власні пастки.

### Next.js

Next.js дає добрі налаштування за замовчуванням, але їх легко зламати.

- **next/image**: позначте головне зображення пропом \`preload\` (старий проп \`priority\` у Next.js 16 позначено як застарілий), щоб воно отримало preload і високий пріоритет завантаження, і завжди передавайте \`sizes\` для адаптивних зображень.
- **next/font** розміщує шрифти на вашому домені й генерує резервний шрифт із підігнаними метриками, що прибирає більшість зсувів через шрифти. Завантажуйте лише ті накреслення, які справді використовуєте.
- **Server Components за замовчуванням.** Кожен \`"use client"\` на вершині великого дерева додає JavaScript для гідрації. Опускайте клієнтські межі якомога нижче, до інтерактивних компонентів.
- **next/script** зі \`strategy="lazyOnload"\` для віджетів чатів та інших некритичних сторонніх скриптів.
- **Статичний рендеринг і кешування** для маркетингових сторінок, щоб TTFB приходив із CDN, а не з холодної функції.

### WordPress

У WordPress результат здебільшого визначають тема й плагіни.

- **Вага плагінів.** Конструктори сторінок і плагіни «все в одному» підключають CSS і JavaScript на кожній сторінці. Перевірте, що де завантажується, і вимкніть те, що шаблону не потрібно.
- **LCP-зображення.** Починаючи з WordPress 6.3, ядро додає \`fetchpriority="high"\` до зображення, яке вважає LCP, і не застосовує до нього ліниве завантаження. Кастомні теми й слайдери часто збивають це припущення, тож перевіряйте фактичний HTML.
- **Кешування.** Повносторінковий кеш на сервері або CDN — найбільше покращення TTFB. Об'єктний кеш допомагає на динамічних сторінках і в WooCommerce.
- **Слайдери й каруселі** на першому екрані часто псують і LCP, і CLS одночасно. Статичний перший екран зазвичай працює швидше й конвертує не гірше.

Якщо вузьке місце — сама тема, переробка може обійтися дешевше, ніж нескінченне налаштування. Саме тому наша [розробка на WordPress](/services/wordpress-development) починається з легкої кастомної теми.

## Виправлення в порядку пріоритету

Під час аудиту ми йдемо цим списком згори донизу й повторно вимірюємо після кожного кроку:

1. З'ясуйте за польовими даними, яка метрика не проходить, на яких шаблонах і на мобільних чи десктопі.
2. Виправте виявлення LCP: головне зображення в HTML, \`fetchpriority="high"\`, без лінивого завантаження, правильні розміри й формати.
3. Виправте TTFB кешуванням і скороченням редиректів.
4. Приберіть або відкладіть сторонні скрипти.
5. Зарезервуйте місце для зображень, вбудовувань і банерів, налаштуйте резервні шрифти.
6. Зменште JavaScript: клієнтські межі, розбиття коду, невикористані бібліотеки.
7. Оптимізуйте повільні взаємодії, які показав RUM.
8. Налаштуйте моніторинг, щоб регресії ловити раніше, ніж їх покаже CrUX.

## Чекліст

- Перевірте CrUX у PageSpeed Insights і Search Console, перш ніж чіпати код.
- Знайдіть LCP-елемент для кожного шаблону й зробіть так, щоб він завантажувався рано.
- Усі зображення першого екрана — без лінивого завантаження, з розмірами й у сучасному форматі.
- Кожен сторонній скрипт — це витрата, яка потребує обґрунтування.
- Кожне зображення, вбудовування й банер мають зарезервоване місце.
- Вимірюйте INP на реальних користувачах, а не в Lighthouse.
- Перевіряйте після кожного релізу, а не раз на рік.

Якщо ваші сторінки застрягли в «потребує покращення» або ви готуєтеся до запуску й хочете проходити Core Web Vitals з першого дня, наша послуга [оптимізації швидкості](/services/speed-optimization) охоплює і аудит, і виправлення, а релізи ми здаємо з Lighthouse 90+. [Розкажіть про свій сайт](/contact) — і ми підкажемо, з чого почати.`,
  },
};
