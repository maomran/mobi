import { motion } from "framer-motion";
import { useSettings } from "../hooks/settings";
import { align } from "../utils/pinyin";

interface Props {
  hanzi: string;
  pinyin: string;
  className?: string;
  /** Tap a character to hear it on its own. */
  onCharTap?: (ch: string) => void;
  /** Characters bleed in like ink, one after another. */
  reveal?: boolean;
}

/** Chinese text, each character coloured by its tone when enabled. */
export function Hanzi({ hanzi, pinyin, className = "", onCharTap, reveal }: Props) {
  const [{ toneColors }] = useSettings();
  const glyphs = align(hanzi, pinyin);
  if (!onCharTap && !reveal) {
    if (!toneColors) return <span className={"hanzi " + className} lang="zh-CN">{hanzi}</span>;
    return (
      <span className={"hanzi " + className} lang="zh-CN">
        {glyphs.map((g, i) => <span key={i} className={g.tone ? `t${g.tone}` : undefined}>{g.ch}</span>)}
      </span>
    );
  }
  return (
    <span className={"hanzi " + className} lang="zh-CN">
      {glyphs.map((g, i) => {
        const cls = (toneColors && g.tone ? `t${g.tone} ` : "") + (onCharTap && g.syllable ? "hz-tap" : "");
        return (
          <motion.span
            key={i}
            className={cls || undefined}
            initial={reveal ? { opacity: 0, filter: "blur(8px)", scale: 1.35 } : false}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            transition={{ delay: reveal ? i * 0.07 : 0, duration: 0.45, ease: "easeOut" }}
            whileTap={onCharTap && g.syllable ? { scale: 1.3, rotate: -6 } : undefined}
            onClick={
              onCharTap && g.syllable
                ? (e) => {
                    e.stopPropagation();
                    onCharTap(g.ch);
                  }
                : undefined
            }
            onPointerDownCapture={onCharTap && g.syllable ? (e) => e.stopPropagation() : undefined}
            title={g.syllable}
          >
            {g.ch}
          </motion.span>
        );
      })}
    </span>
  );
}

/** Pinyin with each syllable coloured by tone. */
export function Pinyin({ pinyin, className = "" }: { pinyin: string; className?: string }) {
  const [{ toneColors }] = useSettings();
  if (!toneColors) return <span className={"pinyin " + className}>{pinyin}</span>;
  const parts = pinyin.split(/(\s+)/);
  return (
    <span className={"pinyin " + className}>
      {parts.map((p, i) => {
        const tone = /[āēīōūǖ]/.test(p) ? 1 : /[áéíóúǘ]/.test(p) ? 2 : /[ǎěǐǒǔǚ]/.test(p) ? 3 : /[àèìòùǜ]/.test(p) ? 4 : 5;
        return /\S/.test(p) ? <span key={i} className={`t${tone}`}>{p}</span> : p;
      })}
    </span>
  );
}
