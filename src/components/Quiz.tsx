import { useMemo, useState } from "react";
import { useSpeech } from "../hooks/useSpeech";
import { isQA, type LearnableItem, type Line } from "../types";
import { shuffle } from "../utils/shuffle";
import { Hanzi, Pinyin } from "./Hanzi";
import { SpeakButton } from "./SpeakButton";

type Mode = "meaning" | "hanzi" | "listen" | "reply";

interface Question {
  id: string;
  mode: Mode;
  prompt: Line;
  answer: Line;
  choices: Line[];
}

const MODE_LABEL: Record<Mode, string> = {
  meaning: "What does this mean?",
  hanzi: "Pick the Chinese",
  listen: "Listen and pick what you hear",
  reply: "Choose the best reply",
};

function build(items: LearnableItem[], canListen: boolean): Question[] {
  return shuffle(items)
    .slice(0, 10)
    .map((item) => {
      if (isQA(item)) {
        const others = shuffle(items.filter((o) => o.id !== item.id && isQA(o)).map((o) => (o as typeof item).a)).slice(0, 3);
        return { id: item.id, mode: "reply" as Mode, prompt: item.q, answer: item.a, choices: shuffle([item.a, ...others]) };
      }
      const modes: Mode[] = canListen ? ["meaning", "hanzi", "listen"] : ["meaning", "hanzi"];
      const mode = modes[Math.floor(Math.random() * modes.length)];
      const pool = items.filter((o): o is Exclude<LearnableItem, { track: "qa" }> => !isQA(o) && o.id !== item.id && o.english !== item.english && o.hanzi !== item.hanzi);
      const others = shuffle(pool).slice(0, 3);
      return { id: item.id, mode, prompt: item, answer: item, choices: shuffle([item, ...others]) };
    });
}

interface Props {
  items: LearnableItem[];
  onExit: () => void;
  onFinish: (correct: number) => void;
}

export function Quiz({ items, onExit, onFinish }: Props) {
  const { supported, speak, speakingId } = useSpeech();
  const [round, setRound] = useState(0);
  const session = useMemo(() => build(items, supported), [items, supported, round]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  if (session.length < 2) {
    return (
      <div className="deck-empty">
        <p>Not enough items for a quiz yet.</p>
        <button className="primary-button" onClick={onExit}>Back</button>
      </div>
    );
  }

  if (index >= session.length) {
    const pct = Math.round((score / session.length) * 100);
    return (
      <div className="quiz-result">
        <span className="big-seal">{pct >= 80 ? "优" : pct >= 50 ? "良" : "练"}</span>
        <p className="quiz-score">{score} / {session.length}</p>
        <p className="muted">{pct >= 80 ? "Excellent! 太棒了！" : pct >= 50 ? "Good work — keep going. 加油！" : "Practice makes perfect. 慢慢来！"}</p>
        <div className="deck-actions">
          <button className="deck-action deck-action--again" onClick={onExit}>Done</button>
          <button className="deck-action deck-action--got" onClick={() => { setRound((r) => r + 1); setIndex(0); setScore(0); setPicked(null); }}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  const q = session[index];
  const keyOf = (l: Line) => l.hanzi + "|" + l.english;

  function choose(line: Line) {
    if (picked) return;
    const k = keyOf(line);
    setPicked(k);
    const right = k === keyOf(q.answer);
    if (right) setScore((s) => s + 1);
    if (q.mode !== "listen") speak(q.answer.hanzi, "answer");
  }

  function next() {
    const last = index + 1 >= session.length;
    if (last) onFinish(score);
    setPicked(null);
    setIndex((i) => i + 1);
    const nq = session[index + 1];
    if (nq?.mode === "listen") setTimeout(() => speak(nq.prompt.hanzi, "prompt"), 250);
  }

  return (
    <div className="quiz">
      <div className="quiz-progress">
        <span>{MODE_LABEL[q.mode]}</span>
        <span>{index + 1} / {session.length}</span>
      </div>
      <div className="quiz-bar"><span style={{ width: `${(index / session.length) * 100}%` }} /></div>

      <div className="quiz-prompt">
        {q.mode === "hanzi" ? (
          <p className="quiz-english">{q.prompt.english}</p>
        ) : q.mode === "listen" ? (
          <button className={"listen-orb" + (speakingId === "prompt" ? " listen-orb--active" : "")} onClick={() => speak(q.prompt.hanzi, "prompt")}>
            <span>听</span>
            <small>Tap to play</small>
          </button>
        ) : (
          <>
            <Hanzi hanzi={q.prompt.hanzi} pinyin={q.prompt.pinyin} className="quiz-hanzi" />
            <Pinyin pinyin={q.prompt.pinyin} className="quiz-pinyin" />
            <SpeakButton onClick={() => speak(q.prompt.hanzi, "prompt")} active={speakingId === "prompt"} />
          </>
        )}
      </div>

      <div className="quiz-choices">
        {q.choices.map((c) => {
          const k = keyOf(c);
          const correct = k === keyOf(q.answer);
          const cls =
            "quiz-choice" +
            (picked && correct ? " quiz-choice--correct" : "") +
            (picked === k && !correct ? " quiz-choice--wrong" : "");
          return (
            <button key={k} className={cls} onClick={() => choose(c)} disabled={!!picked}>
              {q.mode === "meaning" ? (
                <span>{c.english}</span>
              ) : (
                <span className="choice-zh">
                  <Hanzi hanzi={c.hanzi} pinyin={c.pinyin} />
                  {(picked || q.mode === "reply") && <Pinyin pinyin={c.pinyin} className="choice-pinyin" />}
                  {picked && <small className="choice-en">{c.english}</small>}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {picked && (
        <button className="primary-button quiz-next" onClick={next}>
          {index + 1 < session.length ? "Continue" : "See results"}
        </button>
      )}
      <button className="text-button" onClick={onExit}>Exit quiz</button>
    </div>
  );
}
