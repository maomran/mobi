import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONVERSATIONS, type Conversation } from "../data/conversations";
import { STORIES, STORY_TOPICS } from "../data/stories-index";
import { useSpeech } from "../hooks/useSpeech";
import type { Line } from "../types";
import { shuffle } from "../utils/shuffle";
import { Lanterns } from "./Ambient";
import { CAST, Character, type Mood } from "./Character";
import { SceneBackdrop, Taxi } from "./Scenes";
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

const TOPIC_ICONS: Record<string, string> = {
  Fables: "🦊", Legends: "🐉", Festivals: "🏮", "Daily life": "🏠", Animals: "🐼", School: "🏫",
  Family: "👨‍👩‍👧", Friendship: "🤝", Travel: "🧳", Food: "🥟", "Work & city": "🏙️", "Sports & hobbies": "⚽",
};

let lastTopic = "All";

export function TalkList({ stars, onSelect, onStory }: { stars: Record<string, number>; onSelect: (id: string) => void; onStory: (id: string) => void }) {
  const [topic, setTopicState] = useState(lastTopic);
  const setTopic = (t: string) => { lastTopic = t; setTopicState(t); };
  const shown = useMemo(() => (topic === "All" ? STORIES : STORIES.filter((s) => (s.topic ?? "Other") === topic)), [topic]);
  const done = STORIES.filter((s) => (stars["story-" + s.id] ?? 0) > 0).length;
  return (
    <div className="list">
      <h2 className="section-title"><span lang="zh-CN">故事</span> Stories <span className="section-count">{done}/{STORIES.length}</span></h2>
      <p className="hint">Animated picture stories. Read, listen, and answer questions as you go.</p>
      <div className="chip-row" role="tablist">
        {["All", ...STORY_TOPICS].map((t) => (
          <button key={t} role="tab" aria-selected={topic === t} className={"chip" + (topic === t ? " chip--on" : "")} onClick={() => setTopic(t)}>
            {t === "All" ? "✨" : TOPIC_ICONS[t] ?? "📖"} {t}
          </button>
        ))}
      </div>
      <div className="story-shelf">
        {shown.map((st, i) => (
          <motion.button
            key={st.id}
            className="story-card"
            onClick={() => onStory(st.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i, 12) * 0.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <motion.span className="story-card-cover" animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4 + (i % 5) * 0.4, repeat: Infinity }}>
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
          <span className="talk-scene talk-scene--person"><Character look={CAST[c.npc.cast]} bust /><span className="talk-scene-icon">{c.icon}</span></span>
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

/** Rough speaking time for the talk animation when no voice is available. */
const talkMs = (text: string) => Math.max(1200, text.length * 230);

function Stage({ c, nodeId, talker, npcMood, youMood, entered, lastLine, done }: {
  c: Conversation; nodeId: string; talker: "npc" | "you" | null; npcMood: Mood; youMood: Mood; entered: boolean; lastLine: Bubble | null; done: boolean;
}) {
  const npcLook = CAST[c.npc.cast] ?? CAST.waiter;
  const isTaxi = c.scene === "street";
  // Taxi: you get in after the first reply, ride, then step out at the end.
  const youInCar = isTaxi && nodeId !== "start" && !done;
  const driving = isTaxi && nodeId === "hurry";

  const bubble = lastLine && (
    <AnimatePresence mode="wait">
      <motion.div
        key={lastLine.line.hanzi}
        className={"stage-bubble stage-bubble--" + lastLine.who}
        initial={{ opacity: 0, scale: 0.6, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Hanzi hanzi={lastLine.line.hanzi} pinyin={lastLine.line.pinyin} />
      </motion.div>
    </AnimatePresence>
  );

  return (
    <div className="talk-stage">
      <SceneBackdrop id={c.scene} driving={driving} />
      {isTaxi ? (
        <motion.div className="taxi-slot" initial={{ x: "120%" }} animate={{ x: driving ? ["0%", "-2%", "0%"] : "0%" }}
          transition={driving ? { duration: 0.5, repeat: Infinity } : { duration: 1.6, ease: "easeOut" }}>
          <Taxi driving={driving}>
            <div className="taxi-seat taxi-seat--driver"><Character look={npcLook} bust talking={talker === "npc"} mood={npcMood} /></div>
            {youInCar && <div className="taxi-seat taxi-seat--you"><Character look={CAST.you} bust talking={talker === "you"} mood={youMood} /></div>}
          </Taxi>
        </motion.div>
      ) : (
        <motion.div
          className="actor-slot actor-slot--npc"
          initial={{ left: "112%" }}
          animate={{ left: "72%" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Character look={npcLook} talking={talker === "npc"} walking={!entered} mood={npcMood} />
          <span className="actor-name">{c.npc.name}</span>
        </motion.div>
      )}
      <AnimatePresence>
        {!youInCar && (
          <motion.div className="actor-slot actor-slot--you" initial={{ left: isTaxi && done ? "60%" : "24%", opacity: 1 }} animate={{ left: "24%", opacity: 1 }} exit={{ left: "55%", opacity: 0 }} transition={{ duration: 0.9 }}>
            <Character look={CAST.you} talking={talker === "you"} mood={youMood} />
            <span className="actor-name">You · 我</span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className={"stage-bubble-anchor stage-bubble-anchor--" + (lastLine?.who ?? "npc") + (isTaxi ? " is-taxi" : "")}>{bubble}</div>
    </div>
  );
}

export function TalkPlayer({ conversation, onFinish, onNext }: { conversation: Conversation; onFinish: (id: string, stars: number) => void; onNext: (() => void) | null }) {
  const { speak, speakSeq, speakingId, hasVoice } = useSpeech();
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [nodeId, setNodeId] = useState("start");
  const [log, setLog] = useState<Bubble[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [hint, setHint] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [showEnglish, setShowEnglish] = useState(true);
  const [npcMood, setNpcMood] = useState<Mood>("neutral");
  const [fakeTalker, setFakeTalker] = useState<"npc" | "you" | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const node = conversation.nodes[nodeId];
  const replies = useMemo(() => shuffle(node.replies ?? []), [node, run]);
  const done = started && !node.replies;
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const talker: "npc" | "you" | null = speakingId?.startsWith("npc") ? "npc" : speakingId?.startsWith("you") ? "you" : fakeTalker;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [log, hint, done]);
  useEffect(() => {
    if (done) {
      onFinish(conversation.id, stars);
      setNpcMood("cheer");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms));
  }

  /** Mouth animation when the device can't speak. */
  function mimeTalk(seq: { who: "npc" | "you"; text: string }[]) {
    if (hasVoice) return;
    let t = 0;
    seq.forEach((s) => {
      later(() => setFakeTalker(s.who), t);
      t += talkMs(s.text);
    });
    later(() => setFakeTalker(null), t);
  }

  function begin() {
    setStarted(true);
    // The other person walks in, then speaks.
    later(() => {
      setEntered(true);
      const first = conversation.nodes.start.npc;
      setLog([{ who: "npc", line: first }]);
      speakSeq([{ text: first.hanzi, id: "npc-start" }]);
      mimeTalk([{ who: "npc", text: first.hanzi }]);
    }, 1500);
  }

  function restart() {
    timers.current.forEach(clearTimeout);
    setRun((r) => r + 1);
    setNodeId("start");
    setWrong([]);
    setHint(null);
    setMistakes(0);
    setNpcMood("neutral");
    setLog([{ who: "npc", line: conversation.nodes.start.npc }]);
    speakSeq([{ text: conversation.nodes.start.npc.hanzi, id: "npc-start" }]);
  }

  function pick(i: number) {
    const r = replies[i];
    if (r.bad) {
      setWrong((w) => [...w, r.say.hanzi]);
      setHint(r.bad);
      setMistakes((m) => m + 1);
      setNpcMood("confused");
      later(() => setNpcMood("neutral"), 1800);
      return;
    }
    const next = conversation.nodes[r.next!];
    setLog((l) => [...l, { who: "you", line: r.say }]);
    setWrong([]);
    setHint(null);
    setNpcMood("happy");
    // You say your line, then they answer.
    speakSeq([{ text: r.say.hanzi, id: "you-" + r.next }, { text: next.npc.hanzi, id: "npc-" + r.next }]);
    mimeTalk([{ who: "you", text: r.say.hanzi }, { who: "npc", text: next.npc.hanzi }]);
    const delay = hasVoice ? 900 + r.say.hanzi.length * 160 : talkMs(r.say.hanzi);
    later(() => {
      setLog((l) => [...l, { who: "npc", line: next.npc }]);
      setNodeId(r.next!);
      setNpcMood(next.replies ? "neutral" : "cheer");
    }, delay);
  }

  const lastLine = log[log.length - 1] ?? null;

  return (
    <div className="talk">
      <Stage c={conversation} nodeId={nodeId} talker={talker} npcMood={npcMood} youMood={done ? "cheer" : "neutral"} entered={entered} lastLine={started ? lastLine : null} done={done} />

      {!started ? (
        <div className="talk-intro talk-intro--compact">
          <p className="talk-intro-title" lang="zh-CN">{conversation.chinese}</p>
          <p className="muted">{conversation.intro}</p>
          <button className="primary-button" onClick={begin}>Start conversation</button>
        </div>
      ) : (
        <>
          <label className="toggle-row toggle-row--compact">
            <input type="checkbox" checked={showEnglish} onChange={(e) => setShowEnglish(e.target.checked)} />
            <span>Show English</span>
          </label>
          <div className="talk-log">
            <AnimatePresence initial={false}>
              {log.map((b, i) => (
                <motion.div key={run + "-" + i} className={"bubble-row bubble-row--" + b.who} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                  <div className={"bubble bubble--" + b.who}>
                    <Hanzi hanzi={b.line.hanzi} pinyin={b.line.pinyin} className="bubble-hanzi" onCharTap={(ch) => speak(ch, "ch")} />
                    <Pinyin pinyin={b.line.pinyin} className="bubble-pinyin" />
                    {showEnglish && <span className="bubble-en">{b.line.english}</span>}
                    <SpeakButton size={16} onClick={() => speak(b.line.hanzi, (b.who === "npc" ? "npc-log-" : "you-log-") + i)} active={speakingId?.endsWith("log-" + i)} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {done && (
              <motion.div className="talk-done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
                <Lanterns />
                <motion.span className="big-seal" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -5 }} transition={{ type: "spring", stiffness: 220, damping: 12, delay: 0.4 }}>好</motion.span>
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
          {!done && log.length > 0 && log[log.length - 1].who === "npc" && (
            <div className="talk-replies">
              <p className="talk-prompt">What do you say?</p>
              {hint && <motion.p className="talk-hint" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>💡 {hint}</motion.p>}
              {replies.map((r, i) => {
                const isWrong = wrong.includes(r.say.hanzi);
                return (
                  <motion.button
                    key={nodeId + r.say.hanzi}
                    className={"talk-reply" + (isWrong ? " talk-reply--wrong" : "")}
                    disabled={isWrong}
                    onClick={() => pick(i)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isWrong ? { opacity: 1, x: [0, -8, 8, -4, 4, 0] } : { opacity: 1, x: 0 }}
                    transition={{ delay: isWrong ? 0 : i * 0.08 }}
                  >
                    <Hanzi hanzi={r.say.hanzi} pinyin={r.say.pinyin} className="reply-hanzi" />
                    <Pinyin pinyin={r.say.pinyin} className="reply-pinyin" />
                    {showEnglish && <small className="reply-en">{r.say.english}</small>}
                  </motion.button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
