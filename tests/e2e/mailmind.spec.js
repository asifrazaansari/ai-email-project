import { expect, test } from "@playwright/test";

test("supports the core email workflow", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /unified inbox/i })).toBeVisible();
  await page.getByPlaceholder(/search sender/i).fill("assignment", { force: true });
  await page.getByRole("button", { name: /Taj Haslani/ }).click();
  await expect(page.getByRole("heading", { name: /Assignment: AI-First Email/i })).toBeVisible();
  await page.getByRole("button", { name: /draft reply/i }).click();
  await expect(page.getByRole("dialog", { name: /compose email/i })).toBeVisible();
  await expect(page.locator("textarea")).toHaveValue(/Hi Taj/i);
});
