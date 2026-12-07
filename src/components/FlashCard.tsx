import { motion } from "framer-motion";
import { useSettings } from "../hooks/settings";
import { isQA, type LearnableItem, type Line } from "../types";
import { CardVisual } from "./CardVisual";
import { Hanzi, Pinyin } from "./Hanzi";
import { SpeakButton } from "./SpeakButton";

interface Props {
  item: LearnableItem;
  speak: (text: string, id: string) => void;
  speakingId: string | null;
  /** Peeking cards behind the top one are static. */
  still?: boolean;
}

function Block({ line, big, speak, id, speakingId, still }: { line: Line; big?: boolean; speak: Props["speak"]; id: string; speakingId: string | null; still?: boolean }) {
  const [{ pinyinOnFront }] = useSettings();
  return (
    <div className="card-block">
      <Hanzi
        hanzi={line.hanzi}
        pinyin={line.pinyin}
        className={big ? "card-hanzi card-hanzi--big" : "card-hanzi"}
        reveal={!still}
        onCharTap={still ? undefined : (ch) => speak(ch, id + ":" + ch)}
      />
      {pinyinOnFront && <Pinyin pinyin={line.pinyin} className="card-pinyin" />}
      <motion.span
        className="card-english"
        initial={still ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: still ? 0 : 0.25 + line.hanzi.length * 0.04 }}
      >
        {line.english}
      </motion.span>
      <SpeakButton onClick={() => speak(line.hanzi, id)} active={speakingId === id} />
    </div>
  );
}

/** A study card: Chinese, pinyin and English shown together — no flipping. */
export function FlashCard({ item, speak, speakingId, still }: Props) {
  const big = !isQA(item) && item.hanzi.length <= 3;
  return (
    <div className="flashcard-face flashcard-study">
      <span className="card-corner card-corner--tl" />
      <span className="card-corner card-corner--br" />
      <CardVisual item={item} speakingId={speakingId} still={still} />
      {isQA(item) ? (
        <>
          <span className="card-divider">问 · Question</span>
          <Block line={item.q} speak={speak} id={item.id + ":q"} speakingId={speakingId} still={still} />
          <span className="card-divider">答 · Answer</span>
          <Block line={item.a} speak={speak} id={item.id + ":a"} speakingId={speakingId} still={still} />
        </>
      ) : (
        <Block line={item} big={big} speak={speak} id={item.id} speakingId={speakingId} still={still} />
      )}
      {!still && <span className="card-hint">Tap a character to hear it · swipe → when you know it</span>}
    </div>
  );
}
