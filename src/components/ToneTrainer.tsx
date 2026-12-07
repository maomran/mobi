import { useMemo, useState } from "react";
import { WORD_CARDS } from "../data/lessons";
import { useSpeech } from "../hooks/useSpeech";
import { align, stripTones, withTone } from "../utils/pinyin";
import { shuffle } from "../utils/shuffle";
import { SpeakButton } from "./SpeakButton";

interface Item {
  ch: string;
  syllable: string;
  tone: number;
  word: string;
  english: string;
}

function buildPool(): Item[] {
  const seen = new Set<string>();
  const out: Item[] = [];
  for (const card of WORD_CARDS) {
    for (const g of align(card.hanzi, card.pinyin)) {
      if (!g.syllable || !g.tone || g.tone === 5 || seen.has(g.ch)) continue;
      seen.add(g.ch);
      out.push({ ch: g.ch, syllable: g.syllable, tone: g.tone, word: card.hanzi, english: card.english });
    }
  }
  return out;
}

const TONE_NAMES = ["", "High & flat", "Rising", "Dip", "Falling"];
const TONE_SHAPES = ["", "M3 6 H21", "M3 18 L21 5", "M3 9 Q11 22 21 6", "M3 5 L21 19"];

export function ToneTrainer({ onExit, onFinish }: { onExit: () => void; onFinish: (correct: number) => void }) {
  const pool = useMemo(buildPool, []);
  const [round, setRound] = useState(0);
  const session = useMemo(() => shuffle(pool).slice(0, 12), [pool, round]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const { speak, speakingId } = useSpeech();

  if (index >= session.length) {
    return (
      <div className="quiz-result">
        <span className="big-seal">声</span>
        <p className="quiz-score">{score} / {session.length}</p>
        <p className="muted">tones identified correctly</p>
        <div className="deck-actions">
          <button className="deck-action deck-action--again" onClick={onExit}>Done</button>
          <button className="deck-action deck-action--got" onClick={() => { setRound((r) => r + 1); setIndex(0); setScore(0); setPicked(null); }}>
            Again
          </button>
        </div>
      </div>
    );
  }

  const item = session[index];

  function choose(t: number) {
    if (picked) return;
    setPicked(t);
    if (t === item.tone) setScore((s) => s + 1);
  }

  return (
    <div className="quiz">
      <div className="quiz-progress">
        <span>Which tone is it?</span>
        <span>{index + 1} / {session.length}</span>
      </div>
      <div className="quiz-bar"><span style={{ width: `${(index / session.length) * 100}%` }} /></div>
      <div className="quiz-prompt">
        <span className={"hanzi tone-glyph" + (picked ? ` t${item.tone}` : "")} lang="zh-CN">{item.ch}</span>
        <span className="quiz-pinyin">{picked ? item.syllable : stripTones(item.syllable)}</span>
        <SpeakButton onClick={() => speak(item.ch, "tone")} active={speakingId === "tone"} />
        {picked && <span className="muted small">from {item.word} · {item.english}</span>}
      </div>
      <div className="tone-grid">
        {[1, 2, 3, 4].map((t) => (
          <button
            key={t}
            className={
              `tone-choice t${t}-bg` +
              (picked && t === item.tone ? " quiz-choice--correct" : "") +
              (picked === t && t !== item.tone ? " quiz-choice--wrong" : "")
            }
            onClick={() => choose(t)}
            disabled={!!picked}
          >
            <svg viewBox="0 0 24 24" width="34" height="24" aria-hidden="true"><path d={TONE_SHAPES[t]} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
            <span className="tone-choice-syl">{withTone(item.syllable, t)}</span>
            <small>Tone {t} · {TONE_NAMES[t]}</small>
          </button>
        ))}
      </div>
      {picked && (
        <button
          className="primary-button quiz-next"
          onClick={() => {
            if (index + 1 >= session.length) onFinish(score);
            setPicked(null);
            setIndex((i) => i + 1);
          }}
        >
          {index + 1 < session.length ? "Continue" : "See results"}
        </button>
      )}
      <button className="text-button" onClick={onExit}>Exit</button>
    </div>
  );
}
