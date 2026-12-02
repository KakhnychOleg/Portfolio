import type { Post } from "../types";

export const post: Post = {
  slug: "multilingual-website-hreflang",
  category: "development",
  date: "2026-11-27",
  services: ["multilingual-websites", "technical-seo"],
  en: {
    title: "Multilingual websites: URL structure, hreflang and x-default",
    description:
      "How to build a multilingual website that ranks in every language: subfolders vs domains, hreflang and x-default, language switcher UX and common mistakes.",
    excerpt:
      "Every language needs its own URL, hreflang that points both ways and content written for its readers. A practical guide to URL structure, hreflang, x-default, language switchers and translation.",
    body: `A multilingual website works when three things are true: every language version has its own crawlable URL, the versions point at each other with hreflang, and each page is actually written for the people reading it. Almost every problem we fix on multilingual sites comes from skipping one of those three. Here is how to get each part right.

## Pick a URL structure before you build anything

Each language needs its own URL. If English and German share one address and the content switches by cookie, browser setting or JavaScript, search engines will usually index only one version. Crawlers generally don't keep cookies or send varied language headers, so the other languages may never be seen.

There are three structures that work:

- **Subfolders**: \`example.com/en/\`, \`example.com/de/\`. One domain, one hosting setup, and every language benefits from the same domain's reputation. This is the right default for most businesses.
- **Subdomains**: \`de.example.com\`. Works fine, but each subdomain tends to become a separate thing in analytics, hosting and link building. Useful when a language version is run by a different team or on a different stack.
- **Country-code domains**: \`example.de\`, \`example.ch\`. The clearest signal that a site targets one country, but every domain is a separate property to buy, renew, secure and build links for. Worth it only when the country businesses are genuinely separate.

Avoid URL parameters such as \`?lang=de\`. Google's own documentation on multi-regional sites lists them as not recommended.

### Language or language plus region?

If you serve the same German text to everyone, use \`/de/\`. Add regions (\`/de-ch/\`, \`/de-de/\`) only when something real differs: prices, currency, legal text, delivery. Two regional versions with identical content are just duplicates you have to maintain.

### The URL segment is yours, the hreflang code is not

You can name the folder whatever your audience expects. A Ukrainian version at \`/ua/\` is perfectly fine for users. But the hreflang value must be a valid code: \`uk\` is the ISO 639-1 code for the Ukrainian language, while \`UA\` is the country code for Ukraine. \`hreflang="ua"\` is invalid and will be ignored.

## How hreflang works

hreflang tells search engines: "this page has equivalents in these languages, show the right one to the right user." It isn't a ranking boost by itself. It helps the search engine show the German page to a German-speaking searcher instead of the English one.

The rules that matter:

1. **Every version lists all versions, including itself.** The German page links to English, German and every other language.
2. **Links must be reciprocal.** If the English page points to the German one, the German page must point back. Annotations without return links can be ignored.
3. **Use valid codes.** An ISO 639-1 language code, optionally followed by an ISO 3166-1 Alpha 2 region: \`de\`, \`de-CH\`, \`en-GB\`. A region on its own is invalid, and so is \`en-UK\` (the code for the United Kingdom is \`GB\`).
4. **Use absolute URLs**, including \`https://\`.
5. **Point only to indexable pages** that return 200: no redirects, no \`noindex\`, no 404s.

A complete set for one page looks like this:

~~~html
<link rel="alternate" hreflang="en" href="https://example.com/en/pricing/" />
<link rel="alternate" hreflang="de" href="https://example.com/de/preise/" />
<link rel="alternate" hreflang="uk" href="https://example.com/ua/tsiny/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/en/pricing/" />
~~~

The same four lines go on all three pages.

### Where to put the annotations

Google accepts hreflang in three places: \`<link>\` tags in the \`<head>\`, an HTTP \`Link\` header (useful for PDFs), or the XML sitemap. Pick one method. Mixing them makes errors much harder to track down. For large sites, the sitemap is often the easiest to generate and audit.

### hreflang in Next.js

With the App Router, the Metadata API renders the tags for you:

~~~ts
const urls = {
  en: "https://example.com/en/pricing",
  de: "https://example.com/de/preise",
  uk: "https://example.com/ua/tsiny",
};

export async function generateMetadata({ params }) {
  const { locale } = await params; // "en" | "de" | "uk"
  return {
    alternates: {
      canonical: urls[locale],
      languages: { ...urls, "x-default": urls.en },
    },
  };
}
~~~

Keep the URL map in one place, ideally generated from your routes or CMS, so a new page can't ship without its alternates.

### Canonical and hreflang together

Each language page should be canonical to itself. A very common mistake is setting the canonical of \`/de/\` to the English page. That tells Google the German page is a duplicate, and it may drop the German version from results entirely, hreflang or not.

## x-default: the fallback

\`x-default\` tells search engines which URL to show when none of the listed languages matches the searcher. Usually that's the English version or a language selection page. Use one \`x-default\` per set, and include it in the annotations on every page of the set. It's optional, but it removes guesswork for users you didn't plan for.

## Language switcher UX

The switcher is where users notice whether a multilingual site was built carefully.

- **Write language names in their own language**: "Deutsch", "Français", "Українська". A German speaker shouldn't have to find "German" in English.
- **Don't use flags for languages.** Flags stand for countries. Spanish is spoken in many countries, and Switzerland has four national languages.
- **Switch to the same page, not the homepage.** A user reading the pricing page in English should land on the German pricing page. If a translation doesn't exist, say so and offer the closest equivalent.
- **Use real links.** Each option should be a plain \`<a href>\` to the other version, so both users and crawlers can follow it.
- **Don't auto-redirect by IP or browser language.** Google advises against it because it can stop users and crawlers from reaching every version. Suggest a language with a dismissible banner instead, and remember an explicit choice.
- **Set \`<html lang>\` correctly.** Google says it detects language from visible content and ignores the \`lang\` attribute, but screen readers, browser translation and hyphenation rely on it.

## A translation workflow that holds up

Good multilingual sites are localized, not just translated. A workflow that scales:

1. **Approve the source content first.** Translating drafts doubles the cost of every edit.
2. **Do keyword research per language.** People in different markets search with different words, and a literal translation of your main keyword may be something nobody types.
3. **Translate everything a user or crawler sees**: URL slugs, titles and meta descriptions, image alt text, form errors, emails, cookie banners and legal pages. Format dates, numbers and currencies for each locale.
4. **Have a native speaker review every page.** Machine translation is a reasonable first draft, but Google's spam policies treat automatically translated text published without human review as low-value content.
5. **Make missing translations fail loudly.** In a TypeScript codebase, typing every dictionary against the source language turns a forgotten key into a build error:

~~~ts
import { en } from "./en";

export const de: typeof en = {
  nav: { pricing: "Preise", contact: "Kontakt" },
  // a missing key here is a compile error, not a blank button in production
};
~~~

6. **Assign an owner per language** so updates to one version reach the others.

## Common mistakes we see

- hreflang pointing to redirected, \`noindex\` or 404 URLs.
- Missing return links, usually because one language was added later.
- Invalid codes: \`en-UK\`, \`ua\`, \`jp\` (Japanese is \`ja\`), \`cz\` (Czech is \`cs\`).
- Canonicals pointing from one language to another.
- hreflang only on the homepage while inner pages have none.
- An XML sitemap that lists only the default language.
- Translated body text with untranslated titles, meta descriptions and slugs.
- Half-translated pages, with English navigation around German content.
- A JavaScript-only switcher with no real links.

Most of these are invisible to the site owner and only show up in Google Search Console or a crawl. That's why a [technical SEO audit](/services/technical-seo) of a multilingual site always starts with the hreflang and canonical map.

## Checklist

- One URL per language, in subfolders unless you have a strong reason otherwise.
- Valid hreflang codes, self-referencing and reciprocal, on every page.
- One \`x-default\` per set.
- Self-referencing canonicals in every language.
- A switcher with real links that keeps the user on the same page.
- No automatic redirects by IP or browser language.
- Localized slugs, meta tags and keywords, reviewed by a native speaker.
- A build or CMS check that catches missing translations.

If you're planning a new site in several languages or your existing one isn't ranking outside its main market, we can help. See how we approach [multilingual website development](/services/multilingual-websites), or [get in touch](/contact) and tell us which languages and markets you need.`,
  },
  uk: {
    title: "Багатомовний сайт: структура URL, hreflang і x-default",
    description:
      "Як зробити багатомовний сайт, що ранжується кожною мовою: підпапки чи домени, hreflang і x-default, перемикач мов і типові помилки.",
    excerpt:
      "Кожній мові потрібна власна URL-адреса, взаємний hreflang і тексти, написані для своїх читачів. Практичний посібник зі структури URL, hreflang, x-default, перемикача мов і перекладу.",
    body: `Багатомовний сайт працює, коли виконано три умови: кожна мовна версія має власну URL-адресу, доступну для сканування, версії посилаються одна на одну через hreflang, а кожна сторінка справді написана для тих, хто її читає. Майже всі проблеми, які ми виправляємо на багатомовних сайтах, виникають через те, що одну з цих умов пропустили. Розберімо, як зробити кожну частину правильно.

## Оберіть структуру URL ще до розробки

Кожній мові потрібна власна URL-адреса. Якщо англійська й німецька версії живуть за однією адресою, а контент перемикається через cookie, налаштування браузера чи JavaScript, пошукові системи зазвичай індексують лише одну версію. Пошукові роботи здебільшого не зберігають cookie і не змінюють мовні заголовки запитів, тож інші мови можуть так і лишитися непоміченими.

Робочих варіантів три:

- **Підпапки**: \`example.com/en/\`, \`example.com/de/\`. Один домен, один хостинг, і всі мови користуються репутацією того самого домену. Для більшості бізнесів це правильний вибір за замовчуванням.
- **Піддомени**: \`de.example.com\`. Цілком робочий варіант, але кожен піддомен поступово стає окремим сайтом в аналітиці, на хостингу та в лінкбілдингу. Має сенс, коли мовну версію веде інша команда або вона працює на іншому стеку.
- **Домени країн**: \`example.de\`, \`example.ch\`. Найчіткіший сигнал, що сайт орієнтований на одну країну, але кожен домен треба окремо купити, продовжувати, захищати й нарощувати на нього посилання. Варто того лише тоді, коли бізнес у різних країнах справді окремий.

Уникайте URL-параметрів на кшталт \`?lang=de\`. Сама документація Google щодо мультирегіональних сайтів їх не рекомендує.

### Лише мова чи мова й регіон?

Якщо ви показуєте всім той самий німецький текст, використовуйте \`/de/\`. Регіони (\`/de-ch/\`, \`/de-de/\`) додавайте лише тоді, коли щось справді відрізняється: ціни, валюта, юридичні тексти, доставка. Дві регіональні версії з однаковим контентом — це просто дублікати, які доведеться підтримувати.

### Назву папки обираєте ви, код hreflang — ні

Папку можна назвати так, як звично вашій аудиторії. Українська версія за адресою \`/ua/\` — цілком нормальний варіант для користувачів. Але значення hreflang має бути коректним кодом: \`uk\` — це код української мови за ISO 639-1, а \`UA\` — код країни Україна. \`hreflang="ua"\` — некоректне значення, і його буде проігноровано.

## Як працює hreflang

hreflang повідомляє пошуковій системі: «у цієї сторінки є відповідники такими мовами, показуйте кожному користувачеві потрібний». Сам по собі він не підвищує позицій. Він допомагає пошуковику показати німецькомовному користувачеві німецьку сторінку, а не англійську.

Правила, які мають значення:

1. **Кожна версія перелічує всі версії, включно із собою.** Німецька сторінка посилається на англійську, німецьку та всі інші мовні версії.
2. **Посилання мають бути взаємними.** Якщо англійська сторінка вказує на німецьку, німецька має вказувати назад. Анотації без зворотного зв'язку можуть ігноруватися.
3. **Використовуйте коректні коди.** Код мови за ISO 639-1, за потреби — з кодом регіону за ISO 3166-1 Alpha 2: \`de\`, \`de-CH\`, \`en-GB\`. Сам лише регіон — некоректне значення, як і \`en-UK\` (код Великої Британії — \`GB\`).
4. **Вказуйте абсолютні URL**, разом із \`https://\`.
5. **Посилайтеся лише на сторінки, доступні для індексації**, які повертають 200: жодних редиректів, \`noindex\` чи 404.

Повний набір для однієї сторінки виглядає так:

~~~html
<link rel="alternate" hreflang="en" href="https://example.com/en/pricing/" />
<link rel="alternate" hreflang="de" href="https://example.com/de/preise/" />
<link rel="alternate" hreflang="uk" href="https://example.com/ua/tsiny/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/en/pricing/" />
~~~

Ці самі чотири рядки розміщуються на всіх трьох сторінках.

### Де розміщувати анотації

Google приймає hreflang у трьох місцях: теги \`<link>\` у \`<head>\`, HTTP-заголовок \`Link\` (зручно для PDF) або XML-sitemap. Оберіть один спосіб. Якщо їх змішувати, помилки шукати набагато важче. Для великих сайтів найпростіше генерувати й перевіряти sitemap.

### hreflang у Next.js

В App Router теги за вас згенерує Metadata API:

~~~ts
const urls = {
  en: "https://example.com/en/pricing",
  de: "https://example.com/de/preise",
  uk: "https://example.com/ua/tsiny",
};

export async function generateMetadata({ params }) {
  const { locale } = await params; // "en" | "de" | "uk"
  return {
    alternates: {
      canonical: urls[locale],
      languages: { ...urls, "x-default": urls.en },
    },
  };
}
~~~

Тримайте карту URL в одному місці, а краще генеруйте її з маршрутів чи CMS, щоб нова сторінка не могла вийти без альтернативних версій.

### Canonical і hreflang разом

Кожна мовна сторінка має бути canonical сама для себе. Дуже поширена помилка — canonical сторінки \`/de/\` вказує на англійську. Так ви кажете Google, що німецька сторінка є дублікатом, і він може взагалі прибрати німецьку версію з видачі, попри hreflang.

## x-default: запасний варіант

\`x-default\` підказує пошуковій системі, яку URL показати, якщо жодна з перелічених мов не підходить користувачеві. Зазвичай це англійська версія або сторінка вибору мови. Використовуйте один \`x-default\` на набір і додавайте його до анотацій на кожній сторінці набору. Він необов'язковий, але знімає здогадки щодо аудиторії, яку ви не передбачили.

## UX перемикача мов

Саме на перемикачі користувачі помічають, чи багатомовний сайт зробили ретельно.

- **Пишіть назви мов їхньою ж мовою**: «Deutsch», «Français», «English». Німецькомовному користувачеві не варто шукати слово «Німецька» українською.
- **Не використовуйте прапори для мов.** Прапор означає країну. Іспанською говорять у багатьох країнах, а у Швейцарії чотири державні мови.
- **Перемикайте на ту саму сторінку, а не на головну.** Користувач, який читає сторінку цін англійською, має потрапити на сторінку цін німецькою. Якщо перекладу немає, скажіть про це й запропонуйте найближчий відповідник.
- **Використовуйте справжні посилання.** Кожен варіант має бути звичайним \`<a href>\` на іншу версію, щоб за ним могли перейти і люди, і пошукові роботи.
- **Не робіть автоматичних редиректів за IP чи мовою браузера.** Google не радить так робити, бо це може завадити користувачам і роботам дістатися до всіх версій. Краще запропонуйте мову в банері, який можна закрити, і запам'ятайте явний вибір користувача.
- **Правильно вказуйте \`<html lang>\`.** Google каже, що визначає мову за видимим контентом і не враховує атрибут \`lang\`, але на нього спираються скрінрідери, вбудований переклад браузера та перенесення слів.

## Процес перекладу, який витримує навантаження

Хороші багатомовні сайти локалізують, а не просто перекладають. Процес, що масштабується:

1. **Спершу затвердьте текст мовою оригіналу.** Переклад чернеток подвоює вартість кожної правки.
2. **Підбирайте ключові слова для кожної мови окремо.** На різних ринках люди шукають різними словами, і дослівний переклад вашого головного запиту може виявитися фразою, яку ніхто не вводить.
3. **Перекладайте все, що бачить користувач чи пошуковий робот**: slug в URL, title та meta description, alt-тексти зображень, помилки у формах, листи, cookie-банери та юридичні сторінки. Форматуйте дати, числа й валюти відповідно до кожної локалі.
4. **Кожну сторінку має вичитати носій мови.** Машинний переклад годиться як перша чернетка, але політики Google щодо спаму вважають автоматично перекладений текст, опублікований без перевірки людиною, малоцінним контентом.
5. **Зробіть так, щоб відсутній переклад одразу було видно.** У проєкті на TypeScript достатньо типізувати кожен словник за мовою оригіналу, і забутий ключ стане помилкою збірки:

~~~ts
import { en } from "./en";

export const de: typeof en = {
  nav: { pricing: "Preise", contact: "Kontakt" },
  // пропущений ключ тут — помилка компіляції, а не порожня кнопка на продакшені
};
~~~

6. **Призначте відповідального за кожну мову**, щоб оновлення однієї версії доходили до інших.

## Типові помилки, які ми бачимо

- hreflang веде на URL із редиректом, \`noindex\` або 404.
- Немає зворотних посилань, зазвичай тому, що одну з мов додали пізніше.
- Некоректні коди: \`en-UK\`, \`ua\`, \`jp\` (японська — \`ja\`), \`cz\` (чеська — \`cs\`).
- Canonical вказує з однієї мовної версії на іншу.
- hreflang є лише на головній, а на внутрішніх сторінках його немає.
- XML-sitemap містить лише мову за замовчуванням.
- Основний текст перекладено, а title, meta description і slug — ні.
- Напівперекладені сторінки: англійська навігація навколо німецького тексту.
- Перемикач лише на JavaScript, без справжніх посилань.

Більшість цих помилок власник сайту не помічає: їх видно лише в Google Search Console або під час сканування сайту. Тому [технічний SEO-аудит](/services/technical-seo) багатомовного сайту ми завжди починаємо з карти hreflang і canonical.

## Чекліст

- Окрема URL для кожної мови, у підпапках, якщо немає вагомих причин робити інакше.
- Коректні коди hreflang, із посиланням на себе та взаємні, на кожній сторінці.
- Один \`x-default\` на набір.
- Canonical на себе в кожній мовній версії.
- Перемикач зі справжніми посиланнями, який лишає користувача на тій самій сторінці.
- Жодних автоматичних редиректів за IP чи мовою браузера.
- Локалізовані slug, meta-теги та ключові слова, вичитані носієм мови.
- Перевірка в коді чи CMS, яка ловить відсутні переклади.

Якщо ви плануєте новий сайт кількома мовами або ваш поточний сайт не ранжується за межами основного ринку, ми допоможемо. Подивіться, як ми підходимо до [розробки багатомовних сайтів](/services/multilingual-websites), або [напишіть нам](/contact) і розкажіть, які мови й ринки вам потрібні.`,
  },
};
