import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONVERSATIONS, type Conversation } from "../data/conversations";
import { STORIES } from "../data/stories";
import { useSpeech } from "../hooks/useSpeech";
import type { Line } from "../types";
import { shuffle } from "../utils/shuffle";
import { Lanterns } from "./Ambient";
import { Hanzi, Pinyin } from "./Hanzi";
import { ChevronIcon, StarIcon } from "./Icons";
import { SpeakButton } from "./SpeakButton";

export function Stars({ count, size = 16 }: { count: number; size?: number }) {
  return (
    <span className="stars" aria-label={`${count} of 3 stars`}>
      {[1, 2, 3].map((n) => <StarIcon key={n} size={size} filled={n <= count} />)}
    </span>
  );
}

function Avatar({ c, you }: { c?: Conversation; you?: boolean }) {
  return (
    <span className="avatar" style={{ background: you ? "var(--ink)" : c?.npc.color }} aria-hidden="true">
      {you ? "我" : c?.npc.glyph}
    </span>
  );
}

export function TalkList({ stars, onSelect, onStory }: { stars: Record<string, number>; onSelect: (id: string) => void; onStory: (id: string) => void }) {
  return (
    <div className="list">
      <h2 className="section-title"><span lang="zh-CN">故事</span> Stories</h2>
      <p className="hint">Animated picture stories. Read, listen, and answer questions as you go.</p>
      <div className="story-shelf">
        {STORIES.map((st, i) => (
          <motion.button
            key={st.id}
            className="story-card"
            onClick={() => onStory(st.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileTap={{ scale: 0.96 }}
          >
            <motion.span className="story-card-cover" animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4 + i * 0.4, repeat: Infinity }}>
              {st.cover}
            </motion.span>
            <span className="story-card-zh" lang="zh-CN">{st.chinese}</span>
            <span className="story-card-title">{st.title}</span>
            <Stars count={stars["story-" + st.id] ?? 0} size={12} />
          </motion.button>
        ))}
      </div>

      <h2 className="section-title"><span lang="zh-CN">对话</span> Conversations</h2>
      <p className="hint">Real-life scenes. Listen, then choose what you would say.</p>
      {CONVERSATIONS.map((c, i) => (
        <motion.button
          key={c.id}
          className="list-card"
          onClick={() => onSelect(c.id)}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + i * 0.05 }}
        >
          <span className="talk-scene">{c.scene}</span>
          <span className="list-card-body">
            <span className="list-card-kicker">{c.level} · {c.npc.name}</span>
            <span className="list-card-title">{c.title}</span>
            <span className="list-card-zh" lang="zh-CN">{c.chinese}</span>
            <Stars count={stars[c.id] ?? 0} size={14} />
          </span>
          <ChevronIcon />
        </motion.button>
      ))}
    </div>
  );
}

interface Bubble {
  who: "npc" | "you";
  line: Line;
}

export function TalkPlayer({ conversation, onFinish, onNext }: { conversation: Conversation; onFinish: (id: string, stars: number) => void; onNext: (() => void) | null }) {
  const { speak, speakingId } = useSpeech();
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const [nodeId, setNodeId] = useState("start");
  const [log, setLog] = useState<Bubble[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [hint, setHint] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [showEnglish, setShowEnglish] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);

  const node = conversation.nodes[nodeId];
  const replies = useMemo(() => shuffle(node.replies ?? []), [node, run]);
  const done = started && !node.replies;
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [log, hint, done]);

  useEffect(() => {
    if (done) onFinish(conversation.id, stars);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  function begin() {
    setStarted(true);
    setLog([{ who: "npc", line: conversation.nodes.start.npc }]);
    speak(conversation.nodes.start.npc.hanzi, "npc-start");
  }

  function restart() {
    setRun((r) => r + 1);
    setNodeId("start");
    setWrong([]);
    setHint(null);
    setMistakes(0);
    setLog([{ who: "npc", line: conversation.nodes.start.npc }]);
  }

  function pick(i: number) {
    const r = replies[i];
    if (r.bad) {
      setWrong((w) => [...w, r.say.hanzi]);
      setHint(r.bad);
      setMistakes((m) => m + 1);
      return;
    }
    const next = conversation.nodes[r.next!];
    setLog((l) => [...l, { who: "you", line: r.say }, { who: "npc", line: next.npc }]);
    setWrong([]);
    setHint(null);
    setNodeId(r.next!);
    setTimeout(() => speak(next.npc.hanzi, "npc-" + r.next), 350);
  }

  if (!started) {
    return (
      <div className="talk-intro">
        <motion.span className="talk-intro-scene" animate={{ y: [0, -8, 0] }} transition={{ duration: 2.6, repeat: Infinity }}>{conversation.scene}</motion.span>
        <Avatar c={conversation} />
        <p className="talk-intro-title" lang="zh-CN">{conversation.chinese}</p>
        <p className="muted">{conversation.intro}</p>
        <button className="primary-button" onClick={begin}>Start conversation</button>
      </div>
    );
  }

  return (
    <div className="talk">
      <label className="toggle-row toggle-row--compact">
        <input type="checkbox" checked={showEnglish} onChange={(e) => setShowEnglish(e.target.checked)} />
        <span>Show English</span>
      </label>
      <div className="talk-log">
        <AnimatePresence initial={false}>
          {log.map((b, i) => (
            <motion.div key={run + "-" + i} className={"bubble-row bubble-row--" + b.who} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <Avatar c={conversation} you={b.who === "you"} />
              <div className={"bubble bubble--" + b.who}>
                <Hanzi hanzi={b.line.hanzi} pinyin={b.line.pinyin} className="bubble-hanzi" reveal onCharTap={(ch) => speak(ch, "ch")} />
                <Pinyin pinyin={b.line.pinyin} className="bubble-pinyin" />
                {showEnglish && <span className="bubble-en">{b.line.english}</span>}
                <SpeakButton size={16} onClick={() => speak(b.line.hanzi, "log-" + i)} active={speakingId === "log-" + i} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {done && (
          <motion.div className="talk-done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Lanterns />
            <motion.span className="big-seal" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -5 }} transition={{ type: "spring", stiffness: 220, damping: 12 }}>好</motion.span>
            <Stars count={stars} size={26} />
            <p className="muted">{mistakes === 0 ? "Perfect conversation!" : `${mistakes} mistake${mistakes === 1 ? "" : "s"} along the way.`}</p>
            <div className="deck-actions">
              <button className="deck-action deck-action--again" onClick={restart}>Replay</button>
              {onNext && <button className="deck-action deck-action--got" onClick={onNext}>Next scene →</button>}
            </div>
          </motion.div>
        )}
        <div ref={endRef} />
      </div>
      {!done && (
        <div className="talk-replies">
          {hint && <p className="talk-hint">💡 {hint}</p>}
          {replies.map((r, i) => {
            const isWrong = wrong.includes(r.say.hanzi);
            return (
              <button key={r.say.hanzi} className={"talk-reply" + (isWrong ? " talk-reply--wrong" : "")} disabled={isWrong} onClick={() => pick(i)}>
                <Hanzi hanzi={r.say.hanzi} pinyin={r.say.pinyin} className="reply-hanzi" />
                <Pinyin pinyin={r.say.pinyin} className="reply-pinyin" />
                {showEnglish && <small className="reply-en">{r.say.english}</small>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
