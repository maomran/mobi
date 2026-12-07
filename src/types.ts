export type Track = "words" | "phrases" | "qa";

export interface Line {
  hanzi: string;
  pinyin: string;
  english: string;
}

export interface Card extends Line {
  id: string;
  track: "words" | "phrases";
  lesson: number;
}

export interface QAPair {
  id: string;
  track: "qa";
  lesson: number;
  q: Line;
  a: Line;
}

export type LearnableItem = Card | QAPair;

export const isQA = (item: LearnableItem): item is QAPair => item.track === "qa";

/** The line shown on the front of a card (the question for Q&A). */
export const frontLine = (item: LearnableItem): Line => (isQA(item) ? item.q : item);
