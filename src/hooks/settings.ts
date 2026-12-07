import { createStore } from "./store";

export interface Settings {
  theme: "paper" | "ink";
  toneColors: boolean;
  pinyinOnFront: boolean;
  rate: number;
  /** Chosen Mandarin voice; empty means pick the best one automatically. */
  voiceURI: string;
}

export const settingsStore = createStore<Settings>("hanyu:settings", {
  theme: window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "ink" : "paper",
  toneColors: true,
  pinyinOnFront: true,
  rate: 0.85,
  voiceURI: "",
});

export const useSettings = settingsStore.useStore;
