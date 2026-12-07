import type { LearnableItem } from "../types";
import { createStore } from "./store";

interface ProgressState {
  learned: Record<string, LearnableItem>;
  talkStars: Record<string, number>;
  days: string[];
  quizzes: number;
  correct: number;
}

const store = createStore<ProgressState>("hanyu:progress", {
  learned: {},
  talkStars: {},
  days: [],
  quizzes: 0,
  correct: 0,
});

const today = () => new Date().toLocaleDateString("en-CA");

function touch(s: ProgressState): ProgressState {
  const d = today();
  return s.days.includes(d) ? s : { ...s, days: [...s.days, d].slice(-400) };
}

export function streakOf(days: string[]): number {
  const set = new Set(days);
  let streak = 0;
  const d = new Date();
  if (!set.has(d.toLocaleDateString("en-CA"))) d.setDate(d.getDate() - 1);
  while (set.has(d.toLocaleDateString("en-CA"))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function useProgress() {
  const [state, set] = store.useStore();
  return {
    ...state,
    streak: streakOf(state.days),
    markLearned: (item: LearnableItem) =>
      set((s) => touch({ ...s, learned: { ...s.learned, [item.id]: item } })),
    markUnlearned: (id: string) =>
      set((s) => {
        if (!(id in s.learned)) return s;
        const learned = { ...s.learned };
        delete learned[id];
        return { ...s, learned };
      }),
    recordTalk: (id: string, stars: number) =>
      set((s) => touch({ ...s, talkStars: { ...s.talkStars, [id]: Math.max(stars, s.talkStars[id] ?? 0) } })),
    recordQuiz: (correct: number) =>
      set((s) => touch({ ...s, quizzes: s.quizzes + 1, correct: s.correct + correct })),
    reset: () => set({ learned: {}, talkStars: {}, days: [], quizzes: 0, correct: 0 }),
  };
}
