import { motion } from "framer-motion";
import { LESSONS } from "../data/lessons";
import { LESSON_ICONS } from "../data/visuals";
import type { Track } from "../types";
import { CHINESE_NUMERALS } from "../utils/pinyin";
import { ChevronIcon } from "./Icons";

export const TRACKS: { id: Track; label: string; zh: string; hint: string }[] = [
  { id: "words", label: "Words", zh: "字词", hint: "Essential vocabulary, one word at a time." },
  { id: "phrases", label: "Phrases", zh: "句子", hint: "Everyday sentences you'll actually use." },
  { id: "qa", label: "Q&A", zh: "问答", hint: "A question, then a natural answer." },
];

export function TrackSwitch({ track, onSelect }: { track: Track; onSelect: (t: Track) => void }) {
  return (
    <div className="track-switch" role="tablist">
      {TRACKS.map((t) => (
        <button key={t.id} role="tab" aria-selected={track === t.id} className={"track-pill" + (track === t.id ? " track-pill--active" : "")} onClick={() => onSelect(t.id)}>
          <span lang="zh-CN">{t.zh}</span> {t.label}
        </button>
      ))}
    </div>
  );
}

interface Props {
  progress: (lesson: number) => { learned: number; total: number };
  onSelect: (lesson: number) => void;
  action: string;
}

export function LessonList({ progress, onSelect, action }: Props) {
  return (
    <div className="list">
      {LESSONS.map((l, i) => {
        const p = progress(l.id);
        const complete = p.learned === p.total && p.total > 0;
        return (
          <motion.button
            key={l.id}
            className={"list-card lesson-card" + (complete ? " lesson-card--done" : "")}
            onClick={() => onSelect(l.id)}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span className="seal" lang="zh-CN" whileHover={{ rotate: -8 }}>{CHINESE_NUMERALS[l.id]}</motion.span>
            <span className="list-card-body">
              <span className="list-card-kicker">Lesson {l.id} · {action}</span>
              <span className="list-card-title">{l.title}</span>
              <span className="lesson-meta">
                <span className="list-card-zh" lang="zh-CN">{l.chinese}</span>
                <span className="meter"><span style={{ width: `${(p.learned / p.total) * 100}%` }} /></span>
                <span className="muted small">{complete ? "✓" : `${p.learned}/${p.total}`}</span>
              </span>
            </span>
            <motion.span className="lesson-icon" animate={{ y: [0, -4, 0], rotate: [0, -6, 6, 0] }} transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.2 }}>
              {LESSON_ICONS[l.id]}
            </motion.span>
            <ChevronIcon />
          </motion.button>
        );
      })}
    </div>
  );
}
