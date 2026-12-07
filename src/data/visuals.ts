import { MORE_LESSONS } from "./lessons-all-more";
import { parts } from "./lessons-more";
// A picture for every study card, in the same order as the rows in lessons.ts.

export const LESSON_ICONS: Record<number, string> = {
  1: "👋", 2: "🙋", 3: "🔢", 4: "👨‍👩‍👧", 5: "🥟", 6: "🕰️", 7: "🚇", 8: "🛍️", 9: "🏠", 10: "🌦️",
};

const W: Record<number, string[]> = {
  1: ["👋", "🙇", "🌅", "🌆", "🌙", "🚶", "🙏", "😊", "😔", "👌", "🤲", "📅"],
  2: ["🙋", "👉", "👨", "👩", "📛", "🗣️", "👩‍🏫", "🧑‍🎓", "🤝", "🇨🇳", "🇺🇸", "🧍"],
  3: ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟", "🎂", "💯"],
  4: ["🏠", "👨", "👩", "🧑", "👱‍♀️", "👦", "👧", "👴", "👵", "👨‍👦", "👩‍👧", "👶"],
  5: ["🍽️", "🥤", "💧", "🍵", "☕", "🍚", "🍜", "🥟", "🫓", "🍗", "🥬", "😋"],
  6: ["📅", "⏭️", "⏮️", "⏱️", "🌅", "🌃", "🗓️", "🎉", "🕒", "⏲️", "🎆", "🌕"],
  7: ["🗺️", "📍", "👉", "⬅️", "➡️", "⬆️", "🚇", "🚕", "🚉", "✈️", "🏨", "🛣️"],
  8: ["🛒", "🏷️", "💰", "💴", "🔢", "💎", "🪙", "🏬", "👕", "🐘", "🐁", "💳"],
  9: ["⏰", "😴", "💼", "📚", "📖", "🏢", "🏡", "🛁", "🍳", "📱", "💻", "❤️"],
  10: ["😄", "🥱", "🤤", "🏃", "😠", "💕", "🌤️", "🥵", "🥶", "🌧️", "☀️", "‼️"],
};

const P: Record<number, string[]> = {
  1: ["🤔", "😊", "👉", "🤗", "🤝", "✈️", "🍀", "👋"],
  2: ["📛", "🙋", "🌏", "🇺🇸", "🗣️", "🤏", "🤝", "🎒"],
  3: ["📞", "🎂", "🧒", "👥", "🍎", "🔁", "🇨🇳", "💴"],
  4: ["👨‍👩‍👧‍👦", "👪", "🧑", "👩‍⚕️", "👶", "💼", "👧", "❤️"],
  5: ["🤤", "🍵", "🙋", "😋", "🌶️", "🧾", "🍽️", "🥂"],
  6: ["⏰", "🕞", "📅", "👋", "🏢", "🌅", "✋", "⌛"],
  7: ["🚻", "🚇", "⬅️", "➡️", "📏", "✈️", "🛑", "🧭"],
  8: ["🏷️", "😱", "🤏", "📲", "👀", "🔍", "☝️", "👗"],
  9: ["🛏️", "📚", "🎨", "🎬", "🏃", "👫", "🍳", "📋"],
  10: ["🌦️", "🥵", "🌧️", "🥱", "😌", "😄", "💪", "🎉"],
};

/** Card id (w3-04, p7-02) → emoji. */
export function iconFor(id: string): string | undefined {
  const m = /^([wp])(\d+)-(\d+)$/.exec(id);
  if (!m) return undefined;
  const table = m[1] === "w" ? W : P;
  return table[Number(m[2])]?.[Number(m[3]) - 1];
}

for (const m of MORE_LESSONS) {
  LESSON_ICONS[m.id] = m.icon;
  W[m.id] = m.words.map((x) => parts(x).icon);
  P[m.id] = m.phrases.map((x) => parts(x).icon);
}

/** Two different people for each Q&A card. */
const PAIRS: [string, string][] = [
  ["student", "girl"], ["xiaoli", "you"], ["grandma", "student"], ["you", "boss"], ["girl", "driver"], ["waiter", "xiaoli"],
];
export function qaCast(id: string): [string, string] {
  const n = Number(/(\d+)$/.exec(id)?.[1] ?? 0) + Number(/qa(\d+)/.exec(id)?.[1] ?? 0);
  return PAIRS[n % PAIRS.length];
}
