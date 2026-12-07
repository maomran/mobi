import { animate, motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { useRef } from "react";
import { useSpeech } from "../hooks/useSpeech";
import type { LearnableItem } from "../types";
import { FlashCard } from "./FlashCard";
import { Lanterns } from "./Ambient";

interface CardHandle {
  fly: (dir: "left" | "right") => void;
}

const DraggableCard = forwardRef<CardHandle, { children: React.ReactNode; onSwiped: (d: "left" | "right") => void }>(
  function DraggableCard({ children, onSwiped }, ref) {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-14, 14]);
    const gotOpacity = useTransform(x, [20, 120], [0, 1]);
    const againOpacity = useTransform(x, [-120, -20], [1, 0]);
    const [locked, setLocked] = useState(false);

    const fly = useCallback(
      (dir: "left" | "right") => {
        setLocked(true);
        animate(x, dir === "right" ? 600 : -600, { duration: 0.28, ease: "easeIn" }).then(() => onSwiped(dir));
      },
      [x, onSwiped]
    );
    useImperativeHandle(ref, () => ({ fly }), [fly]);

    function onDragEnd(_: unknown, info: PanInfo) {
      if (info.offset.x > 90 || info.velocity.x > 600) fly("right");
      else if (info.offset.x < -90 || info.velocity.x < -600) fly("left");
      else animate(x, 0, { type: "spring", stiffness: 350, damping: 28 });
    }

    return (
      <motion.div
        className="deck-card-active"
        style={{ x, rotate, zIndex: 10 }}
        drag={locked ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.85}
        onDragEnd={onDragEnd}
        whileDrag={{ scale: 1.03 }}
      >
        <motion.span className="seal-badge seal-badge--got" style={{ opacity: gotOpacity }}>会<small>Got it</small></motion.span>
        <motion.span className="seal-badge seal-badge--again" style={{ opacity: againOpacity }}>练<small>Again</small></motion.span>
        {children}
      </motion.div>
    );
  }
);

interface Props {
  items: LearnableItem[];
  onLearn: (item: LearnableItem) => void;
  onAgain: (id: string) => void;
  onComplete: () => void;
}

export function CardDeck({ items, onLearn, onAgain, onComplete }: Props) {
  // Seeded once; the parent remounts the deck (via key) when the lesson changes.
  const [queue, setQueue] = useState(items);
  const [cardKey, setCardKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const cardRef = useRef<CardHandle>(null);
  const { speak, speakingId } = useSpeech();

  if (queue.length === 0) {
    return (
      <div className="deck-empty">
        <Lanterns />
        <motion.span className="big-seal" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -5 }} transition={{ type: "spring", stiffness: 260, damping: 14 }}>成</motion.span>
        <p className="deck-empty-title">Lesson complete!</p>
        <p className="muted">Every card here is marked as learned.</p>
        <button className="primary-button" onClick={onComplete}>Take the quiz</button>
      </div>
    );
  }

  const [top, ...others] = queue;
  const peek = others.slice(0, 2);

  function handleSwiped(dir: "left" | "right") {
    if (dir === "right") onLearn(top);
    else onAgain(top.id);
    setQueue((prev) => {
      const [first, ...rest] = prev;
      return dir === "right" ? rest : [...rest, first];
    });
    setCardKey((k) => k + 1);
    setBusy(false);
  }

  function trigger(dir: "left" | "right") {
    if (busy) return;
    setBusy(true);
    cardRef.current?.fly(dir);
  }

  const noop = () => {};

  return (
    <div className="deck">
      <p className="deck-count">{queue.length} card{queue.length === 1 ? "" : "s"} to go</p>
      <div className="deck-stack">
        {peek
          .slice()
          .reverse()
          .map((item, i) => (
            <div
              key={item.id}
              className="deck-card-peek"
              style={{ transform: `translateY(${(peek.length - i) * 10}px) scale(${1 - (peek.length - i) * 0.04})`, zIndex: i }}
            >
              <FlashCard item={item} speak={noop} speakingId={null} still />
            </div>
          ))}
        <DraggableCard key={top.id + cardKey} ref={cardRef} onSwiped={handleSwiped}>
          <FlashCard item={top} speak={speak} speakingId={speakingId} />
        </DraggableCard>
      </div>
      <div className="deck-actions">
        <button className="deck-action deck-action--again" onClick={() => trigger("left")} disabled={busy}>
          ↺ Still learning
        </button>
        <button className="deck-action deck-action--got" onClick={() => trigger("right")} disabled={busy}>
          Got it ✓
        </button>
      </div>
    </div>
  );
}
