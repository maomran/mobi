const TONE_MARKS: Record<string, number> = {};
["āēīōūǖ", "áéíóúǘ", "ǎěǐǒǔǚ", "àèìòùǜ"].forEach((set, i) => {
  for (const ch of set) TONE_MARKS[ch] = i + 1;
});

/** Tone 1-4 from a pinyin syllable's diacritic, or 5 for the neutral tone. */
export function toneOf(syllable: string): number {
  for (const ch of syllable) if (TONE_MARKS[ch]) return TONE_MARKS[ch];
  return 5;
}

const STRIP: Record<string, string> = {};
["āáǎà", "ēéěè", "īíǐì", "ōóǒò", "ūúǔù", "ǖǘǚǜ"].forEach((set, i) => {
  for (const ch of set) STRIP[ch] = "aeiouü"[i];
});

/** Pinyin with tone marks removed (nǐ → ni). */
export function stripTones(syllable: string): string {
  return [...syllable].map((c) => STRIP[c] ?? c).join("");
}

/** Pinyin with the tone mark of a syllable replaced (for the tone trainer). */
export function withTone(syllable: string, tone: number): string {
  const plain = stripTones(syllable);
  if (tone === 5) return plain;
  const marks: Record<string, string> = { a: "āáǎà", e: "ēéěè", i: "īíǐì", o: "ōóǒò", u: "ūúǔù", ü: "ǖǘǚǜ" };
  // Standard placement: a/e first, then the o of "ou", else the last vowel.
  let idx = plain.search(/[ae]/);
  if (idx < 0) idx = plain.indexOf("ou");
  if (idx < 0) {
    for (let i = plain.length - 1; i >= 0; i--) if (marks[plain[i]]) { idx = i; break; }
  }
  if (idx < 0) return plain;
  return plain.slice(0, idx) + marks[plain[idx]][tone - 1] + plain.slice(idx + 1);
}

export const isHanzi = (ch: string) => /[一-鿿]/.test(ch);

export interface Glyph {
  ch: string;
  syllable?: string;
  tone?: number;
}

/** Pairs each Chinese character with its pinyin syllable (one per character). */
export function align(hanzi: string, pinyin: string): Glyph[] {
  const syllables = pinyin
    .replace(/[^a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const count = [...hanzi].filter(isHanzi).length;
  const ok = count === syllables.length;
  let s = 0;
  return [...hanzi].map((ch) => {
    if (!isHanzi(ch) || !ok) return { ch };
    const syllable = syllables[s++];
    return { ch, syllable, tone: toneOf(syllable) };
  });
}

export const CHINESE_NUMERALS = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];

/** 1–99 as Chinese numerals (十一, 二十, 三十五). */
export function chineseNumber(n: number): string {
  if (n <= 10) return CHINESE_NUMERALS[n];
  const tens = Math.floor(n / 10), ones = n % 10;
  return (tens > 1 ? CHINESE_NUMERALS[tens] : "") + "十" + (ones ? CHINESE_NUMERALS[ones] : "");
}
