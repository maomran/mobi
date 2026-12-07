// Animated picture stories. Each scene has a backdrop, moving actors and a few
// narrated lines; an optional question checks understanding before moving on.
import type { Line } from "../types";

export type Anim = "bob" | "hop" | "sway" | "float" | "crawl" | "sleep" | "still";
export type Backdrop = "meadow" | "dusk" | "night" | "rain" | "shop" | "home" | "sunny" | "snow" | "beach" | "city" | "forest" | "school" | "river" | "mountain";
export type Fx = "clouds" | "rain" | "lanterns" | "stars" | "sun" | "moon" | "petals" | "steam" | "snow" | "fireworks";

export interface Actor {
  e: string;
  x: number; // % from left
  y: number; // % from top
  size?: number; // rem
  anim?: Anim;
  flip?: boolean;
}

export interface StoryLine extends Line {
  /** Actor that speaks or acts in this line — it jumps. */
  focus?: number;
  /** Move actors to new positions when this line appears. */
  moves?: { actor: number; x: number; y?: number; anim?: Anim }[];
}

export interface Scene {
  bg: Backdrop;
  fx?: Fx[];
  actors: Actor[];
  lines: StoryLine[];
  question?: { prompt: Line; choices: { text: Line; correct?: boolean }[] };
}

export interface Story {
  id: string;
  title: string;
  chinese: string;
  pinyin: string;
  level: "Beginner" | "Intermediate";
  topic?: string;
  cover: string;
  blurb: string;
  scenes: Scene[];
}

const L = (hanzi: string, pinyin: string, english: string): Line => ({ hanzi, pinyin, english });

