import { test, expect, signIn, copiedText } from "./fixtures";

// Aaron types his answers instead of choosing them (User.writtenQuiz).

test("typed particles: no choice tabs, retry, kept across tabs, copied", async ({ page }) => {
  await signIn(page, "aaron");
  // Old links to the removed quizzes open the article.
  await page.goto("/#/a/aaron-sumo/vocab-quiz");
  await expect(page.locator(".reader .para").first()).toBeVisible();
  const rail = page.locator(".tab-rail");
  await expect(rail.getByRole("button", { name: "単語クイズ" })).toHaveCount(0);
  await expect(rail.getByRole("button", { name: /文法クイズ|文法選択/ })).toHaveCount(0);

  await rail.getByRole("button", { name: "助詞クイズ" }).click();
  await expect(page.locator(".choice")).toHaveCount(0);
  const card = page.locator(".quiz-card").first();
  const boxes = card.locator(".wq-input");
  const fill = async (answers: string[]) => {
    for (const [i, a] of answers.entries()) await boxes.nth(i).fill(a);
  };
  const check = card.getByRole("button", { name: "答え合わせ" });
  await expect(check).toBeDisabled();
  await fill(["が", "に", "に"]);
  await check.click();
  await expect(card.locator(".rq-verdict")).toHaveText("正解と違います。");
  await card.getByRole("button", { name: "もう一度" }).click();
  await fill(["を", "に", "に"]);
  await boxes.last().press("Enter");
  await expect(card.locator(".rq-verdict")).toContainText("正解です");

  await rail.getByRole("button", { name: "記事" }).click();
  await rail.getByRole("button", { name: "助詞クイズ" }).click();
  await expect(boxes.first()).toHaveValue("を");

  await page.locator(".ah-actions").getByRole("button", { name: "Copy results" }).click();
  expect(await copiedText(page)).toContain("✗ ①が ②に ③に → ✓ ①を ②に ③に");
});

test("作文 shows the model answer without marking a different sentence wrong", async ({ page }) => {
  await signIn(page, "aaron");
  await page.goto("/#/a/aaron-byouin/grammar-quiz");
  const card = page.locator(".quiz-card").first();
  await card.locator("textarea").fill("病院のお金が心配です。");
  await card.getByRole("button", { name: "答え合わせ" }).click();
  await expect(card.locator(".rq-verdict")).toHaveText("模範解答と比べてみましょう。");
  await expect(card.locator(".rq-correct-line")).toContainText("です。");
  await expect(
    page.locator(".ah-actions").getByRole("button", { name: /Review mistakes/ }),
  ).toHaveCount(0);
});

test("Review mistakes brings back a missed typed question, blank", async ({ page }) => {
  await signIn(page, "aaron");
  await page.goto("/#/a/aaron-sumo/particle-quiz");
  const card = page.locator(".quiz-card").first();
  for (const box of await card.locator(".wq-input").all()) await box.fill("で");
  await card.getByRole("button", { name: "答え合わせ" }).click();
  await page.locator(".ah-actions").getByRole("button", { name: /Review mistakes/ }).click();
  await expect(page.locator(".quiz-card")).toHaveCount(1);
  await expect(page.locator(".wq-input").first()).toHaveValue("");
});
