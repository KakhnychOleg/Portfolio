import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const isMobile = (name: string) => name === "mobile";

test.describe("agency site", () => {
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
    expect(html).toContain("Web development services");
    expect(html).toContain("Who will actually work on my project?");
    expect(html).toContain('"@type":"ProfessionalService"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain('rel="canonical"');
  });

  test("navigation reaches inner pages", async ({ page }, info) => {
    await page.goto("/");
    if (isMobile(info.project.name)) {
      await page.getByRole("button", { name: "Menu" }).click();
      const dialog = page.getByRole("dialog", { name: "Mobile" });
      await expect(dialog).toBeVisible();
      await dialog.getByRole("link", { name: "Blog" }).click();
    } else {
      await page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: "Blog" })
        .click();
    }
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Notes on building fast, findable websites",
    );
  });

  test("mega menu opens, links to a service page and closes on Escape", async ({ page }, info) => {
    test.skip(isMobile(info.project.name), "desktop navigation");
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Services" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = page.locator("#mega-services");
    await expect(panel.getByRole("link", { name: "Bug fixing" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
    await trigger.click();
    await panel.getByRole("link", { name: "Bug fixing" }).click();
    await expect(page).toHaveURL(/\/services\/bug-fixing$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("mobile menu is a modal dialog that closes on Escape", async ({ page }, info) => {
    test.skip(!isMobile(info.project.name), "mobile navigation");
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Mobile" });
    await dialog.getByRole("button", { name: "Services" }).click();
    await expect(dialog.getByRole("heading", { name: "Services" })).toBeFocused();
    await dialog.getByRole("button", { name: /Speed, SEO & growth/ }).click();
    const group = dialog.getByRole("heading", { name: "Speed, SEO & growth" });
    await expect(group).toBeFocused();
    await expect(dialog.getByText("Menu").last()).toBeVisible();
    await expect(dialog.getByRole("link", { name: /Technical SEO/ })).toBeVisible();
    // Back returns one level, and hidden screens are out of the tab order.
    await dialog.locator(".mnav-panel[data-state=active] .mnav-back").click();
    await expect(dialog.getByRole("heading", { name: "Services" })).toBeFocused();
    await expect(dialog.getByRole("link", { name: /Technical SEO/ })).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    // Reopening starts from the top level.
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(dialog.getByRole("button", { name: "Industries" })).toBeVisible();
  });

  test("book a call opens the calendar popup and closes on Escape", async ({ page }) => {
    await page.goto("/");
    await page
      .locator(".hero")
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
    await page.goto("/services/bug-fixing");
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
    await page.goto("/services/technical-seo");
    if (isMobile(info.project.name)) await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("link", { name: "UA" }).filter({ visible: true }).first().click();
    await expect(page).toHaveURL(/\/ua\/services\/technical-seo$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  });

  test("blog lists posts, renders an article with schema and serves RSS", async ({
    page,
    request,
  }) => {
    await page.goto("/blog");
    const first = page.locator(".post-card h3 a").first();
    const title = await first.textContent();
    await first.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title!);
    await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
    const html = await (await request.get(page.url())).text();
    expect(html).toContain('"@type":"BlogPosting"');
    const feed = await request.get("/blog/feed.xml");
    expect(feed.headers()["content-type"]).toContain("application/rss+xml");
    expect(await feed.text()).toContain("<item>");
    const ua = await request.get("/ua/blog/feed.xml");
    expect(await ua.text()).toContain("<language>uk</language>");
  });

  test("service pages ship schema, hreflang and breadcrumbs", async ({ request }) => {
    const html = await (await request.get("/services/bug-fixing")).text();
    expect(html).toContain('"@type":"Service"');
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toMatch(/hreflang="uk"[^>]*href="[^"]*\/ua\/services\/bug-fixing"/i);
    const redirect = await request.get("/en/services", { maxRedirects: 0 });
    expect(redirect.status()).toBe(308);
    expect((await request.get("/no-such-page")).status()).toBe(404);
    expect((await request.get("/ua/no-such-page")).status()).toBe(404);
    const old = await request.get("/uk/services", { maxRedirects: 0 });
    expect(old.status()).toBe(308);
    expect(old.headers().location).toMatch(/\/ua\/services$/);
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

  test("services accordion keeps one item open", async ({ page }) => {
    await page.goto("/");
    const first = page.getByRole("button", { name: /Custom website development/ });
    const second = page.getByRole("button", { name: /Web application development/ });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByText("SaaS and B2B web apps")).toBeVisible();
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

  test("contact form validates on the client and on the server", async ({ page, request }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Send request/ }).click();
    await expect(page.getByText("Add your name.")).toBeVisible();
    await expect(page.locator("#f-name")).toBeFocused();
    await expect(page.locator("#f-email")).toHaveAttribute("aria-invalid", "true");

    const bad = await request.post("/api/contact", {
      data: { name: "A", email: "x", message: "" },
    });
    expect(bad.status()).toBe(422);
    const good = await request.post("/api/contact", {
      data: { name: "Anna", email: "anna@example.com", message: "Our checkout breaks on Safari." },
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
  "/services",
  "/services/bug-fixing",
  "/industries/logistics",
  "/work",
  "/process",
  "/ua/process",
  "/about",
  "/blog",
  "/blog/core-web-vitals-guide",
  "/ua/blog/wix-to-wordpress-migration",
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
