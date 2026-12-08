import { type Page, expect } from "@playwright/test";

/**
 * Opens the command palette with a shortcut. A key pressed before the page has
 * hydrated is lost, so the press is retried until the dialog shows up.
 */
export async function openPalette(page: Page, key = "Control+k") {
  const dialog = page.getByRole("dialog", { name: "Search pages, projects and actions" });
  await expect(async () => {
    await page.keyboard.press(key);
    await expect(dialog).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
  return dialog;
}
