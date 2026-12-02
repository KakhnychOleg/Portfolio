# Oleh Kakhnych — portfolio

Personal site of a Full-Stack Web Engineer (React, TypeScript, Next.js, Astro). Multi-page,
English and Ukrainian: home, expertise areas, live projects with a page each, experience, how I
work, FAQ and contact.

**Live:** https://kakhnych.vercel.app (intended URL)

![CI](https://github.com/KakhnychOleg/Portfolio/actions/workflows/ci.yml/badge.svg)

| Desktop                                  | Mobile                                 |
| ---------------------------------------- | -------------------------------------- |
| ![Desktop](docs/screenshots/desktop.png) | ![Mobile](docs/screenshots/mobile.png) |

![Project page](docs/screenshots/case.png)

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript (strict)
- Plain CSS with design tokens on `:root` (`src/app/globals.css`), Manrope + JetBrains Mono via
  `next/font`, `next/image` (AVIF/WebP)
- zod for the contact form (shared by the browser and the Route Handler)
- Metadata API with canonical + hreflang, generated Open Graph images, `sitemap.xml`,
  `robots.txt`, JSON-LD (`Person`, `WebSite`, `WebPage`, `CreativeWork`, `BreadcrumbList`,
  `FAQPage`)
- Vitest + React Testing Library, Playwright + axe, Lighthouse CI, GitHub Actions

## Pages

| Route               | What it is                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`                 | Hero, expertise accordion, figures, about, stack, selected work, experience, process, writing, FAQ, contact |
| `/expertise`        | Eight expertise areas                                                                                       |
| `/expertise/[slug]` | One area: where it helps, what I do, outcomes, related projects, FAQ                                        |
| `/work`             | All live projects with filters, plus offline projects without links                                         |
| `/work/[slug]`      | One page per live project: device mockup, facts, related projects                                           |
| `/about`            | Experience by company, education, languages, what I'm learning, CV                                          |
| `/process`          | How I work in a team, quality gates, how this site is checked                                               |
| `/faq`, `/contact`  | Questions recruiters and clients ask; contact form and channels                                             |

Every page exists in English at the root and in Ukrainian under `/ua`.

## How it is built

- **i18n without a library.** `src/proxy.ts` rewrites public URLs to an internal `[lang]`
  segment (`/work` → `/en/work`, `/ua/work` → `/uk/work`) and redirects internal addresses to
  the canonical one. `src/i18n/config.ts` holds the pure path helpers, all unit tested.
- **Typed content, one source.** UI strings and page copy live in
  `src/content/{en,uk}/dictionary.ts` (a test checks both have the same keys and placeholders),
  expertise copy in `src/content/{en,uk}/expertise.ts`, projects in `src/content/works.ts`.
  The home accordion, menus, footer and sitemap are all built from the same data.
- **Facts only.** Every claim comes from the resume or `works.ts`. Reviews stay hidden until
  real recommendations exist.
- **Server Components by default.** Client code only where the page reacts to input or
  scroll: navigation, accordions, tabs, case filters, the process scroll scene, the contact form
  and the live LCP figure.
- **Logic in `src/lib`** with unit tests: project helpers (slugs, case pages, related projects,
  folding affiliate sites), JSON-LD builders, contact validation, rate limiting, pagination, the
  dot-morph hero and the laptop keyboard drawn in perspective.

```
src/
  app/          [lang] routes, api/contact, globals.css, og image, sitemap, robots
  components/   layout/ (header, menus, footer), sections/, page/ (inner page blocks), ui/
  content/      dictionaries, expertise, works, site facts, channels, stack
  i18n/         locale config, content loader, metadata, schema helpers
  lib/          pure, tested logic
  proxy.ts      locale routing
e2e/            Playwright specs (navigation, menus, forms, schema, axe on every page type)
scripts/        check-contrast.mjs, convert-images.mjs
```

## Run

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to change the canonical origin (defaults to
`https://kakhnych.vercel.app`).

## Test

```bash
npm run lint
npm run typecheck
npm test           # unit and component tests (Vitest)
npm run contrast   # WCAG AA contrast of every text colour pair
npm run test:e2e   # Playwright at 1440 and 390 px with axe (builds and starts the app)
```

CI runs all of the above plus Lighthouse CI with a 95+ budget in every category.
