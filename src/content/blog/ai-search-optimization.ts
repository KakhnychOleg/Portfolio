import type { Post } from "../types";

export const post: Post = {
  slug: "ai-search-optimization",
  category: "performance-seo",
  date: "2026-11-27",
  services: ["ai-search-optimization", "technical-seo"],
  en: {
    title: "How to optimize your website for AI search assistants",
    description:
      "A practical guide to optimizing for ChatGPT, Perplexity and Google AI Overviews: crawler access, structured data, content structure and entities.",
    excerpt:
      "AI assistants can only cite what they can fetch and understand. Here is what you can control today: crawler access, server-rendered HTML, structured data, clear entities and answer-first content.",
    body: `To show up in answers from ChatGPT, Perplexity or Google AI Overviews, your pages need to be reachable by the right crawlers, readable without JavaScript, clearly structured and unambiguous about who you are and what you offer. That is mostly good technical SEO with a few extra steps. Nobody outside these companies knows exactly how their systems pick sources, so treat any promise of guaranteed AI citations with suspicion, including ours.

Here is what we check and change when we optimize a site for AI search.

## How AI search assistants find your pages

AI assistants answer in two broad ways. Some rely on what a model learned during training. Others run a live search, fetch a handful of pages and summarize them with links. The second mode is the one you can influence on a timescale that matters to a business.

In practice that means three things:

- **Google AI Overviews** draw on Google's own search index. Google's documentation says there are no special requirements beyond being indexed and eligible to appear with a snippet, so regular SEO fundamentals apply.
- **ChatGPT search, Perplexity and similar tools** use their own crawlers and also draw on existing search indexes. If a page is hard to crawl or index in general, it is unlikely to be fetched here either.
- **Bing** powers Microsoft Copilot answers, so verifying your site in Bing Webmaster Tools is a low-effort step many teams skip.

## Make your pages crawlable

### Let the right crawlers in

Start with robots.txt. AI companies use separate user agents for training and for search, and you can treat them differently. For example, OpenAI documents GPTBot (training) and OAI-SearchBot (search), Anthropic uses ClaudeBot, and Perplexity uses PerplexityBot. Google uses the Google-Extended token to control use of your content for Gemini training, and blocking it does not remove you from Search or AI Overviews.

A policy that allows search crawlers but opts out of training might look like this:

~~~text
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

Sitemap: https://example.com/sitemap.xml
~~~

Whether to allow training is a business decision, not a technical one. What matters is that you decide deliberately. We often find sites that block AI crawlers by accident, through a security plugin, a CDN bot-protection rule or a blanket \`Disallow\` copied from somewhere. Check your firewall and CDN logs too: a crawler that is allowed in robots.txt but challenged by a bot filter still cannot read the page.

### Serve content as HTML, not only JavaScript

Googlebot renders JavaScript, but many other crawlers appear to fetch the raw HTML and do not reliably run scripts. If your product descriptions, prices or FAQ only appear after client-side rendering, some assistants may see an empty shell.

A quick test: open the page with JavaScript disabled, or fetch it from the command line and search for a sentence you expect to see.

~~~bash
curl -s https://example.com/services/ | grep -i "your key sentence"
~~~

If the text is missing, move that content to server-side rendering or static generation. Frameworks such as Next.js and Astro make this straightforward. Speed matters as well: slow servers and timeouts make any crawler's job harder, and Google's Core Web Vitals thresholds (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1) are a sensible target for both users and bots.

## Structured data and a clear entity

### Use structured data to remove ambiguity

Structured data does not guarantee anything in AI answers, but it states facts in a machine-readable way: who you are, what a page is about, which questions it answers. Use JSON-LD with schema.org types that match the visible content:

- \`Organization\` or \`LocalBusiness\` on the home page, with your legal name, logo, contact details and \`sameAs\` links to official profiles;
- \`Service\` or \`Product\` on offer pages;
- \`Article\` with author and dates on blog posts;
- \`FAQPage\` only where the page really shows those questions and answers;
- \`BreadcrumbList\` to make the site hierarchy explicit.

~~~json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Studio",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "sameAs": [
    "https://www.linkedin.com/company/example-studio",
    "https://github.com/example-studio"
  ]
}
~~~

Keep markup consistent with what users see. Marking up content that is not on the page breaks Google's guidelines and does not help anyone else either.

### Make your entity clear

Assistants need to connect your website, your brand name and the things you do into one consistent picture. Ambiguity is the enemy here.

- Use one name for the business everywhere: site, social profiles, directories, invoices.
- Say plainly what you do, for whom and where, on the home page and the About page, in text rather than only in images.
- Keep an author or team page so articles can be tied to real people with real expertise.
- Make sure your profiles on LinkedIn, GitHub, Google Business Profile and industry directories link back to the site and describe you the same way.

Multilingual sites need one more step. If you publish in several languages, set up hreflang correctly: every language version lists all the others and itself, the links are reciprocal, and each URL is canonical to itself, not to the English version. Assistants answering in Ukrainian or German can then find the page written in that language instead of translating yours on the fly.

## Write content that is easy to quote

Assistants summarize passages. Pages built around clear questions with direct answers are easier to extract from than long, vague introductions.

1. **Start with the answer.** Put a one- or two-sentence answer right under each heading, then the details.
2. **Use descriptive headings.** "How long does a WordPress migration take?" works better than "Our approach".
3. **Be specific.** Concrete steps, trade-offs, definitions and examples are more useful to quote than general claims.
4. **Keep facts current.** Show publication and update dates, and remove outdated information.
5. **Cover the topic, not just the keyword.** One thorough page that answers the follow-up questions beats several thin ones.

This is also simply good writing for people, which is the safest bet when the ranking systems are not public.

## llms.txt: an optional experiment

llms.txt is a proposed convention: a Markdown file at the root of your site that lists your most important pages with short descriptions, meant for language models. It is cheap to add and harmless. However, it is a proposal, not a standard, and the major AI search providers have not publicly committed to reading it. Google has said it does not use it. Treat it as an experiment, not a ranking lever.

~~~markdown
# Example Studio

> Web development agency building websites and web apps for businesses in Europe and the US.

## Services
- [Technical SEO](https://example.com/services/technical-seo): audits, Core Web Vitals, structured data
- [Website maintenance](https://example.com/services/website-maintenance): updates, backups, fixes
~~~

## Checklist

- robots.txt allows the AI search crawlers you want, and training crawlers are allowed or blocked on purpose
- CDN and firewall rules do not block those crawlers
- Key content is present in the server-rendered HTML
- Site verified in Google Search Console and Bing Webmaster Tools, with sitemaps submitted
- JSON-LD for organization, services, articles and breadcrumbs, matching visible content
- One consistent business name and description across the site and external profiles
- Answer-first headings and paragraphs, with dates on articles
- Correct hreflang on multilingual sites
- llms.txt added only as a low-cost experiment

## Where to start

Measuring AI visibility is still imprecise, so start with what you can verify: crawler access, rendered HTML and structured data. Our [AI search optimization](/services/ai-search-optimization) work covers exactly that, building on a [technical SEO](/services/technical-seo) audit. If you want us to look at your site, [get in touch](/contact).`,
  },
  uk: {
    title: "Як оптимізувати сайт для AI-пошуку та AI-асистентів",
    description:
      "Практичний гайд з оптимізації сайту для ChatGPT, Perplexity і Google AI Overviews: доступ краулерів, структуровані дані, структура контенту й сутності.",
    excerpt:
      "AI-асистенти цитують лише те, що можуть завантажити й зрозуміти. Ось що ви контролюєте вже сьогодні: доступ краулерів, HTML із сервера, структуровані дані, чіткі сутності й контент, що починається з відповіді.",
    body: `Щоб потрапляти у відповіді ChatGPT, Perplexity чи Google AI Overviews, ваші сторінки мають бути доступні потрібним краулерам, читатися без JavaScript, мати чітку структуру і не залишати сумнівів, хто ви і що пропонуєте. Здебільшого це якісне технічне SEO з кількома додатковими кроками. Ніхто поза цими компаніями точно не знає, як їхні системи обирають джерела, тож ставтеся до будь-яких гарантій цитування в AI-відповідях із підозрою, зокрема й до наших.

Ось що ми перевіряємо і змінюємо, коли оптимізуємо сайт для AI-пошуку.

## Як AI-асистенти знаходять ваші сторінки

AI-асистенти відповідають двома основними способами. Одні спираються на те, що модель вивчила під час навчання. Інші виконують пошук у реальному часі, завантажують кілька сторінок і підсумовують їх із посиланнями. Саме на другий спосіб ви можете вплинути в строки, важливі для бізнесу.

На практиці це означає таке:

- **Google AI Overviews** використовують власний пошуковий індекс Google. У документації Google сказано, що окремих вимог немає: сторінка має бути проіндексована і придатна для показу зі сніпетом, тож діють звичайні основи SEO.
- **Пошук ChatGPT, Perplexity та подібні інструменти** мають власних краулерів, а також спираються на наявні пошукові індекси. Якщо сторінку загалом важко просканувати чи проіндексувати, навряд чи її завантажать і тут.
- **Bing** забезпечує відповіді Microsoft Copilot, тож підтвердження сайту в Bing Webmaster Tools — простий крок, який багато команд пропускають.

## Зробіть сторінки доступними для сканування

### Пустіть потрібних краулерів

Почніть із robots.txt. AI-компанії використовують окремі user agents для навчання та для пошуку, і ви можете налаштувати їх по-різному. Наприклад, OpenAI документує GPTBot (навчання) і OAI-SearchBot (пошук), Anthropic використовує ClaudeBot, а Perplexity — PerplexityBot. Google має токен Google-Extended, який керує використанням вашого контенту для навчання Gemini, і його блокування не прибирає вас із Пошуку чи AI Overviews.

Правила, що дозволяють пошукових краулерів, але відмовляються від навчання, можуть виглядати так:

~~~text
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

Sitemap: https://example.com/sitemap.xml
~~~

Дозволяти навчання чи ні — бізнесове рішення, а не технічне. Важливо ухвалити його свідомо. Ми часто бачимо сайти, які блокують AI-краулерів випадково: через плагін безпеки, правило захисту від ботів у CDN або загальний \`Disallow\`, скопійований невідомо звідки. Перевірте також логи firewall і CDN: краулер, дозволений у robots.txt, але зупинений фільтром ботів, однаково не прочитає сторінку.

### Віддавайте контент у HTML, а не лише через JavaScript

Googlebot рендерить JavaScript, але чимало інших краулерів, схоже, завантажують сирий HTML і не завжди виконують скрипти. Якщо описи товарів, ціни чи FAQ з'являються лише після рендерингу на клієнті, деякі асистенти можуть побачити порожню оболонку.

Швидкий тест: відкрийте сторінку з вимкненим JavaScript або завантажте її з командного рядка і знайдіть речення, яке там має бути.

~~~bash
curl -s https://example.com/services/ | grep -i "ваше ключове речення"
~~~

Якщо тексту немає, перенесіть цей контент на серверний рендеринг або статичну генерацію. Фреймворки на кшталт Next.js і Astro роблять це нескладним. Швидкість теж важить: повільні сервери й тайм-аути ускладнюють роботу будь-якого краулера, а пороги Core Web Vitals від Google (LCP ≤ 2,5 с, INP ≤ 200 мс, CLS ≤ 0,1) — розумна ціль і для людей, і для ботів.

## Структуровані дані та чітка сутність

### Усуньте неоднозначність за допомогою структурованих даних

Структуровані дані нічого не гарантують в AI-відповідях, але подають факти у машинозчитуваному вигляді: хто ви, про що сторінка, на які запитання вона відповідає. Використовуйте JSON-LD з типами schema.org, які відповідають видимому контенту:

- \`Organization\` або \`LocalBusiness\` на головній сторінці з юридичною назвою, логотипом, контактами й посиланнями \`sameAs\` на офіційні профілі;
- \`Service\` або \`Product\` на сторінках послуг і товарів;
- \`Article\` з автором і датами в статтях блогу;
- \`FAQPage\` лише там, де сторінка справді показує ці запитання й відповіді;
- \`BreadcrumbList\`, щоб явно показати ієрархію сайту.

~~~json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Studio",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "sameAs": [
    "https://www.linkedin.com/company/example-studio",
    "https://github.com/example-studio"
  ]
}
~~~

Розмітка має збігатися з тим, що бачать користувачі. Розмічати контент, якого немає на сторінці, — порушення правил Google, і нікому іншому це теж не допоможе.

### Зробіть вашу сутність зрозумілою

Асистентам потрібно пов'язати ваш сайт, назву бренду і те, чим ви займаєтеся, в одну узгоджену картину. Головний ворог тут — неоднозначність.

- Використовуйте одну назву компанії всюди: на сайті, у соцмережах, каталогах, рахунках.
- Прямо скажіть, що ви робите, для кого і де, на головній сторінці та сторінці «Про нас», текстом, а не лише на зображеннях.
- Майте сторінку автора чи команди, щоб статті можна було пов'язати з реальними людьми й реальною експертизою.
- Переконайтеся, що ваші профілі в LinkedIn, GitHub, Google Business Profile і галузевих каталогах посилаються на сайт і описують вас однаково.

Для багатомовних сайтів потрібен ще один крок. Якщо ви публікуєте контент кількома мовами, правильно налаштуйте hreflang: кожна мовна версія вказує всі інші й саму себе, посилання взаємні, а кожна URL-адреса канонічна сама для себе, а не для англійської версії. Тоді асистент, що відповідає українською чи німецькою, знайде сторінку, написану цією мовою, замість того щоб перекладати вашу на льоту.

## Пишіть контент, який легко цитувати

Асистенти підсумовують фрагменти тексту. Зі сторінок, побудованих навколо чітких запитань із прямими відповідями, витягти суть легше, ніж із довгих розмитих вступів.

1. **Починайте з відповіді.** Одразу під кожним заголовком дайте відповідь в одному-двох реченнях, а далі — деталі.
2. **Пишіть змістовні заголовки.** «Скільки триває міграція на WordPress?» працює краще, ніж «Наш підхід».
3. **Будьте конкретними.** Кроки, компроміси, визначення й приклади цитувати корисніше, ніж загальні твердження.
4. **Оновлюйте факти.** Показуйте дати публікації та оновлення, прибирайте застарілу інформацію.
5. **Розкривайте тему, а не лише ключове слово.** Одна ґрунтовна сторінка, що відповідає й на супутні запитання, краща за кілька поверхових.

Це також просто якісний текст для людей — найнадійніша ставка, коли алгоритми ранжування не публічні.

## llms.txt: необов'язковий експеримент

llms.txt — запропонована домовленість: Markdown-файл у корені сайту зі списком найважливіших сторінок і короткими описами, призначений для мовних моделей. Додати його дешево і безпечно. Проте це пропозиція, а не стандарт, і великі AI-пошукові сервіси публічно не зобов'язувалися його читати. Google заявляв, що не використовує його. Розглядайте llms.txt як експеримент, а не важіль ранжування.

~~~markdown
# Example Studio

> Агенція веброзробки, що створює сайти й вебзастосунки для бізнесу в Європі та США.

## Послуги
- [Технічне SEO](https://example.com/services/technical-seo): аудити, Core Web Vitals, структуровані дані
- [Підтримка сайту](https://example.com/services/website-maintenance): оновлення, бекапи, виправлення
~~~

## Чекліст

- robots.txt дозволяє потрібних AI-краулерів для пошуку, а краулерів для навчання дозволено чи заблоковано свідомо
- Правила CDN і firewall не блокують цих краулерів
- Ключовий контент є в HTML, який віддає сервер
- Сайт підтверджено в Google Search Console і Bing Webmaster Tools, sitemap надіслано
- JSON-LD для організації, послуг, статей і хлібних крихт відповідає видимому контенту
- Назва й опис компанії однакові на сайті та в зовнішніх профілях
- Заголовки й абзаци починаються з відповіді, у статтях є дати
- На багатомовних сайтах правильно налаштовано hreflang
- llms.txt додано лише як недорогий експеримент

## З чого почати

Видимість в AI-пошуку поки що важко виміряти точно, тож почніть із того, що можна перевірити: доступ краулерів, HTML із сервера та структуровані дані. Саме це охоплює наша [оптимізація для AI-пошуку](/services/ai-search-optimization), яка спирається на аудит [технічного SEO](/services/technical-seo). Якщо хочете, щоб ми подивилися ваш сайт, [напишіть нам](/contact).`,
  },
};
