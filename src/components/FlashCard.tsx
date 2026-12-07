import { useSettings } from "../hooks/settings";
import { isQA, type LearnableItem, type Line } from "../types";
import { Hanzi, Pinyin } from "./Hanzi";
import { SpeakButton } from "./SpeakButton";

interface Props {
  item: LearnableItem;
  flipped: boolean;
  onFlip: () => void;
  speak: (text: string, id: string) => void;
  speakingId: string | null;
}

function LineBlock({ line, showPinyin, big }: { line: Line; showPinyin: boolean; big?: boolean }) {
  return (
    <>
      <Hanzi hanzi={line.hanzi} pinyin={line.pinyin} className={big ? "card-hanzi card-hanzi--big" : "card-hanzi"} />
      {showPinyin ? <Pinyin pinyin={line.pinyin} className="card-pinyin" /> : <span className="card-pinyin card-pinyin--hidden">· · ·</span>}
    </>
  );
}

export function FlashCard({ item, flipped, onFlip, speak, speakingId }: Props) {
  const [{ pinyinOnFront }] = useSettings();
  const front = isQA(item) ? item.q : item;
  const big = !isQA(item) && item.hanzi.length <= 3;

  return (
    <div className={"flashcard" + (flipped ? " flashcard--flipped" : "")} onClick={onFlip} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onFlip()}>
      <div className="flashcard-inner">
        <div className="flashcard-face flashcard-front">
          <span className="card-corner card-corner--tl" />
          <span className="card-corner card-corner--br" />
          {isQA(item) && <span className="card-kicker">问 · Question</span>}
          <LineBlock line={front} showPinyin={pinyinOnFront} big={big} />
          <SpeakButton onClick={() => speak(front.hanzi, item.id + ":f")} active={speakingId === item.id + ":f"} />
          <span className="card-hint">Tap to reveal</span>
        </div>
        <div className="flashcard-face flashcard-back">
          <span className="card-corner card-corner--tl" />
          <span className="card-corner card-corner--br" />
          {isQA(item) ? (
            <>
              <span className="card-kicker">{item.q.english}</span>
              <span className="card-divider">答 · Answer</span>
              <LineBlock line={item.a} showPinyin />
              <span className="card-english">{item.a.english}</span>
              <SpeakButton onClick={() => speak(item.a.hanzi, item.id + ":b")} active={speakingId === item.id + ":b"} />
            </>
          ) : (
            <>
              <LineBlock line={item} showPinyin big={big} />
              <span className="card-english">{item.english}</span>
              <SpeakButton onClick={() => speak(item.hanzi, item.id + ":b")} active={speakingId === item.id + ":b"} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
