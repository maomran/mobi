import { createStore } from "./store";

export interface Settings {
  theme: "paper" | "ink";
  toneColors: boolean;
  pinyinOnFront: boolean;
  rate: number;
}

export const settingsStore = createStore<Settings>("hanyu:settings", {
  theme: window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "ink" : "paper",
  toneColors: true,
  pinyinOnFront: true,
  rate: 0.85,
});

export const useSettings = settingsStore.useStore;
