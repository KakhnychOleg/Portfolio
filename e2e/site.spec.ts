import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const isMobile = (name: string) => name === "mobile";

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
    expect(html).toContain("What I bring to a team");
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
      "Full-Stack Web Engineer, open to remote roles",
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
      .locator("#about")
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
    const redirect = await request.get("/en/work", { maxRedirects: 0 });
    expect(redirect.status()).toBe(308);
    expect((await request.get("/no-such-page")).status()).toBe(404);
    expect((await request.get("/ua/no-such-page")).status()).toBe(404);
    const old = await request.get("/uk/work", { maxRedirects: 0 });
    expect(old.status()).toBe(308);
    expect(old.headers().location).toMatch(/\/ua\/work$/);
    for (const gone of ["/services", "/blog", "/industries/logistics"])
      expect((await request.get(gone)).status()).toBe(404);
  });

  test("contact menu opens, moves focus with arrows and closes on Escape and outside click", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Contact options" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("menuitem", { name: /Telegram/ })).toBeFocused();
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

  test("expertise accordion keeps one item open and links to the area page", async ({ page }) => {
    await page.goto("/");
    const first = page.getByRole("button", { name: /Frontend architecture/ });
    const second = page.getByRole("button", { name: /React & Next.js apps/ });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await page.getByRole("link", { name: "Read more React & Next.js apps" }).click();
    await expect(page).toHaveURL(/\/expertise\/react-nextjs-apps$/);
  });

  test("hero offers the CV download and the contact page", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator(".hero");
    await expect(hero.getByRole("link", { name: /Download CV/ })).toHaveAttribute(
      "href",
      "/Oleh_Kakhnych_CV_Full-Stack.pdf",
    );
    await expect(hero.getByRole("link", { name: /Hire me/ })).toHaveAttribute("href", "/contact");
    const cv = await page.request.get("/Oleh_Kakhnych_CV_Full-Stack.pdf");
    expect(cv.status()).toBe(200);
  });

  test("stack tabs work with the keyboard", async ({ page }) => {
    await page.goto("/");
    const frontend = page.getByRole("tab", { name: "Frontend" });
    await frontend.focus();
    await page.keyboard.press("ArrowRight");
    const backend = page.getByRole("tab", { name: "Backend" });
    await expect(backend).toBeFocused();
    await expect(backend).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Express");
  });

  test("all projects shows 12, then 6 more", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /All projects/ }).click();
    const rows = page.locator("#archive li");
    await expect(rows).toHaveCount(12);
    await page.getByRole("button", { name: "Show 6 more (9 left)" }).click();
    await expect(rows).toHaveCount(18);
  });

  test("command palette opens with the keyboard, searches and navigates", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "Search pages, projects and actions" });
    await expect(dialog).toBeVisible();
    const input = dialog.getByRole("combobox");
    await expect(input).toBeFocused();
    await input.fill("soldesk"); // a typo: fuzzy search still finds SoloDesk
    const first = dialog.getByRole("option").first();
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(first).toContainText("SoloDesk");
    await input.press("Enter");
    await expect(page).toHaveURL(/\/work\/solodesk$/);
    await expect(dialog).toBeHidden();

    await page.keyboard.press("/");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("combobox").fill("zzzz");
    await expect(dialog.getByText("Nothing found")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("command palette passes axe checks", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await expect(
      page.getByRole("dialog", { name: "Search pages, projects and actions" }),
    ).toBeVisible();
    const result = await new AxeBuilder({ page }).include(".palette").analyze();
    expect(result.violations).toEqual([]);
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
    expect((await good.json()).mailto).toMatch(/^mailto:/);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("hero copy is visible immediately and process steps stay readable", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero .lead")).toHaveCSS("opacity", "1");
    await expect(page.locator(".hero h1 .ln > span").first()).toHaveCSS("transform", "none");
    await expect(page.locator(".marquee-track")).toHaveCSS("animation-name", "none");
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
          .map((a) => a.finished),
      ),
    );
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