export const FIRST_STORIES: Story[] = [
  {
    id: "tortoise",
    topic: "Fables",
    title: "The Tortoise and the Hare",
    chinese: "龟兔赛跑",
    pinyin: "guī tù sài pǎo",
    level: "Beginner",
    cover: "🐢",
    blurb: "A fast rabbit, a slow tortoise and a race through the meadow.",
    scenes: [
      {
        bg: "meadow",
        fx: ["sun", "clouds"],
        actors: [
          { e: "🌳", x: 80, y: 38, size: 4.2, anim: "sway" },
          { e: "🐇", x: 22, y: 62, size: 2.8, anim: "hop" },
          { e: "🐢", x: 42, y: 66, size: 2.6, anim: "crawl", flip: true },
        ],
        lines: [
          { ...L("从前，有一只兔子和一只乌龟。", "cóng qián, yǒu yì zhī tù zi hé yì zhī wū guī.", "Once upon a time, there was a rabbit and a tortoise.") },
          { ...L("兔子跑得很快。", "tù zi pǎo de hěn kuài.", "The rabbit ran very fast."), focus: 1, moves: [{ actor: 1, x: 62 }] },
          { ...L("乌龟走得很慢。", "wū guī zǒu de hěn màn.", "The tortoise walked very slowly."), focus: 2, moves: [{ actor: 2, x: 46 }] },
          { ...L("兔子笑着说：“你太慢了！”", "tù zi xiào zhe shuō: “nǐ tài màn le!”", "The rabbit laughed: “You're too slow!”"), focus: 1 },
        ],
        question: {
          prompt: L("谁跑得很快？", "shéi pǎo de hěn kuài?", "Who runs fast?"),
          choices: [
            { text: L("兔子", "tù zi", "The rabbit"), correct: true },
            { text: L("乌龟", "wū guī", "The tortoise") },
            { text: L("老师", "lǎo shī", "The teacher") },
          ],
        },
      },
      {
        bg: "meadow",
        fx: ["sun", "clouds", "petals"],
        actors: [
          { e: "🌳", x: 58, y: 36, size: 4.6, anim: "sway" },
          { e: "🏁", x: 88, y: 58, size: 2.4, anim: "sway" },
          { e: "🐇", x: 8, y: 62, size: 2.8, anim: "bob" },
          { e: "🐢", x: 16, y: 66, size: 2.6, anim: "bob" },
        ],
        lines: [
          { ...L("乌龟说：“我们比赛吧！”", "wū guī shuō: “wǒ men bǐ sài ba!”", "The tortoise said: “Let's have a race!”"), focus: 3 },
          { ...L("比赛开始了！", "bǐ sài kāi shǐ le!", "The race began!"), moves: [{ actor: 2, x: 52, anim: "hop" }, { actor: 3, x: 26, anim: "crawl" }] },
          { ...L("兔子跑到树下，想：“我先睡觉。”", "tù zi pǎo dào shù xià, xiǎng: “wǒ xiān shuì jiào.”", "The rabbit ran to a tree and thought: “I'll take a nap first.”"), moves: [{ actor: 2, x: 60, y: 64, anim: "sleep" }] },
          { ...L("乌龟一直走，一直走。", "wū guī yì zhí zǒu, yì zhí zǒu.", "The tortoise kept walking and walking."), moves: [{ actor: 3, x: 72, anim: "crawl" }] },
        ],
        question: {
          prompt: L("兔子在树下做什么？", "tù zi zài shù xià zuò shén me?", "What did the rabbit do under the tree?"),
          choices: [
            { text: L("睡觉", "shuì jiào", "Slept"), correct: true },
            { text: L("吃饭", "chī fàn", "Ate a meal") },
            { text: L("喝茶", "hē chá", "Drank tea") },
          ],
        },
      },
      {
        bg: "dusk",
        fx: ["clouds", "petals"],
        actors: [
          { e: "🌳", x: 30, y: 36, size: 4.6, anim: "sway" },
          { e: "🏁", x: 80, y: 58, size: 2.4, anim: "sway" },
          { e: "🐇", x: 34, y: 64, size: 2.8, anim: "sleep" },
          { e: "🐢", x: 70, y: 66, size: 2.6, anim: "crawl" },
        ],
        lines: [
          { ...L("兔子醒了，乌龟已经到了！", "tù zi xǐng le, wū guī yǐ jīng dào le!", "The rabbit woke up — the tortoise had already arrived!"), moves: [{ actor: 2, x: 40, anim: "hop" }, { actor: 3, x: 84, anim: "bob" }] },
          { ...L("乌龟赢了！", "wū guī yíng le!", "The tortoise won!"), focus: 3 },
          { ...L("慢慢来，也能成功。", "màn man lái, yě néng chéng gōng.", "Slow and steady can win too.") },
        ],
      },
    ],
  },
  {
    id: "moon",
    topic: "Festivals",
    title: "The Moon Festival",
    chinese: "中秋节",
    pinyin: "zhōng qiū jié",
    level: "Beginner",
    cover: "🥮",
    blurb: "Xiao Mei visits Grandma for mooncakes under the full moon.",
    scenes: [
      {
        bg: "home",
        fx: ["lanterns"],
        actors: [
          { e: "🏠", x: 74, y: 40, size: 4.4, anim: "still" },
          { e: "👧", x: 14, y: 62, size: 2.6, anim: "bob" },
          { e: "👨‍👩‍👦", x: 30, y: 62, size: 2.6, anim: "bob" },
          { e: "👵", x: 66, y: 62, size: 2.6, anim: "sway" },
        ],
        lines: [
          { ...L("今天是中秋节。", "jīn tiān shì zhōng qiū jié.", "Today is the Mid-Autumn Festival.") },
          { ...L("小美和家人一起回奶奶家。", "xiǎo měi hé jiā rén yì qǐ huí nǎi nai jiā.", "Xiao Mei goes to Grandma's house with her family."), moves: [{ actor: 1, x: 44 }, { actor: 2, x: 28 }] },
          { ...L("奶奶说：“欢迎回家！”", "nǎi nai shuō: “huān yíng huí jiā!”", "Grandma says: “Welcome home!”"), focus: 3 },
        ],
        question: {
          prompt: L("小美去谁的家？", "xiǎo měi qù shéi de jiā?", "Whose home does Xiao Mei visit?"),
          choices: [
            { text: L("奶奶的家", "nǎi nai de jiā", "Grandma's home"), correct: true },
            { text: L("老师的家", "lǎo shī de jiā", "The teacher's home") },
            { text: L("朋友的家", "péng you de jiā", "A friend's home") },
          ],
        },
      },
      {
        bg: "home",
        fx: ["lanterns", "steam"],
        actors: [
          { e: "🍲", x: 34, y: 56, size: 2.6, anim: "still" },
          { e: "🥟", x: 50, y: 58, size: 2.2, anim: "still" },
          { e: "🥮", x: 64, y: 58, size: 2.4, anim: "float" },
          { e: "👧", x: 16, y: 60, size: 2.6, anim: "bob" },
          { e: "👵", x: 84, y: 60, size: 2.6, anim: "sway", flip: true },
        ],
        lines: [
          { ...L("桌子上有很多好吃的菜。", "zhuō zi shàng yǒu hěn duō hǎo chī de cài.", "There are lots of delicious dishes on the table.") },
          { ...L("还有月饼！", "hái yǒu yuè bǐng!", "And mooncakes too!"), focus: 2 },
          { ...L("小美吃了一个月饼，很甜。", "xiǎo měi chī le yí ge yuè bǐng, hěn tián.", "Xiao Mei eats a mooncake. It's sweet!"), focus: 3, moves: [{ actor: 2, x: 24, y: 50 }] },
        ],
        question: {
          prompt: L("月饼怎么样？", "yuè bǐng zěn me yàng?", "How was the mooncake?"),
          choices: [
            { text: L("很甜", "hěn tián", "Very sweet"), correct: true },
            { text: L("很辣", "hěn là", "Very spicy") },
            { text: L("很冷", "hěn lěng", "Very cold") },
          ],
        },
      },
      {
        bg: "night",
        fx: ["moon", "stars", "lanterns"],
        actors: [
          { e: "👵", x: 30, y: 64, size: 2.6, anim: "sway" },
          { e: "👧", x: 46, y: 64, size: 2.6, anim: "bob" },
          { e: "👨‍👩‍👦", x: 62, y: 64, size: 2.6, anim: "bob" },
          { e: "🐇", x: 84, y: 22, size: 1.6, anim: "float" },
        ],
        lines: [
          { ...L("晚上，大家一起看月亮。", "wǎn shang, dà jiā yì qǐ kàn yuè liang.", "In the evening, everyone looks at the moon together.") },
          { ...L("月亮又大又圆。", "yuè liang yòu dà yòu yuán.", "The moon is big and round."), focus: 3 },
          { ...L("奶奶说：“一家人在一起，最幸福。”", "nǎi nai shuō: “yì jiā rén zài yì qǐ, zuì xìng fú.”", "Grandma says: “Being together as a family is the greatest happiness.”"), focus: 0 },
        ],
      },
    ],
  },
  {
    id: "noodles",
    topic: "Daily life",
    title: "Rainy-day Noodles",
    chinese: "下雨天的面条",
    pinyin: "xià yǔ tiān de miàn tiáo",
    level: "Beginner",
    cover: "🍜",
    blurb: "Caught in the rain, Da Ming finds a warm bowl and a new friend.",
    scenes: [
      {
        bg: "rain",
        fx: ["rain", "clouds"],
        actors: [
          { e: "🏮", x: 82, y: 30, size: 2.2, anim: "sway" },
          { e: "🧑", x: 10, y: 62, size: 2.8, anim: "bob" },
        ],
        lines: [
          { ...L("早上，外面下雨了。", "zǎo shang, wài miàn xià yǔ le.", "In the morning, it was raining outside.") },
          { ...L("大明没有带伞。", "dà míng méi yǒu dài sǎn.", "Da Ming didn't bring an umbrella."), focus: 1, moves: [{ actor: 1, x: 36 }] },
          { ...L("他又冷又饿。", "tā yòu lěng yòu è.", "He was cold and hungry."), focus: 1, moves: [{ actor: 1, x: 56, anim: "crawl" }] },
        ],
        question: {
          prompt: L("大明怎么了？", "dà míng zěn me le?", "What's wrong with Da Ming?"),
          choices: [
            { text: L("又冷又饿", "yòu lěng yòu è", "Cold and hungry"), correct: true },
            { text: L("很高兴", "hěn gāo xìng", "Very happy") },
            { text: L("很热", "hěn rè", "Very hot") },
          ],
        },
      },
      {
        bg: "shop",
        fx: ["steam", "lanterns"],
        actors: [
          { e: "👨‍🍳", x: 78, y: 58, size: 2.8, anim: "sway", flip: true },
          { e: "🧑", x: 10, y: 62, size: 2.8, anim: "bob" },
          { e: "🍜", x: 60, y: 60, size: 2.4, anim: "float" },
          { e: "🐈", x: 104, y: 68, size: 2.2, anim: "bob" },
        ],
        lines: [
          { ...L("他走进一家小面馆。", "tā zǒu jìn yì jiā xiǎo miàn guǎn.", "He walked into a little noodle shop."), moves: [{ actor: 1, x: 38 }] },
          { ...L("老板说：“来一碗热面条吧！”", "lǎo bǎn shuō: “lái yì wǎn rè miàn tiáo ba!”", "The owner said: “Have a bowl of hot noodles!”"), focus: 0, moves: [{ actor: 2, x: 50 }] },
          { ...L("一只小猫坐在他旁边。", "yì zhī xiǎo māo zuò zài tā páng biān.", "A little cat sat down next to him."), focus: 3, moves: [{ actor: 3, x: 24, anim: "sleep" }] },
        ],
        question: {
          prompt: L("谁坐在大明旁边？", "shéi zuò zài dà míng páng biān?", "Who sat next to Da Ming?"),
          choices: [
            { text: L("一只小猫", "yì zhī xiǎo māo", "A little cat"), correct: true },
            { text: L("老板", "lǎo bǎn", "The owner") },
            { text: L("他妈妈", "tā mā ma", "His mom") },
          ],
        },
      },
      {
        bg: "sunny",
        fx: ["sun", "clouds", "petals"],
        actors: [
          { e: "🧑", x: 36, y: 62, size: 2.8, anim: "hop" },
          { e: "🐈", x: 54, y: 68, size: 2.2, anim: "hop" },
          { e: "🌈", x: 70, y: 22, size: 3.6, anim: "float" },
        ],
        lines: [
          { ...L("吃完面条，雨停了。", "chī wán miàn tiáo, yǔ tíng le.", "When he finished his noodles, the rain had stopped.") },
          { ...L("太阳出来了！", "tài yáng chū lái le!", "The sun came out!"), focus: 2 },
          { ...L("大明笑了：“今天真是好天气！”", "dà míng xiào le: “jīn tiān zhēn shì hǎo tiān qì!”", "Da Ming smiled: “What lovely weather today!”"), focus: 0 },
        ],
      },
    ],
  },
];

