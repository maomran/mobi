import { useMemo, useState } from "react";
import { LESSONS } from "../data/lessons";
import { useSpeech } from "../hooks/useSpeech";
import { frontLine, isQA, type LearnableItem } from "../types";
import { Hanzi, Pinyin } from "./Hanzi";
import { SpeakButton } from "./SpeakButton";

export function Review({ learned, onUnlearn }: { learned: Record<string, LearnableItem>; onUnlearn: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const { speak, speakingId } = useSpeech();
  const items = Object.values(learned);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((it) => {
      if (!q) return true;
      const l = frontLine(it);
      const text = [l.hanzi, l.pinyin, l.english, isQA(it) ? it.a.hanzi + it.a.english : ""].join(" ").toLowerCase();
      return text.includes(q);
    });
    return LESSONS.map((l) => ({ lesson: l, items: filtered.filter((it) => it.lesson === l.id) })).filter((g) => g.items.length);
  }, [items, query]);

  if (items.length === 0) {
    return (
      <div className="deck-empty">
        <span className="big-seal">空</span>
        <p className="deck-empty-title">Nothing here yet</p>
        <p className="muted">Swipe right on a flashcard ("Got it") and it will appear here for review.</p>
      </div>
    );
  }

  return (
    <div className="list">
      <input className="search" placeholder="Search hanzi, pinyin or English…" value={query} onChange={(e) => setQuery(e.target.value)} />
      {groups.map(({ lesson, items }) => (
        <section key={lesson.id} className="review-group">
          <h3 className="review-heading"><span lang="zh-CN">{lesson.chinese}</span> {lesson.title}</h3>
          {items.map((it) => {
            const line = frontLine(it);
            return (
              <div key={it.id} className="review-row">
                <SpeakButton size={16} onClick={() => speak(line.hanzi, it.id)} active={speakingId === it.id} />
                <div className="review-text">
                  <Hanzi hanzi={line.hanzi} pinyin={line.pinyin} className="review-hanzi" />
                  <Pinyin pinyin={line.pinyin} className="review-pinyin" />
                  <span className="review-en">{line.english}{isQA(it) && <> → <span lang="zh-CN">{it.a.hanzi}</span></>}</span>
                </div>
                <button className="text-button small" onClick={() => onUnlearn(it.id)} title="Move back to study">Relearn</button>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
