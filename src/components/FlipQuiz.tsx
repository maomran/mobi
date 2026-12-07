import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useSpeech } from "../hooks/useSpeech";
import { frontLine, isQA, type LearnableItem } from "../types";
import { shuffle } from "../utils/shuffle";
import { Lanterns } from "./Ambient";
import { Hanzi, Pinyin } from "./Hanzi";
import { SpeakButton } from "./SpeakButton";

/** Recall quiz: see the Chinese, think of the meaning, flip to check. */
export function FlipQuiz({ items, onExit, onFinish }: { items: LearnableItem[]; onExit: () => void; onFinish: (correct: number) => void }) {
  const [round, setRound] = useState(0);
  const session = useMemo(() => shuffle(items).slice(0, 12), [items, round]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const { speak, speakingId } = useSpeech();

  if (index >= session.length) {
    const pct = Math.round((score / session.length) * 100);
    return (
      <div className="quiz-result">
        {pct >= 80 && <Lanterns />}
        <motion.span className="big-seal" initial={{ scale: 0 }} animate={{ scale: 1, rotate: -5 }} transition={{ type: "spring" }}>
          {pct >= 80 ? "优" : pct >= 50 ? "良" : "练"}
        </motion.span>
        <p className="quiz-score">{score} / {session.length}</p>
        <p className="muted">cards recalled</p>
        <div className="deck-actions">
          <button className="deck-action deck-action--again" onClick={onExit}>Done</button>
          <button className="deck-action deck-action--got" onClick={() => { setRound((r) => r + 1); setIndex(0); setScore(0); setFlipped(false); }}>
            Again
          </button>
        </div>
      </div>
    );
  }

  const item = session[index];
  const front = frontLine(item);

  function grade(knew: boolean) {
    const s = score + (knew ? 1 : 0);
    setScore(s);
    setFlipped(false);
    if (index + 1 >= session.length) onFinish(s);
    setIndex((i) => i + 1);
  }

  return (
    <div className="quiz">
      <div className="quiz-progress">
        <span>Do you remember the meaning?</span>
        <span>{index + 1} / {session.length}</span>
      </div>
      <div className="quiz-bar"><span style={{ width: `${(index / session.length) * 100}%` }} /></div>
      <AnimatePresence mode="wait">
        <motion.div key={item.id} className="flip-wrap" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className={"flashcard" + (flipped ? " flashcard--flipped" : "")} onClick={() => setFlipped((f) => !f)} role="button" tabIndex={0}>
            <div className="flashcard-inner">
              <div className="flashcard-face flashcard-front">
                <span className="card-corner card-corner--tl" />
                <span className="card-corner card-corner--br" />
                <Hanzi hanzi={front.hanzi} pinyin={front.pinyin} className="card-hanzi card-hanzi--quiz" />
                <Pinyin pinyin={front.pinyin} className="card-pinyin" />
                <SpeakButton onClick={() => speak(front.hanzi, "f")} active={speakingId === "f"} />
                <span className="card-hint">Tap to flip</span>
              </div>
              <div className="flashcard-face flashcard-back">
                <span className="card-corner card-corner--tl" />
                <span className="card-corner card-corner--br" />
                <span className="card-english card-english--big">{front.english}</span>
                {isQA(item) && (
                  <>
                    <span className="card-divider">答 · Answer</span>
                    <Hanzi hanzi={item.a.hanzi} pinyin={item.a.pinyin} className="card-hanzi" />
                    <Pinyin pinyin={item.a.pinyin} className="card-pinyin" />
                    <span className="card-english">{item.a.english}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      {flipped ? (
        <div className="deck-actions">
          <button className="deck-action deck-action--again" onClick={() => grade(false)}>✗ Didn't know</button>
          <button className="deck-action deck-action--got" onClick={() => grade(true)}>✓ Knew it</button>
        </div>
      ) : (
        <button className="primary-button" onClick={() => setFlipped(true)}>Flip card</button>
      )}
      <button className="text-button" onClick={onExit}>Exit</button>
    </div>
  );
}

/** Lets the learner choose how to be quizzed on a lesson. */
export function QuizModePicker({ onPick }: { onPick: (mode: "choice" | "flip") => void }) {
  return (
    <div className="mode-picker">
      <p className="hint center">How would you like to practise?</p>
      {[
        { id: "choice" as const, glyph: "选", title: "Multiple choice", sub: "Meaning, pick-the-Chinese and listening questions" },
        { id: "flip" as const, glyph: "翻", title: "Flip cards", sub: "See the Chinese, recall the meaning, flip to check" },
      ].map((m, i) => (
        <motion.button
          key={m.id}
          className="mode-card"
          onClick={() => onPick(m.id)}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="seal" lang="zh-CN">{m.glyph}</span>
          <span className="list-card-body">
            <span className="list-card-title">{m.title}</span>
            <span className="muted small">{m.sub}</span>
          </span>
        </motion.button>
      ))}
    </div>
  );
}
