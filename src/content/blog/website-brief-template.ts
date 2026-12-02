import type { Post } from "../types";

export const post: Post = {
  slug: "website-brief-template",
  category: "business",
  date: "2026-11-27",
  services: ["corporate-websites", "figma-to-code"],
  en: {
    title: "How to write a website brief (with a copy-paste template)",
    description:
      "What to put in a website brief so agencies can give accurate estimates: goals, scope, content, design and integrations, plus a copy-paste template.",
    excerpt:
      "A good brief gets you accurate, comparable estimates and a realistic timeline. Here is what to include, a template you can copy, and the gaps that most often derail website projects.",
    body: `A good website brief answers six questions: why the site exists, who it is for, what it must contain, where the content comes from, which systems it connects to, and when it needs to go live. One or two pages is enough. Agencies don't need a long document; they need one without gaps, because every gap turns into an assumption, and assumptions are why estimates differ wildly and timelines slip.

Below is what to include, a template you can copy, and the gaps we see most often.

## What a brief is for

A brief has two jobs. First, it lets several agencies or developers price the same project, so you compare like with like. Second, it becomes the basis for the written scope, so everyone agrees on what "done" means before work starts.

That means a brief should describe outcomes and constraints, not implementation. "Visitors must be able to book a consultation in under a minute" is useful. "Use plugin X" is only useful if there is a real reason behind it, such as an existing license or a team already trained on it.

## What to include

### Business context and goals

Start with two or three sentences about the company and why you need a site now: a launch, a rebrand, a new market, an old site that no longer brings in leads. Then name one primary goal and how you will measure it: demo requests, calls booked, orders or newsletter sign-ups. A site that tries to optimize for everything optimizes for nothing.

### Audience and key actions

Describe who visits, what they need to find, and what you want them to do. If you sell to two very different audiences, say so: it often means separate landing pages or navigation paths, and that is scope.

### Scope: page templates and features

List page types rather than individual pages, and mark each feature as must-have or nice-to-have. Give every interactive part its own sentence: a calculator, a filter, a booking flow, a customer area. These are usually the largest line items, and the most likely to be misunderstood.

### Content and design

Say plainly what exists and what doesn't:

- **Copy:** ready, in progress, or still to be written? By whom?
- **Images and video:** your own photos, stock, or is a shoot needed?
- **Existing site:** is content migrating, and are there URLs with search traffic to preserve?
- **Design:** a finished Figma file, brand guidelines only, reference sites, or nothing yet?

If you have a Figma file, attach it to the brief. A file that covers mobile and desktop layouts and uses consistent components can be estimated precisely; here is how we approach [Figma to code](/services/figma-to-code) projects.

### Integrations and technical requirements

List every external system: CRM, email marketing, payments, booking, analytics, ERP, a custom API. For each one, note whether you have API documentation and a test account. Add the non-functional requirements here too: number of languages, speed targets, accessibility level, hosting constraints, who manages content after launch, and which CMS your team prefers, if any.

Specific targets beat adjectives. "Fast" means different things to different people; "passes Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1" doesn't.

### Timeline, budget and decision-making

Give a target launch date and say whether it is fixed (a trade show, a funding round, a seasonal campaign) or flexible. Share a budget range or ceiling if you can: it lets an agency propose the right scope instead of guessing. Finally, name the one person who approves design and content, and anyone else who needs to be consulted.

## Copy-paste website brief template

Copy this into a document and fill it in. Leave a field empty rather than guessing; an honest "don't know yet" is a useful answer.

~~~text
WEBSITE BRIEF

1. Company and context
   - Who you are and what you do, in 2-3 sentences:
   - Why a new site now:
   - Current site (URL), if any:

2. Goal
   - Primary goal and how we measure it:
   - Secondary goals:

3. Audience
   - Main audiences:
   - Top 3 things they need to find:
   - Main action we want them to take:

4. Scope
   - Page templates (home, service, case study, blog, contact...):
   - Interactive features (forms, calculator, booking, account...):
   - Must-have for launch:
   - Can wait for phase 2:

5. Content
   - Copy: ready / in progress / needs writing (by whom?):
   - Images and video: available / stock / shoot:
   - Content to migrate from the old site:
   - URLs with search traffic to keep:

6. Design
   - Figma file / brand guide / reference sites / none:
   - Sites you like, and why:

7. Integrations
   - System, purpose, API docs (yes/no), test account (yes/no):

8. Technical requirements
   - Languages now / within a year:
   - Preferred CMS and who edits content:
   - Speed, SEO and accessibility requirements:
   - Hosting and domain constraints:

9. Timeline and budget
   - Target launch date, fixed or flexible:
   - Budget range or ceiling:

10. People
   - Decision-maker:
   - Others to consult:
   - Support after launch: in-house / agency / not sure:
~~~

## Common gaps that blow up timelines

These are the omissions that most often turn a predictable project into one that keeps slipping.

1. **"Content will be ready by launch."** Building around placeholder text means reworking layouts when real copy arrives, longer or shorter than expected.
2. **Unknown integrations.** "It should connect to our CRM" without access, documentation or a named owner can block a whole milestone.
3. **Missing design states.** Mockups show the happy path. Error messages, empty states, loading states, long names and the mobile menu still need decisions.
4. **No owner for SEO during a redesign.** If the old site has search traffic, every changed URL needs a redirect. Forget this, and you can lose rankings that took years to build.
5. **Too many approvers.** Feedback from several people who haven't agreed among themselves multiplies review rounds.
6. **Scope described in adjectives.** "Modern", "clean" and "user-friendly" can't be estimated. Reference sites with notes on what you like about them can.
7. **The second language "later".** Adding languages after launch touches routing, templates and metadata. If it is likely, put it in the brief.

## What to leave out

A brief doesn't need a full technical specification, the text of every page or a chosen tech stack. Unless you have a hard constraint, let the agency propose the stack and explain the trade-offs; how they reason about it is part of what you are evaluating. Keep the brief short enough that people actually read it.

## Checklist

Before you send the brief, check that it:

- States one primary goal and how it is measured
- Lists page templates and features, split into must-have and phase 2
- Says honestly what content and design already exist
- Names every integration, with its documentation and access status
- Gives specific technical targets instead of adjectives
- Has a target date, a budget range and one decision-maker

Once you have a brief, we can turn it into a written scope, timeline and fixed price, usually after one short call. If you are planning a [corporate website](/services/corporate-websites) or have a Figma file ready to build, [send us your brief](/contact), even a half-finished one. We'll help you fill the gaps.`,
  },
  uk: {
    title: "Як написати бриф на сайт: шаблон, який можна скопіювати",
    description:
      "Що включити в бриф на розробку сайту, щоб отримати точні оцінки: цілі, обсяг, контент, дизайн, інтеграції. Плюс готовий шаблон для копіювання.",
    excerpt:
      "Хороший бриф дає точні й порівнянні оцінки та реалістичні терміни. Розповідаємо, що в нього включити, ділимося шаблоном і пояснюємо, які прогалини найчастіше зривають проєкти.",
    body: `Хороший бриф на сайт відповідає на шість питань: навіщо існує сайт, для кого він, що має містити, звідки береться контент, з якими системами він пов'язаний і коли має запрацювати. Вистачить однієї-двох сторінок. Агенціям не потрібен довгий документ — їм потрібен документ без прогалин. Кожна прогалина перетворюється на припущення, а через припущення оцінки разюче відрізняються, а терміни зсуваються.

Нижче — що включити в бриф, шаблон для копіювання і прогалини, які ми бачимо найчастіше.

## Навіщо потрібен бриф

У брифу два завдання. По-перше, він дає змогу кільком агенціям чи розробникам оцінити той самий проєкт, і ви порівнюєте порівнянне. По-друге, він стає основою письмового обсягу робіт, тож усі ще до старту погоджуються, що означає «готово».

Отже, бриф має описувати результати й обмеження, а не реалізацію. «Відвідувач має записатися на консультацію менш ніж за хвилину» — корисне формулювання. «Використати плагін X» корисне лише тоді, коли для цього є реальна причина, наприклад наявна ліцензія або команда, яка вже вміє з ним працювати.

## Що включити в бриф

### Контекст бізнесу і цілі

Почніть із двох-трьох речень про компанію і про те, чому сайт потрібен саме зараз: запуск, ребрендинг, вихід на новий ринок, старий сайт, який більше не приносить заявок. Потім назвіть одну головну ціль і спосіб її вимірювати: запити на демо, записи на дзвінок, замовлення чи підписки на розсилку. Сайт, який намагається оптимізуватися під усе одразу, не оптимізований ні під що.

### Аудиторія і ключові дії

Опишіть, хто приходить на сайт, що ці люди мають знайти і що ви хочете, щоб вони зробили. Якщо ви продаєте двом дуже різним аудиторіям, напишіть про це: часто це означає окремі лендинги або сценарії навігації, а отже — додатковий обсяг.

### Обсяг: шаблони сторінок і функції

Перелічуйте типи сторінок, а не окремі сторінки, і позначте кожну функцію як обов'язкову або бажану. Кожній інтерактивній частині присвятіть окреме речення: калькулятор, фільтр, бронювання, особистий кабінет. Зазвичай це найбільші статті витрат — і саме їх найлегше зрозуміти неправильно.

### Контент і дизайн

Прямо напишіть, що вже є, а чого немає:

- **Тексти:** готові, у процесі чи їх ще треба написати? Хто пише?
- **Зображення і відео:** власні фото, сток чи потрібна зйомка?
- **Наявний сайт:** чи переноситься контент і чи є URL із пошуковим трафіком, які треба зберегти?
- **Дизайн:** готовий файл у Figma, лише брендбук, сайти-референси чи поки нічого?

Якщо у вас є файл у Figma, додайте його до брифу. Файл із мобільними й десктопними макетами та узгодженими компонентами можна оцінити точно — ось як ми працюємо з проєктами [верстки з Figma](/services/figma-to-code).

### Інтеграції та технічні вимоги

Перелічіть усі зовнішні системи: CRM, email-маркетинг, платежі, бронювання, аналітику, ERP, власний API. Для кожної вкажіть, чи є документація API і тестовий акаунт. Сюди ж додайте нефункціональні вимоги: кількість мов, цілі за швидкістю, рівень доступності, обмеження хостингу, хто керуватиме контентом після запуску і якій CMS віддає перевагу ваша команда, якщо такі вподобання є.

Конкретні цілі кращі за прикметники. «Швидкий» кожен розуміє по-своєму, а «проходить Core Web Vitals: LCP ≤ 2,5 с, INP ≤ 200 мс, CLS ≤ 0,1» — однозначно.

### Терміни, бюджет і ухвалення рішень

Вкажіть бажану дату запуску і чи вона жорстка (виставка, інвестиційний раунд, сезонна кампанія), чи гнучка. Якщо можете, поділіться діапазоном або верхньою межею бюджету: так агенція запропонує відповідний обсяг замість того, щоб вгадувати. І нарешті, назвіть одну людину, яка затверджує дизайн і контент, а також тих, з ким іще треба консультуватися.

## Шаблон брифу на сайт для копіювання

Скопіюйте його в документ і заповніть. Краще залиште поле порожнім, ніж вгадувати: чесне «поки не знаємо» — теж корисна відповідь.

~~~text
БРИФ НА РОЗРОБКУ САЙТУ

1. Компанія і контекст
   - Хто ви і чим займаєтеся, 2-3 речення:
   - Чому новий сайт потрібен саме зараз:
   - Поточний сайт (URL), якщо є:

2. Ціль
   - Головна ціль і як її вимірюємо:
   - Додаткові цілі:

3. Аудиторія
   - Основні аудиторії:
   - Топ-3 речі, які вони мають знайти:
   - Головна дія, якої ми від них чекаємо:

4. Обсяг
   - Шаблони сторінок (головна, послуга, кейс, блог, контакти...):
   - Інтерактивні функції (форми, калькулятор, бронювання, кабінет...):
   - Обов'язково до запуску:
   - Може зачекати до другого етапу:

5. Контент
   - Тексти: готові / у процесі / треба написати (хто?):
   - Зображення і відео: є / сток / зйомка:
   - Контент для перенесення зі старого сайту:
   - URL із пошуковим трафіком, які треба зберегти:

6. Дизайн
   - Файл у Figma / брендбук / сайти-референси / немає:
   - Сайти, які вам подобаються, і чому:

7. Інтеграції
   - Система, призначення, документація API (так/ні), тестовий акаунт (так/ні):

8. Технічні вимоги
   - Мови зараз / протягом року:
   - Бажана CMS і хто редагуватиме контент:
   - Вимоги до швидкості, SEO та доступності:
   - Обмеження щодо хостингу і домену:

9. Терміни і бюджет
   - Бажана дата запуску, жорстка чи гнучка:
   - Діапазон або верхня межа бюджету:

10. Люди
   - Хто ухвалює рішення:
   - З ким ще консультуватися:
   - Підтримка після запуску: своя команда / агенція / ще не знаємо:
~~~

## Прогалини, які зривають терміни

Саме ці пропуски найчастіше перетворюють передбачуваний проєкт на такий, що постійно зсувається.

1. **«Контент буде готовий до запуску».** Якщо верстати під текст-заглушку, макети доведеться переробляти, коли надійдуть справжні тексти — довші чи коротші, ніж очікувалося.
2. **Невідомі інтеграції.** «Має підключатися до нашої CRM» без доступу, документації та відповідальної людини може заблокувати цілий етап.
3. **Відсутні стани в дизайні.** Макети показують ідеальний сценарій. Повідомлення про помилки, порожні стани, завантаження, довгі назви і мобільне меню все одно потребують рішень.
4. **Ніхто не відповідає за SEO під час редизайну.** Якщо старий сайт має пошуковий трафік, кожен змінений URL потребує редиректу. Забудете про це — і можете втратити позиції, які набиралися роками.
5. **Забагато людей, що погоджують.** Відгуки від кількох людей, які не домовилися між собою, множать кола правок.
6. **Обсяг описано прикметниками.** «Сучасний», «чистий» і «зручний» неможливо оцінити. А сайти-референси з коментарями, що саме вам у них подобається, — можна.
7. **Друга мова «потім».** Додавання мов після запуску зачіпає маршрутизацію, шаблони й метадані. Якщо це ймовірно, впишіть у бриф.

## Чого в брифі не потрібно

Брифу не потрібні повне технічне завдання, тексти кожної сторінки чи обраний стек. Якщо у вас немає жорсткого обмеження, дайте агенції запропонувати стек і пояснити компроміси: те, як вона міркує, — теж частина того, що ви оцінюєте. Тримайте бриф достатньо коротким, щоб його справді прочитали.

## Чеклист

Перш ніж надіслати бриф, перевірте, що в ньому:

- Є одна головна ціль і спосіб її вимірювати
- Перелічено шаблони сторінок і функції з поділом на обов'язкові та другий етап
- Чесно сказано, які контент і дизайн уже є
- Названо всі інтеграції зі статусом документації та доступів
- Замість прикметників — конкретні технічні цілі
- Є бажана дата, діапазон бюджету й одна людина, що ухвалює рішення

Маючи бриф, ми перетворимо його на письмовий обсяг робіт, терміни й фіксовану ціну — зазвичай після одного короткого дзвінка. Якщо ви плануєте [корпоративний сайт](/services/corporate-websites) або маєте готовий файл у Figma, [надішліть нам свій бриф](/contact) — навіть недописаний. Допоможемо заповнити прогалини.`,
  },
};
