import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const isMobile = (name: string) => name === "mobile";

/** Headless Chromium has no graphics card. Answers "yes, there is one", to test the 3D scene. */
const allowSoftwareWebGL = () => {
  const { get } = Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")!;
  Object.defineProperty(MessageEvent.prototype, "data", {
    get() {
      const value = get!.call(this);
      // Only the worker with the WebGL check sends a bare boolean.
      return value === false && this.target instanceof Worker ? true : value;
    },
  });
};

test.describe("portfolio", () => {
  test("loads without console errors or horizontal scroll", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test("ships content and structured data in the HTML", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).toContain("Where are you now?");
    expect(html).toContain('"@type":"Person"');
    expect(html).toContain('"@type":"WebSite"');
    // FAQ and the writing teaser live on their own pages now, not on the home page.
    expect(html).not.toContain('"@type":"FAQPage"');
    expect(html).not.toContain("Articles from my studio");
    expect(html).toContain('rel="canonical"');
  });

  test("navigation reaches inner pages", async ({ page }, info) => {
    await page.goto("/");
    if (isMobile(info.project.name)) {
      await page.getByRole("button", { name: "Menu" }).click();
      const dialog = page.getByRole("dialog", { name: "Mobile" });
      await expect(dialog).toBeVisible();
      await dialog.getByRole("link", { name: "About" }).click();
    } else {
      await page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: "About" })
        .click();
    }
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Full-Stack Web Engineer for clients and product teams",
    );
  });

  test("mega menu opens, links to an expertise page and closes on Escape", async ({
    page,
  }, info) => {
    test.skip(isMobile(info.project.name), "desktop navigation");
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Expertise" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = page.locator("#mega-expertise");
    const link = panel.getByRole("link", { name: /Headless CMS/ });
    await expect(link).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
    await trigger.click();
    await link.click();
    await expect(page).toHaveURL(/\/expertise\/headless-cms$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("mobile menu is a modal dialog that closes on Escape", async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), "mobile navigation");
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Mobile" });
    await dialog.getByRole("button", { name: /Expertise/ }).click();
    await expect(dialog.getByRole("heading", { name: "Expertise" })).toBeFocused();
    await expect(dialog.getByText("Menu").last()).toBeVisible();
    await expect(dialog.getByRole("link", { name: /Technical SEO/ })).toBeVisible();
    // Back returns one level, and hidden screens are out of the tab order.
    await dialog.locator(".mnav-panel[data-state=active] .mnav-back").click();
    await expect(dialog.getByRole("heading", { name: "Menu" })).toBeFocused();
    await expect(dialog.getByRole("link", { name: /Technical SEO/ })).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    // Reopening starts from the top level.
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(dialog.getByRole("button", { name: /Expertise/ })).toBeVisible();
  });

  test("book a call opens the calendar popup and closes on Escape", async ({ page }) => {
    await page.goto("/");
    await page
      .locator("#contact")
      .getByRole("link", { name: /Book a call/ })
      .click();
    const dialog = page.getByRole("dialog", { name: "Book a call with Oleh" });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("iframe")).toHaveAttribute("src", /calendar\.google\.com/);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("every button on a phone spans the content width", async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), "mobile layout");
    await page.goto("/work/solodesk");
    const widths = await page
      .locator("main .btn")
      .evaluateAll((els) =>
        els
          .filter((e) => e.getBoundingClientRect().width > 0)
          .map((e) => e.getBoundingClientRect().width),
      );
    const content = await page.evaluate(() => innerWidth - 2 * 20);
    for (const w of widths) expect(w).toBeGreaterThanOrEqual(content - 70);
  });

  test("language switch keeps the page and sets lang", async ({ page }, info) => {
    await page.goto("/expertise/technical-seo-ai-search");
    if (isMobile(info.project.name)) await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("link", { name: "UA" }).filter({ visible: true }).first().click();
    await expect(page).toHaveURL(/\/ua\/expertise\/technical-seo-ai-search$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  });

  test("case pages show the project, link to the live site and ship schema", async ({
    page,
    request,
  }) => {
    await page.goto("/work");
    await page.getByRole("link", { name: /Project details SoloDesk/ }).click();
    await expect(page).toHaveURL(/\/work\/solodesk$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("SoloDesk");
    await expect(
      page.locator(".case-hero").getByRole("link", { name: /Visit site/ }),
    ).toHaveAttribute("href", "https://solodesk.ch/en-ch");
    const html = await (await request.get("/work/solodesk")).text();
    expect(html).toContain('"@type":"CreativeWork"');
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect((await request.get("/work/admintech")).status()).toBe(404);
  });

  test("the work page lists offline projects without links", async ({ page }) => {
    await page.goto("/work");
    const others = page.locator(".others");
    await expect(others.getByText("Cupidworld network")).toBeVisible();
    await expect(others.getByText("5 sites")).toBeVisible();
    await expect(others.getByRole("link")).toHaveCount(0);
  });

  test("expertise pages ship schema, hreflang and breadcrumbs", async ({ request }) => {
    const html = await (await request.get("/expertise/headless-cms")).text();
    expect(html).toContain('"@type":"WebPage"');
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toMatch(/hreflang="uk"[^>]*href="[^"]*\/ua\/expertise\/headless-cms"/i);
    // Internal addresses are not redirected (that looped in production); the canonical link
    // tells search engines which one counts.
    const canonical = async (path: string) =>
      (await (await request.get(path)).text()).match(/rel="canonical" href="([^"]*)"/)?.[1];
    expect(await canonical("/en/work")).toMatch(/:\d+\/work$/);
    expect(await canonical("/uk/work")).toMatch(/\/ua\/work$/);
    expect((await request.get("/no-such-page")).status()).toBe(404);
    expect((await request.get("/ua/no-such-page")).status()).toBe(404);
    for (const gone of ["/services", "/blog", "/industries/logistics"])
      expect((await request.get(gone)).status()).toBe(404);
  });

  test("every kind of page has a social card in its language", async ({ request }) => {
    for (const [path, lang] of [
      ["/", "en"],
      ["/ua", "uk"],
      ["/work", "en"],
      ["/ua/work/solodesk", "uk"],
      ["/ua/expertise/headless-cms", "uk"],
      ["/contact", "en"],
    ]) {
      const html = await (await request.get(path)).text();
      const card = html.match(/property="og:image" content="([^"]*)"/)?.[1] ?? "";
      expect(card, path).toContain(`/${lang}/opengraph-image`);
      const image = await request.get(new URL(card).pathname);
      expect(image.headers()["content-type"]).toBe("image/jpeg");
    }
  });

  test("contact menu opens, moves focus with arrows and closes on Escape and outside click", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Contact options" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("menuitem", { name: /Telegram/ })).toBeFocused();
    const list = (await page.locator("#contact-pop").boundingBox())!;
    expect(list.x).toBeGreaterThanOrEqual(0);
    expect(list.x + list.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: /WhatsApp/ })).toBeFocused();
    await page.keyboard.press("End");
    await expect(page.getByRole("menuitem", { name: /Email/ })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.mouse.click(5, 400);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("menuitem", { name: /Telegram/ })).toBeHidden();
  });

  test("hero leads to the form and to the work", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("section[aria-labelledby=hero-title]");
    await expect(hero.getByRole("link", { name: "Discuss your project" })).toHaveAttribute(
      "href",
      "#contact",
    );
    await hero.getByRole("link", { name: "See the work" }).click();
    await expect(page.getByRole("heading", { name: "See for yourself." })).toBeInViewport();
    const cv = await page.request.get("/Oleh_Kakhnych_CV_Full-Stack.pdf");
    expect(cv.status()).toBe(200);
  });

  test("without a graphics card the first screen is a plain page with a screenshot", async ({
    page,
  }) => {
    // Headless Chromium draws WebGL on the processor, which the page treats as "no 3D".
    await page.goto("/");
    const hero = page.locator("section[aria-labelledby=hero-title]");
    await expect(hero).toHaveAttribute("data-mode", "static");
    await expect(hero.getByRole("img")).toBeVisible();
    await expect(hero.locator("canvas")).toHaveCount(0);
  });

  test("with WebGL the wall shows projects and takes one screen", async ({ page }, info) => {
    // The processor draws here: a small window keeps it quick, and it still needs more time.
    test.slow();
    if (!isMobile(info.project.name)) await page.setViewportSize({ width: 800, height: 560 });
    await page.addInitScript(allowSoftwareWebGL);
    await page.goto("/");
    const hero = page.locator("section[aria-labelledby=hero-title]");
    await expect(hero).toHaveAttribute("data-mode", "3d");
    await expect(hero.locator("canvas")).toHaveCount(1, { timeout: 20_000 });
    // Paused first: on a slow machine the show could move on, or come round, by itself.
    await hero.getByRole("button", { name: "Pause the slideshow" }).click();
    const name = hero.locator(".wall-bar b");
    const before = await name.innerText();
    await hero.getByRole("button", { name: "Next project" }).click();
    await expect(name).not.toHaveText(before);
    // The work must stay one swipe away: no long pinned scroll.
    const height = await hero.evaluate((el) => el.getBoundingClientRect().height);
    expect(height).toBeLessThanOrEqual(page.viewportSize()!.height);
  });

  test("a direct link to the form lands on the form", async ({ page }) => {
    await page.addInitScript(allowSoftwareWebGL);
    await page.goto("/#contact");
    await expect(page.locator(".wall")).toHaveAttribute("data-mode", "static");
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("benefit cards move with the arrow buttons", async ({ page }) => {
    await page.goto("/");
    const cards = page.getByRole("group", { name: "Why it works." });
    const back = cards.getByRole("button", { name: "Previous" });
    await expect(back).toBeDisabled();
    await cards.getByRole("button", { name: "Next" }).click();
    await expect(back).toBeEnabled();
  });

  test("two fingers on a trackpad move the benefit cards sideways only", async ({ page }, info) => {
    test.skip(isMobile(info.project.name), "phones have no trackpad");
    await page.goto("/");
    const cards = page.getByRole("group", { name: "Why it works." });
    const back = cards.getByRole("button", { name: "Previous" });
    await cards.scrollIntoViewIfNeeded();
    await cards.getByRole("heading", { name: "Opens fast." }).hover();
    const top = await page.evaluate(() => scrollY);
    for (let i = 0; i < 12; i++) await page.mouse.wheel(40, 0);
    await expect(back).toBeEnabled();
    expect(await page.evaluate(() => scrollY)).toBe(top);
    await page.mouse.wheel(0, 200);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(top);
  });

  test("an offer picks the matching answer in the form and it reaches the email", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Ask for an audit" }).click();
    const form = page.locator("#contact form");
    await expect(form.getByRole("button", { name: "An audit" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    // The answer is stubbed: this checks what the form sends, not the mail service.
    let sent: { message?: string } = {};
    await page.route("**/api/contact", async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await form.getByLabel("Your message").fill("We sell garden furniture.");
    await form.getByLabel("Your name").fill("Anna");
    await form.getByLabel("Email").fill("anna@example.com");
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(form.getByRole("status")).toContainText("Message sent");
    expect(sent.message).toBe("An audit\n\nWe sell garden furniture.");
  });

  test("stack tabs work with the keyboard", async ({ page }) => {
    // Stack lives on About, not on the selling home funnel.
    await page.goto("/about");
    const frontend = page.getByRole("tab", { name: "Frontend" });
    await frontend.focus();
    await page.keyboard.press("ArrowRight");
    const backend = page.getByRole("tab", { name: "Backend" });
    await expect(backend).toBeFocused();
    await expect(backend).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Express");
  });

  test("all projects shows 12, then 6 more", async ({ page }) => {
    await page.goto("/work");
    const rows = page.locator("#archive li");
    await expect(rows).toHaveCount(12);
    await page.getByRole("button", { name: "Show 6 more (9 left)" }).click();
    await expect(rows).toHaveCount(18);
  });

  test("greets developers in the console once", async ({ page }) => {
    const logs: string[] = [];
    page.on("console", (m) => m.type() === "log" && logs.push(m.text()));
    await page.goto("/");
    await expect.poll(() => logs.filter((l) => l.includes("Hi, fellow developer")).length).toBe(1);
    expect(logs.join("\n")).toContain("kakhnych.oleg@gmail.com");
  });

  test("contact form validates on the client and on the server", async ({ page, request }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Send message/ }).click();
    await expect(page.getByText("Add your name.")).toBeVisible();
    await expect(page.locator("#f-name")).toBeFocused();
    await expect(page.locator("#f-email")).toHaveAttribute("aria-invalid", "true");

    const bad = await request.post("/api/contact", {
      data: { name: "A", email: "x", message: "" },
    });
    expect(bad.status()).toBe(422);
    const good = await request.post("/api/contact", {
      data: {
        name: "Anna",
        email: "anna@example.com",
        message: "We are hiring a frontend engineer.",
      },
    });
    expect(good.status()).toBe(200);
    expect(await good.json()).toEqual({ ok: true });
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("hero copy is visible immediately and process steps stay readable", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("section[aria-labelledby=hero-title]");
    await expect(hero.getByRole("heading", { level: 1 })).toHaveCSS("opacity", "1");
    const running = await hero.evaluate((el) => el.getAnimations({ subtree: true }).length);
    expect(running).toBe(0);
    // No moving wall: the screenshot is simply there.
    await expect(page.locator(".wall")).toHaveAttribute("data-mode", "static");
    await expect(hero.getByRole("img")).toBeVisible();
  });
});

test.describe("language on the first visit", () => {
  const cases = [
    { locale: "uk-UA", path: /\/ua$/, lang: "uk" },
    { locale: "ru-RU", path: /:\d+\/$/, lang: "en" },
    { locale: "de-CH", path: /:\d+\/$/, lang: "en" },
  ];
  for (const { locale, path, lang } of cases)
    test(`${locale} opens the ${lang} version`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({ locale, baseURL });
      const page = await context.newPage();
      await page.goto("/");
      await expect(page).toHaveURL(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await context.close();
    });

  test("a language picked by hand is kept", async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      locale: "uk-UA",
      baseURL,
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    await page.goto("/");
    await page.locator(".top .lang").getByRole("link", { name: "EN" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.goto("/work");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await context.close();
  });
});

for (const path of [
  "/",
  "/ua",
  "/expertise",
  "/expertise/headless-cms",
  "/work",
  "/work/solodesk",
  "/work/mirkas",
  "/process",
  "/ua/process",
  "/about",
  "/ua/about",
  "/faq",
  "/contact",
])
  test(`has no detectable accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    // Measure the settled page, not text halfway through an entrance animation.
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect?.getTiming().iterations !== Infinity)
          .map((a) => a.finished.catch(() => {})), // a cancelled one is over too
      ),
    );
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
