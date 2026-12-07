import { useSettings } from "../hooks/settings";
import { align } from "../utils/pinyin";

interface Props {
  hanzi: string;
  pinyin: string;
  className?: string;
}

/** Chinese text, each character coloured by its tone when enabled. */
export function Hanzi({ hanzi, pinyin, className = "" }: Props) {
  const [{ toneColors }] = useSettings();
  if (!toneColors) return <span className={"hanzi " + className} lang="zh-CN">{hanzi}</span>;
  return (
    <span className={"hanzi " + className} lang="zh-CN">
      {align(hanzi, pinyin).map((g, i) => (
        <span key={i} className={g.tone ? `t${g.tone}` : undefined}>
          {g.ch}
        </span>
      ))}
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
