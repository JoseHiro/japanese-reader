import { test, expect, signIn } from "./fixtures";

test("shaun: Jomon article shows with its pinned readings and quizzes", async ({ page }) => {
  await signIn(page, "shaun");
  await page.goto("/");
  await page.locator(".article-item", { hasText: "縄文時代" }).click();
  await expect(page).toHaveURL(/#\/a\/jomon-jidai$/);
  await expect(page.locator(".article-head h2")).toContainText("縄文時代");
  // 「土で形を作って」の土は「ど」ではなく「つち」
  await expect(page.locator("rt", { hasText: /^つち$/ }).first()).toBeVisible();
  await expect(page.locator("rt", { hasText: /^ど$/ })).toHaveCount(0);

  await page.locator(".tab-rail .tab-label", { hasText: "読解クイズ" }).click();
  await expect(page.locator(".quiz-card")).toHaveCount(6);
  await page.locator(".tab-rail .tab-label", { hasText: "翻訳練習" }).click();
  await expect(page.locator(".tr-card")).toHaveCount(6);
});
