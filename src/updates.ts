// "What's new" entries shown from the button next to help (bottom-left).
// App features only — new students or articles don't go here. Newest
// first; `date` is YYYY-MM-DD and drives the unseen dot on the button.

export interface Update {
  date: string;
  items: string[];
}

export const UPDATES: Update[] = [
  {
    date: "2026-11-28",
    items: [
      "What you're learning: on articles that practise とびら grammar, a button next to the title lists the patterns.",
      "Search your articles from the box at the top of the left column (title or text).",
      "Roomier layout on wide screens and a lighter article list.",
      "Answer buttons (日本語を表示, 模範解答, 答え合わせ) now sit at the bottom-right of each card.",
      "The word count moved to the end of the article.",
    ],
  },
  {
    date: "2026-11-07",
    items: [
      "Some libraries now have two tabs at the top of the left column: 記事 and JapanesePod101 (reading only, no quizzes).",
    ],
  },
  {
    date: "2026-10-27",
    items: [
      "Copy results: copy your quiz answers as text to send to your teacher.",
      "Article: open the article next to the quiz while you answer.",
    ],
  },
  {
    date: "2026-10-21",
    items: [
      "New quiz tabs: 文法選択 (pick the grammar form) and 助詞クイズ (fill in the particles).",
      "Grammar explanations in English after you answer.",
    ],
  },
  {
    date: "2026-09-22",
    items: [
      "Review mistakes: practice only the questions you got wrong.",
      "Quiz tabs get a ✓ when you finish them.",
    ],
  },
];

export const LATEST_UPDATE = UPDATES[0]?.date ?? "";

export function formatUpdateDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
