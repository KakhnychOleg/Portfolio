import { type Page, expect, test } from "@playwright/test";

/** Waits until OK-bot has jumped out of the logo and stands on a section. */
async function bot(page: Page, path = "/?okbot=1") {
  await page.goto(path);
  const el = page.locator(".okbot");
  await expect(el).toHaveAttribute("data-state", /^(idle|walking)$/, { timeout: 15_000 });
  return el;
}

test.describe("OK-bot", () => {
  test("?okbot=1 brings him out of the logo without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const el = await bot(page);
    await expect(el).toBeVisible();
    await expect(page.locator(".okbot-layer")).toHaveAttribute("aria-hidden", "true");
    // While he is out, the logo shows a ghost of "OK" and stays a working link.
    await expect(page.locator("html")).toHaveClass(/okbot-out/);
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Oleh Kakhnych, home" }),
    ).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("falls on his back when hovered or tapped, then gets up", async ({ page }, info) => {
    const el = await bot(page);
    if (info.project.name === "mobile") await el.tap({ force: true });
    else await el.hover({ force: true });
    await expect(el).toHaveAttribute("data-state", "lying");
    await expect(el).toHaveAttribute("data-state", /^(gettingUp|idle|walking)$/, {
      timeout: 5_000,
    });
  });

  test("can be dragged and thrown", async ({ page }) => {
    const el = await bot(page);
    const box = (await el.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(x - i * 12, y - i * 18);
    await expect(el).toHaveAttribute("data-state", "dragged");
    await page.mouse.up();
    await expect(el).toHaveAttribute("data-state", /^(flying|landing|idle|walking)$/);
    const after = (await el.boundingBox())!;
    expect(Math.abs(after.x - box.x) + Math.abs(after.y - box.y)).toBeGreaterThan(20);
  });

  test("goes home when dropped on the logo", async ({ page }) => {
    const el = await bot(page);
    const box = (await el.boundingBox())!;
    const logo = (await page.locator(".top .logo-ok").boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(logo.x + logo.width / 2, logo.y + logo.height / 2, { steps: 12 });
    await page.mouse.up();
    await expect(el).toHaveAttribute("data-state", "inLogo");
    await expect(page.locator("html")).not.toHaveClass(/okbot-out/);
  });

  test("typing “Bug” in the palette releases a bug he hunts down and goes home", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "Search pages, projects and actions" });
    await dialog.getByRole("combobox").fill("Bug");
    await dialog.getByRole("option", { name: /Release a bug/ }).click();
    await expect(dialog).toBeHidden();
    const started = Date.now();
    await expect(page.locator(".okbot-bug")).toBeVisible({ timeout: 5_000 });
    const bot = page.locator(".okbot");
    await expect(bot).toHaveAttribute("data-state", "slashing", { timeout: 6_000 });
    await expect(bot).toHaveAttribute("data-state", "inLogo", { timeout: 6_000 });
    // The whole scene, from the click to the logo being whole again, stays short.
    expect(Date.now() - started).toBeLessThan(7_000);
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });

    test("never appears", async ({ page }) => {
      await page.goto("/?okbot=1");
      await page.waitForLoadState("load");
      await page.waitForTimeout(2500);
      await expect(page.locator(".okbot")).toHaveCount(0);
      await expect(page.locator("html")).not.toHaveClass(/okbot/);
    });
  });
});
