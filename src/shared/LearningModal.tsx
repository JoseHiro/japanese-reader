import { useEffect } from "react";
import { grammarByKey, type TobiraGrammar } from "../tobira";

// "What you're learning": the Tobira grammar an article practices
// (its `targetGrammar`), as a short list grouped by chapter.

export interface LearningItem {
  lesson: number;
  grammar: TobiraGrammar;
}

/** Resolve an article's targetGrammar keys, sorted by chapter then item. */
export function learningItems(keys: string[] | undefined): LearningItem[] {
  return (keys ?? [])
    .map((key) => {
      const grammar = grammarByKey(key);
      const lesson = Number(/^tobira-(\d+)-/.exec(key)?.[1]);
      return grammar ? { lesson, grammar } : null;
    })
    .filter((x): x is LearningItem => !!x)
    .sort((a, b) => a.lesson - b.lesson || a.grammar.n - b.grammar.n);
}

export function LearningModal({
  items,
  onClose,
}: {
  items: LearningItem[];
  onClose: () => void;
}) {
  useEffect(() => {
    const handle = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [onClose]);

  const lessons = [...new Set(items.map((i) => i.lesson))];
  return (
    <>
      <div className="help-backdrop" onClick={onClose} aria-hidden />
      <div className="learn-modal" role="dialog" aria-modal="true" aria-label="What you're learning">
        <div className="help-head">
          <strong>What you're learning</strong>
          <button className="ref-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="help-body">
          <p className="learn-lead">Grammar from 上級へのとびら used in this article.</p>
          {lessons.map((lesson) => (
            <section key={lesson}>
              <h4>第{lesson}課</h4>
              <ul className="learn-list">
                {items
                  .filter((i) => i.lesson === lesson)
                  .map(({ grammar: g }) => (
                    <li key={g.n}>
                      <span className="learn-pattern">{g.title}</span>
                      {g.meaning_en && <span className="learn-meaning">{g.meaning_en}</span>}
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
