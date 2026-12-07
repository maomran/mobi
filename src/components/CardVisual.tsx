import { motion } from "framer-motion";
import { iconFor, qaCast } from "../data/visuals";
import { isQA, type LearnableItem } from "../types";
import { CAST, Character } from "./Character";

/** The picture at the top of a study card. */
export function CardVisual({ item, speakingId, still }: { item: LearnableItem; speakingId: string | null; still?: boolean }) {
  if (isQA(item)) {
    const [a, b] = qaCast(item.id);
    const asking = speakingId === item.id + ":q";
    const answering = speakingId === item.id + ":a";
    return (
      <div className="card-visual card-visual--qa">
        <motion.div className="qa-person" initial={still ? false : { x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
          <Character look={CAST[a]} bust talking={asking} mood={answering ? "happy" : "neutral"} />
          <span className="qa-tag">问</span>
        </motion.div>
        <motion.span className="qa-dots" animate={still ? {} : { opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.6, repeat: Infinity }}>
          · · ·
        </motion.span>
        <motion.div className="qa-person" initial={still ? false : { x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.15 }}>
          <Character look={CAST[b]} bust talking={answering} mood={asking ? "happy" : "neutral"} />
          <span className="qa-tag qa-tag--a">答</span>
        </motion.div>
      </div>
    );
  }
  const icon = iconFor(item.id);
  if (!icon) return null;
  return (
    <div className={"card-visual" + (item.track === "words" ? " card-visual--word" : "")}>
      <span className="medallion-ring" />
      <motion.span
        className="medallion-icon"
        initial={still ? false : { scale: 0, rotate: -25 }}
        animate={still ? {} : { scale: 1, rotate: 0, y: [0, -6, 0] }}
        transition={still ? {} : { scale: { type: "spring", stiffness: 260, damping: 14 }, rotate: { type: "spring" }, y: { duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 } }}
      >
        {icon}
      </motion.span>
      {!still && (
        <>
          <motion.span className="sparkle" style={{ left: "22%", top: "20%" }} animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}>✦</motion.span>
          <motion.span className="sparkle" style={{ right: "22%", bottom: "18%" }} animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 1.3 }}>✦</motion.span>
        </>
      )}
    </div>
  );
}
