import type { Post } from "../types";

export const post: Post = {
  slug: "website-takeover-checklist",
  category: "development",
  date: "2026-11-27",
  services: ["project-takeover", "bug-fixing", "website-maintenance"],
  en: {
    title: "Taking over a website from another developer: a checklist",
    description:
      "Taking over a website from another developer? Secure access and ownership, back everything up, audit code and hosting, then fix things without downtime.",
    excerpt:
      "Your developer left and the site is still running, for now. Here is the order we follow: lock down access and ownership, take backups, audit code and hosting, ship safe first fixes and write things down.",
    body: `When a website changes hands, the order of work matters more than speed. Secure access and ownership first, take full backups second, audit third, and only then start fixing things. Most takeover disasters happen when someone edits production on day one, before anyone knows how to roll back.

Below is the checklist we use when we take over WordPress, React and Next.js projects built by other developers. It works whether the previous developer is cooperative, slow to respond or gone.

## 1. Secure access and ownership

Before touching code, make sure the business, not a person, owns every account the site depends on. Ask for admin access, then move ownership or billing to a company email you control.

- **Domain registrar.** Who is the registrant? Is the domain locked, and does auto-renew charge a card the business owns? Losing the domain is the one problem no developer can fix.
- **DNS.** Where are the nameservers: registrar, Cloudflare, the hosting provider? Export the full zone, including MX, SPF, DKIM and DMARC records, because email often breaks first.
- **Hosting and server.** Control panel login, SSH or SFTP keys, database credentials, and the cloud account that pays for it all.
- **Code repository.** GitHub, GitLab or Bitbucket. If there is no repository, that is your first finding.
- **CMS admin.** WordPress, Payload or another CMS: create your own administrator account rather than sharing the old one.
- **Third-party services.** Google Search Console, Analytics and Tag Manager, payment providers, email delivery, CDN, form tools, premium plugin and theme licenses.

Then rotate credentials. Change passwords, revoke the previous developer's SSH keys and API tokens, and remove accounts nobody can explain. Do this politely and in writing, and keep the old developer's admin role until the handover is confirmed if they are still helping.

## 2. Back up everything before changing anything

A backup you have not restored is a hope, not a backup. Take a full copy of the files and the database, store it outside the current server, and test that it actually restores on a staging environment.

For a typical WordPress site with SSH access, a first snapshot can be as simple as:

~~~bash
# Database export with WP-CLI
wp db export backup-$(date +%F).sql

# Files, excluding cache folders
tar --exclude='wp-content/cache' -czf site-$(date +%F).tar.gz public_html/
~~~

For a JavaScript app, back up the repository with all branches and tags, the production environment variables (stored securely, never in a chat), the database and any uploaded media in object storage. Hosting-level automatic backups are useful, but they live in the same account you are still getting control of, so keep your own copy too.

## 3. Audit the code and hosting

With access and backups in place, find out what you actually inherited. The goal is a written picture of the project, not a verdict on the previous developer.

### Code

- Does the code in the repository match what runs in production? Compare files or deploy the repository to staging and look for differences.
- Framework, runtime and dependency versions. Run \`npm outdated\` or check plugin and theme updates in WordPress. Note anything past end of life.
- Known vulnerabilities: \`npm audit\`, security advisories for installed plugins, abandoned plugins with no updates in years.
- Customizations made directly in a parent theme or in plugin files. They will be wiped by the next update.
- Hardcoded secrets, API keys in the frontend bundle, debug mode left on.

### Hosting and deployment

- How is the site deployed? A CI pipeline, a manual upload over FTP, or edits straight on the server?
- PHP or Node.js version, server resources, SSL certificate renewal, cron jobs.
- Error logs. A week of logs usually tells you more than a day of reading code.
- Email delivery: do contact forms actually send, and from which service?

### Performance and SEO baseline

Record the current state so you can prove later that nothing got worse. Run Lighthouse on key templates and check Core Web Vitals in Search Console. Google considers a page good when LCP is 2.5 s or less, INP is 200 ms or less and CLS is 0.1 or less. Export the list of indexed URLs, redirects and top landing pages too. If you ever change URLs, this list is what protects your traffic.

## 4. Ship safe first fixes

Resist the urge to rewrite. In the first weeks, fix what is broken or risky and leave working features alone. A sensible order:

1. **Security.** Patch vulnerable plugins or packages, remove unused admin users, enable two-factor authentication.
2. **Broken business flows.** Forms that do not send, checkout errors, missing tracking. These cost money every day.
3. **Visible bugs.** Layout issues on mobile, broken links, console errors.
4. **Stability.** Automated backups, uptime monitoring and error logging, the groundwork for ongoing [website maintenance](/services/website-maintenance).

Every change goes through staging first, then production, with the backup from step 2 as the fallback. If there is no staging environment, creating one is a first fix in its own right.

## 5. Avoid downtime during the handover

Downtime during a takeover usually comes from three places: DNS, hosting moves and updates applied straight to production. Plan for each.

- **DNS changes.** Lower the TTL on the records you will change a day or two in advance, so a switch propagates quickly and can be reversed quickly. Copy every existing record, especially email ones, before moving nameservers.
- **Hosting moves.** Build the site on the new server, test it through a hosts file entry or a temporary URL, freeze content edits for the cutover window, then switch DNS. Keep the old server running until traffic has fully moved.
- **Updates.** Update a copy on staging, test the key pages and flows, then repeat on production during a low-traffic window.
- **Platform migrations.** If the takeover includes moving to a new CMS, map every old URL to a new one with 301 redirects. Our Wix-to-WordPress migration for Venus Med Clinic was done this way, with its SEO content preserved.

## 6. Write the documentation nobody left you

The best gift to your future self, or the next developer, is a short handover document. It does not need to be long, it needs to be current:

- where everything is hosted and who owns each account (no passwords in the document; use a password manager);
- how to run the project locally and how to deploy;
- environment variables and what each one does;
- custom plugins, integrations and scheduled jobs;
- known issues and the decisions behind unusual code.

Keep it in the repository as a README so it changes together with the code.

## Checklist

- Domain, DNS, hosting, repository and CMS accounts owned by the business
- Credentials rotated, old keys and unknown users removed
- Full backup taken off-server and restored successfully on staging
- Code, dependencies, hosting and logs audited, findings written down
- Performance and SEO baseline recorded
- Security and broken business flows fixed first, through staging
- DNS TTL lowered and records copied before any switch
- README with hosting, deployment and known issues in the repository

## Need a hand with a handover?

If you have inherited a site and are not sure what you are looking at, we can run this process for you: an audit with a written report, a prioritized fix list and a safe handover with no downtime. See how our [project takeover](/services/project-takeover) work is organized, or [tell us about your site](/contact) and we will start with access and backups.`,
  },
  uk: {
    title: "Як прийняти сайт від іншого розробника: чекліст",
    description:
      "Приймаєте сайт від іншого розробника? Заберіть доступи й права власності, зробіть бекапи, проведіть аудит коду та хостингу і виправляйте без простою.",
    excerpt:
      "Розробник пішов, а сайт поки працює. Ось порядок, якого ми дотримуємося: доступи й права власності, резервні копії, аудит коду та хостингу, безпечні перші виправлення і документація.",
    body: `Коли сайт переходить до нового розробника, порядок дій важливіший за швидкість. Спочатку заберіть доступи й права власності, потім зробіть повні резервні копії, далі проведіть аудит і лише після цього беріться за виправлення. Більшість проблем під час передачі трапляється тоді, коли хтось редагує production у перший же день, ще не знаючи, як відкотити зміни.

Нижче чекліст, за яким ми приймаємо проєкти на WordPress, React і Next.js, створені іншими розробниками. Він працює незалежно від того, чи попередній розробник охоче допомагає, відповідає раз на тиждень, чи взагалі зник.

## 1. Заберіть доступи й права власності

Перш ніж торкатися коду, переконайтеся, що кожним акаунтом, від якого залежить сайт, володіє компанія, а не конкретна людина. Попросіть адміністраторський доступ, а потім переведіть власність або оплату на корпоративну пошту, яку контролюєте ви.

- **Реєстратор домену.** Хто власник домену? Чи заблоковано його від перенесення, і чи списується автопродовження з картки компанії? Втрата домену — єдина проблема, яку не виправить жоден розробник.
- **DNS.** Де nameservers: у реєстратора, у Cloudflare, у хостинг-провайдера? Експортуйте всю зону, разом із записами MX, SPF, DKIM і DMARC, бо пошта зазвичай ламається першою.
- **Хостинг і сервер.** Вхід у панель керування, ключі SSH або SFTP, доступи до бази даних і хмарний акаунт, який усе це оплачує.
- **Репозиторій коду.** GitHub, GitLab чи Bitbucket. Якщо репозиторію немає, це ваша перша знахідка.
- **Адмінка CMS.** WordPress, Payload чи інша CMS: створіть власний обліковий запис адміністратора замість спільного старого.
- **Сторонні сервіси.** Google Search Console, Analytics і Tag Manager, платіжні системи, сервіс розсилки листів, CDN, інструменти для форм, ліцензії на платні плагіни й теми.

Далі змініть облікові дані. Оновіть паролі, відкличте SSH-ключі та API-токени попереднього розробника, видаліть акаунти, походження яких ніхто не може пояснити. Робіть це ввічливо й письмово, а якщо попередній розробник ще допомагає, залиште йому права адміністратора до підтвердження передачі.

## 2. Зробіть бекап до будь-яких змін

Резервна копія, яку ви жодного разу не відновлювали, — це надія, а не бекап. Зробіть повну копію файлів і бази даних, збережіть її поза поточним сервером і перевірте, що вона справді розгортається на staging-середовищі.

Для типового сайту на WordPress із доступом по SSH перший знімок може виглядати так:

~~~bash
# Експорт бази даних через WP-CLI
wp db export backup-$(date +%F).sql

# Файли без папок кешу
tar --exclude='wp-content/cache' -czf site-$(date +%F).tar.gz public_html/
~~~

Для JavaScript-застосунку збережіть репозиторій з усіма гілками й тегами, змінні оточення production (у захищеному місці, ніколи не в чаті), базу даних і завантажені медіафайли з об'єктного сховища. Автоматичні бекапи хостингу корисні, але вони лежать у тому самому акаунті, контроль над яким ви ще тільки отримуєте, тож тримайте й власну копію.

## 3. Проведіть аудит коду та хостингу

Коли доступи й бекапи на місці, з'ясуйте, що саме вам дісталося. Мета — письмова картина проєкту, а не вирок попередньому розробнику.

### Код

- Чи збігається код у репозиторії з тим, що працює на production? Порівняйте файли або розгорніть репозиторій на staging і пошукайте відмінності.
- Версії фреймворку, середовища виконання і залежностей. Запустіть \`npm outdated\` або перевірте оновлення плагінів і тем у WordPress. Позначте все, що вже не підтримується.
- Відомі вразливості: \`npm audit\`, повідомлення безпеки для встановлених плагінів, покинуті плагіни, які роками не оновлювалися.
- Правки, внесені безпосередньо в батьківську тему чи файли плагінів. Наступне оновлення їх зітре.
- Захардкоджені секрети, API-ключі у фронтенд-бандлі, увімкнений режим налагодження.

### Хостинг і розгортання

- Як сайт розгортається? Через CI-пайплайн, ручне завантаження по FTP чи правками просто на сервері?
- Версія PHP або Node.js, ресурси сервера, продовження SSL-сертифіката, cron-завдання.
- Журнали помилок. Тиждень логів зазвичай розповідає більше, ніж день читання коду.
- Доставка пошти: чи справді надсилаються контактні форми і через який сервіс?

### Базові показники швидкості та SEO

Зафіксуйте поточний стан, щоб згодом довести, що нічого не погіршилося. Запустіть Lighthouse на ключових шаблонах і перевірте Core Web Vitals у Search Console. Google вважає сторінку доброю, коли LCP не перевищує 2,5 с, INP — 200 мс, а CLS — 0,1. Також експортуйте список проіндексованих URL, редиректів і головних вхідних сторінок. Якщо колись доведеться змінювати адреси, саме цей список захистить ваш трафік.

## 4. Перші виправлення — безпечні

Утримайтеся від бажання все переписати. У перші тижні виправляйте зламане й ризиковане, а робочі функції не чіпайте. Розумна послідовність:

1. **Безпека.** Оновіть вразливі плагіни чи пакети, видаліть зайвих адміністраторів, увімкніть двофакторну автентифікацію.
2. **Зламані бізнес-процеси.** Форми, які не надсилаються, помилки в оформленні замовлення, відсутня аналітика. Вони щодня коштують грошей.
3. **Помітні баги.** Поламана верстка на мобільних, биті посилання, помилки в консолі.
4. **Стабільність.** Автоматичні бекапи, моніторинг доступності й логування помилок — основа для регулярної [підтримки сайту](/services/website-maintenance).

Кожна зміна спершу проходить staging, потім production, а бекап із кроку 2 слугує запасним варіантом. Якщо staging-середовища немає, його створення — повноцінне перше виправлення.

## 5. Передача без простою

Простій під час передачі зазвичай виникає з трьох причин: DNS, переїзд хостингу й оновлення одразу на production. Підготуйтеся до кожної.

- **Зміни DNS.** За день-два знизьте TTL для записів, які змінюватимете, щоб перемикання швидко поширилося і так само швидко відкотилося. Перед зміною nameservers скопіюйте всі наявні записи, особливо поштові.
- **Переїзд хостингу.** Розгорніть сайт на новому сервері, протестуйте його через запис у файлі hosts або тимчасову адресу, заморозьте редагування контенту на час перемикання, а тоді змініть DNS. Не вимикайте старий сервер, доки весь трафік не перейде.
- **Оновлення.** Оновіть копію на staging, перевірте ключові сторінки й сценарії, потім повторіть на production у години мінімального трафіку.
- **Міграція платформи.** Якщо передача включає перехід на нову CMS, зіставте кожну стару URL-адресу з новою через 301-редиректи. Саме так ми переносили з Wix на WordPress сайт Venus Med Clinic, зберігши SEO-контент.

## 6. Напишіть документацію, якої вам не залишили

Найкращий подарунок собі в майбутньому чи наступному розробнику — короткий документ передачі. Він не мусить бути довгим, він мусить бути актуальним:

- де все розміщено і хто володіє кожним акаунтом (без паролів у документі, для них є менеджер паролів);
- як запустити проєкт локально і як його розгорнути;
- змінні оточення та призначення кожної;
- власні плагіни, інтеграції та заплановані завдання;
- відомі проблеми й рішення, що стоять за незвичним кодом.

Тримайте його в репозиторії як README, щоб він змінювався разом із кодом.

## Чекліст

- Домен, DNS, хостинг, репозиторій і акаунти CMS належать компанії
- Облікові дані змінено, старі ключі й невідомих користувачів видалено
- Повний бекап збережено поза сервером і успішно відновлено на staging
- Код, залежності, хостинг і логи перевірено, висновки записано
- Базові показники швидкості та SEO зафіксовано
- Безпеку й зламані бізнес-процеси виправлено першими, через staging
- TTL у DNS знижено, записи скопійовано до будь-якого перемикання
- У репозиторії є README з хостингом, розгортанням і відомими проблемами

## Потрібна допомога з передачею?

Якщо вам дістався сайт і ви не впевнені, що саме бачите, ми можемо провести цей процес за вас: аудит із письмовим звітом, пріоритетний список виправлень і безпечну передачу без простою. Подивіться, як ми організовуємо [прийняття проєктів](/services/project-takeover), або [розкажіть про свій сайт](/contact) — почнемо з доступів і бекапів.`,
  },
};