// ───────── compact story format ─────────
// Actors: "^🌳 🐇 🐢" — ^ marks scenery (placed high, swaying); others stand on
// the ground, spread evenly. Lines: "汉字|pīn yīn|English", optionally prefixed
// by "@2" (actor 2 jumps) and ">2:70" (actor 2 moves to x=70%).
// Choices: the first one is correct (they are shuffled when shown).

const tri = (s: string): Line => {
  const [hanzi, pinyin, english] = s.split("|");
  return { hanzi, pinyin, english };
};

export function sc(bg: Backdrop, fx: string, actors: string, lines: string[], q?: string, choices?: string[]): Scene {
  const toks = actors.split(/\s+/).filter(Boolean);
  const nP = toks.filter((t) => t.startsWith("^")).length;
  const nC = toks.length - nP;
  let pi = 0;
  let ci = 0;
  return {
    bg,
    fx: fx.split(/\s+/).filter(Boolean) as Fx[],
    actors: toks.map((t): Actor =>
      t.startsWith("^")
        ? { e: t.slice(1), x: nP === 1 ? 80 : 14 + (pi++ * 72) / (nP - 1), y: 34, size: 3.8, anim: "sway" }
        : { e: t, x: nC === 1 ? 42 : 18 + (ci++ * 64) / (nC - 1), y: 64, size: 2.7, anim: "bob" }
    ),
    lines: lines.map((raw) => {
      const line: StoryLine = { hanzi: "", pinyin: "", english: "" };
      let rest = raw;
      for (;;) {
        const m = /^([@>])(\d+)(?::(\d+))?\s+/.exec(rest);
        if (!m) break;
        if (m[1] === "@") line.focus = Number(m[2]);
        else (line.moves ??= []).push({ actor: Number(m[2]), x: Number(m[3]), anim: "hop" });
        rest = rest.slice(m[0].length);
      }
      return { ...line, ...tri(rest) };
    }),
    question: q && choices ? { prompt: tri(q), choices: choices.map((c, i) => ({ text: tri(c), correct: i === 0 })) } : undefined,
  };
}

export function S(
  id: string, title: string, chinese: string, pinyin: string, cover: string, topic: string,
  level: Story["level"], blurb: string, scenes: Scene[]
): Story {
  return { id, title, chinese, pinyin, cover, topic, level, blurb, scenes };
}
