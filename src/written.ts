// Written-answer quizzes for users with `writtenQuiz` (Aaron). They reuse the
// same question data as the tap quizzes: in 助詞クイズ the learner types each
// particle, 並べ替え becomes 作文 (write the sentence from the English), and
// 翻訳練習 asks for the article's sentence itself.

import type { Article } from "./content";
import { parseParticleText } from "./particles";

export type WrittenKind = "particle" | "rearrange" | "translate";

export interface WrittenItem {
  /** English shown above the sentence (or the sentence to write, for 作文). */
  prompt?: string;
  /** Text around the blanks; one longer than `answers`. */
  segments: string[];
  answers: string[];
  /** Shown behind the 💡 button. */
  hint?: string;
  grammarKey?: string;
  explanation?: string;
  /** Whole-sentence answer: compared with a model, never marked wrong. */
  free?: boolean;
}

export interface WrittenAttempt {
  fills: string[];
  /** null = a free sentence that differs from the model (teacher decides). */
  correct: boolean | null;
}

/** What one card currently shows; kept in App so switching tabs keeps it. */
export interface WrittenCard {
  fills: string[];
  result?: WrittenAttempt;
}

export type WrittenAttempts = Record<WrittenKind, Record<number, WrittenAttempt[]>>;
export type WrittenCards = Record<WrittenKind, Record<number, WrittenCard>>;

export const emptyWrittenAttempts = (): WrittenAttempts => ({
  particle: {},
  rearrange: {},
  translate: {},
});
export const emptyWrittenCards = (): WrittenCards => ({
  particle: {},
  rearrange: {},
  translate: {},
});

export const WRITTEN_LABELS: Record<WrittenKind, string> = {
  particle: "助詞クイズ",
  rearrange: "作文",
  translate: "翻訳練習",
};

export function writtenItems(article: Article, kind: WrittenKind): WrittenItem[] {
  const q = article.quiz ?? {};
  switch (kind) {
    case "particle":
      return (q.particle ?? []).map((p) => ({
        prompt: p.translation,
        ...parseParticleText(p.text),
        explanation: p.explanation,
      }));
    case "rearrange":
      return (q.rearrange ?? []).map((r) => ({
        prompt: r.translation,
        segments: ["", ""],
        answers: [r.chunks.join("") + "。"],
        hint: r.hint,
        grammarKey: r.grammarKey,
        free: true,
      }));
    case "translate": {
      // The curated 翻訳練習 sentences (or every translated one), in order.
      const english = { ...article.translations, ...article.practiceTranslations };
      const picks = article.translationPractice?.length
        ? article.translationPractice
        : Object.keys(article.translations ?? {});
      return picks
        .filter((ja) => english[ja])
        .map((ja) => ({ prompt: english[ja], segments: ["", ""], answers: [ja], free: true }));
    }
  }
}

/** Ignore width, spaces and punctuation when comparing typed answers. */
export function normalizeAnswer(s: string): string {
  return s.normalize("NFKC").replace(/[\s、。，．,.！!？?「」『』]/g, "");
}

export function gradeWritten(item: WrittenItem, fills: string[]): WrittenAttempt {
  const ok = item.answers.every(
    (a, i) => normalizeAnswer(fills[i] ?? "") === normalizeAnswer(a),
  );
  return { fills, correct: ok ? true : item.free ? null : false };
}

const CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩";
const INDENT = "   ";

/** The 📋 Copy results text for a written tab. */
export function formatWrittenReport({
  article,
  kind,
  attempts,
  userName,
  date,
}: {
  article: Article;
  kind: WrittenKind;
  attempts: WrittenAttempts;
  userName: string;
  date: Date;
}): string {
  const items = writtenItems(article, kind);
  const tries = attempts[kind];
  const multi = kind === "particle";
  const show = (fills: string[]) =>
    multi ? fills.map((f, k) => `${CIRCLED[k] ?? k + 1}${f}`).join(" ") : (fills[0] ?? "").trim();

  const blocks = items.map((item, i) => {
    const lines = [`${i + 1}. ${item.prompt ?? ""}`.trimEnd()];
    if (!item.free) {
      lines.push(
        INDENT +
          item.segments
            .map((s, k) => (k < item.answers.length ? `${s}（${CIRCLED[k] ?? k + 1}）` : s))
            .join(""),
      );
    }
    const list = tries[i] ?? [];
    const model = show(item.answers);
    if (!list.length) {
      lines.push(`${INDENT}未回答（${item.free ? "模範解答" : "正解"}：${model}）`);
    } else {
      const mark = (a: WrittenAttempt) => (a.correct === null ? "✎" : a.correct ? "✓" : "✗");
      lines.push(INDENT + list.map((a) => `${mark(a)} ${show(a.fills)}`).join(" → "));
      if (!list.some((a) => a.correct)) {
        lines.push(`${INDENT}${item.free ? "模範解答" : "正解"}：${model}`);
      }
    }
    return lines.join("\n");
  });

  const answered = items.filter((_, i) => tries[i]?.length).length;
  const first = items.filter((_, i) => tries[i]?.[0]?.correct).length;
  const score =
    kind !== "particle"
      ? `回答 ${answered}/${items.length}`
      : `1回目の正解 ${first}/${items.length}` +
        (answered < items.length ? `（未回答 ${items.length - answered}）` : "");
  const day = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
  return `${article.title}｜${WRITTEN_LABELS[kind]}\n${userName}・${day}・${score}\n\n${blocks.join("\n\n")}\n`;
}
