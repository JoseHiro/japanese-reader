import { useState } from "react";
import { Furigana } from "./shared/Furigana";
import { GrammarPanel, GrammarToggle } from "./shared/GrammarNote";
import { grammarByKey } from "./tobira";
import {
  gradeWritten,
  normalizeAnswer,
  type WrittenAttempt,
  type WrittenCard,
  type WrittenItem,
} from "./written";

// Written-answer quiz: the learner types each particle (or writes a whole
// sentence, for 作文) and grades the card with 答え合わせ. Card state is
// owned by App so answers survive a look at the article tab.

function QuestionCard({
  item,
  number,
  card,
  showFurigana,
  onChange,
  onChecked,
}: {
  item: WrittenItem;
  number: number;
  card: WrittenCard;
  showFurigana: boolean;
  onChange: (card: WrittenCard) => void;
  onChecked: (attempt: WrittenAttempt) => void;
}) {
  const [showHint, setShowHint] = useState(false);
  const [showGrammar, setShowGrammar] = useState(false);
  const { fills, result } = card;
  const grammar = item.grammarKey ? grammarByKey(item.grammarKey) : undefined;
  const hint = item.hint ?? grammar?.title;
  const ready = item.answers.every((_, i) => (fills[i] ?? "").trim());

  function setFill(i: number, value: string) {
    onChange({ fills: item.answers.map((_, k) => (k === i ? value : (fills[k] ?? ""))) });
  }
  function check() {
    if (!ready || result) return;
    const attempt = gradeWritten(item, fills);
    onChange({ fills, result: attempt });
    onChecked(attempt);
  }
  const blankClass = (i: number) => {
    if (!result) return "";
    return normalizeAnswer(fills[i]) === normalizeAnswer(item.answers[i]) ? " correct" : " wrong";
  };

  return (
    <form
      className="quiz-card"
      onSubmit={(e) => {
        e.preventDefault();
        check();
      }}
    >
      <div className="q-row">
        <span className="q-num">{number}</span>
        <div>
          {item.prompt && <p className="rq-en">{item.prompt}</p>}
          {!item.free && (
            <p className="cloze-sentence pq-sentence">
              {item.segments.map((seg, i) => (
                <span key={i}>
                  <Furigana text={seg} show={showFurigana} />
                  {i < item.answers.length && (
                    <input
                      className={"wq-input" + blankClass(i)}
                      value={fills[i] ?? ""}
                      onChange={(e) => setFill(i, e.target.value)}
                      readOnly={!!result}
                      aria-label={`空欄 ${i + 1}`}
                      autoComplete="off"
                      autoCapitalize="off"
                      spellCheck={false}
                    />
                  )}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      {item.free && (
        <textarea
          className="answer-input"
          rows={2}
          placeholder="日本語で書いてみましょう"
          aria-label={`${number}番の答え`}
          value={fills[0] ?? ""}
          onChange={(e) => setFill(0, e.target.value)}
          readOnly={!!result}
        />
      )}

      {showHint && hint && (
        <p className="rq-hint">
          💡 <Furigana text={hint} show={showFurigana} />
        </p>
      )}

      {result && (
        <div className="rq-result">
          {result.correct ? (
            <p className="rq-verdict correct">✓ 正解です</p>
          ) : (
            <>
              <p className={"rq-verdict" + (item.free ? "" : " wrong")}>
                {item.free ? "模範解答と比べてみましょう。" : "正解と違います。"}
              </p>
              <p className="rq-correct-line">
                <span className="rq-correct-label">{item.free ? "模範解答:" : "正解:"}</span>{" "}
                {item.segments.map((seg, i) => (
                  <span key={i}>
                    <Furigana text={seg} show={showFurigana} />
                    {i < item.answers.length && (
                      <span className={item.free ? "" : "pq-answer"}>
                        <Furigana text={item.answers[i]} show={showFurigana} />
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </>
          )}
          {item.explanation && (
            <p className="explain">
              <Furigana text={item.explanation} show={showFurigana} />
            </p>
          )}
        </div>
      )}

      <div className="rq-actions">
        {!result && hint && (
          <button
            type="button"
            className="hint-btn"
            aria-expanded={showHint}
            onClick={() => setShowHint((v) => !v)}
          >
            💡 ヒント
          </button>
        )}
        {result && grammar && (
          <GrammarToggle
            grammar={grammar}
            open={showGrammar}
            onToggle={() => setShowGrammar((v) => !v)}
          />
        )}
        {result ? (
          <button
            key="again"
            type="button"
            className="rq-btn"
            onClick={() => onChange({ fills: item.free ? fills : [] })}
          >
            もう一度
          </button>
        ) : (
          <button key="check" type="submit" className="reveal-btn" disabled={!ready}>
            答え合わせ
          </button>
        )}
      </div>
      {result && grammar && showGrammar && <GrammarPanel grammar={grammar} />}
    </form>
  );
}

export function WrittenQuiz({
  items,
  indices,
  cards,
  showFurigana,
  badgeLabel,
  onChange,
  onChecked,
}: {
  items: WrittenItem[];
  /** Question indices to show (all, or just the missed ones in review). */
  indices: number[];
  cards: Record<number, WrittenCard>;
  showFurigana: boolean;
  badgeLabel: string;
  onChange: (index: number, card: WrittenCard) => void;
  onChecked: (index: number, attempt: WrittenAttempt) => void;
}) {
  if (!items.length) return <p className="hint">この記事にはまだこのクイズがありません。</p>;
  return (
    <div className="quiz-block">
      <span className="q-badge">{badgeLabel}</span>
      {indices.map((i) => (
        <QuestionCard
          key={i}
          item={items[i]}
          number={i + 1}
          card={cards[i] ?? { fills: [] }}
          showFurigana={showFurigana}
          onChange={(card) => onChange(i, card)}
          onChecked={(attempt) => onChecked(i, attempt)}
        />
      ))}
    </div>
  );
}
