import { describe, expect, it } from "vitest";
import type { Article } from "./content";
import { USERS, articlesForUser } from "./users";
import {
  emptyWrittenAttempts,
  formatWrittenReport,
  gradeWritten,
  writtenItems,
  type WrittenKind,
} from "./written";

const KINDS: WrittenKind[] = ["particle", "rearrange", "translate"];
const written = USERS.filter((u) => u.writtenQuiz).flatMap(articlesForUser);

describe("gradeWritten", () => {
  it("never marks a free sentence wrong", () => {
    const item = { segments: ["", ""], answers: ["弟は大きいです。"], free: true };
    expect(gradeWritten(item, ["弟は大きいです"]).correct).toBe(true);
    expect(gradeWritten(item, ["弟はとても大きい。"]).correct).toBeNull();
  });
  it("needs every particle right", () => {
    const item = { segments: ["", "", ""], answers: ["に", "を"] };
    expect(gradeWritten(item, ["に ", "を"]).correct).toBe(true);
    expect(gradeWritten(item, ["で", "を"]).correct).toBe(false);
  });
});

describe("articles read by written-quiz users", () => {
  it("exist", () => expect(written.length).toBeGreaterThan(0));

  it.each(written.map((a) => [a.id, a] as const))("%s: every item has a clue", (_, a) => {
    for (const kind of KINDS) {
      const items = writtenItems(a, kind);
      expect(items.length, kind).toBeGreaterThan(0);
      for (const [i, it] of items.entries()) {
        expect(it.prompt, `${a.id}/${kind}#${i + 1}`).toBeTruthy();
        expect(it.segments.length).toBe(it.answers.length + 1);
      }
    }
  });

  // One exercise must not give away another.
  it.each(written.map((a) => [a.id, a] as const))("%s: quizzes don't repeat each other", (_, a) => {
    const typed = writtenItems(a, "particle").map((it) =>
      it.segments.map((s, i) => s + (it.answers[i] ?? "")).join(""),
    );
    const shared = (a.translationPractice ?? []).filter((s) => typed.includes(s));
    expect(shared, "also in 助詞クイズ").toEqual([]);
    const copied = writtenItems(a, "rearrange").filter((it) => a.text.includes(it.answers[0]));
    expect(copied.map((it) => it.answers[0]), "作文 copied from the text").toEqual([]);
  });
});

it("report shows what was typed, retries, and the right answer", () => {
  const article: Article = {
    id: "t",
    title: "題",
    text: "",
    annotations: {},
    quiz: {
      particle: [{ text: "山［に］行く。", translation: "I go to the mountains." }],
      rearrange: [{ translation: "He is big.", chunks: ["彼は", "大きいです"] }],
    },
  };
  const attempts = emptyWrittenAttempts();
  attempts.particle[0] = [
    { fills: ["を"], correct: false },
    { fills: ["に"], correct: true },
  ];
  attempts.rearrange[0] = [{ fills: ["彼が大きい。"], correct: null }];
  const base = { article, attempts, userName: "A", date: new Date(2026, 11, 13) };
  expect(formatWrittenReport({ ...base, kind: "particle" })).toBe(
    "題｜助詞クイズ\nA・2026/12/13・1回目の正解 0/1\n\n1. I go to the mountains.\n   山（①）行く。\n   ✗ ①を → ✓ ①に\n",
  );
  expect(formatWrittenReport({ ...base, kind: "rearrange" })).toContain(
    "1. He is big.\n   ✎ 彼が大きい。\n   模範解答：彼は大きいです。",
  );
});
