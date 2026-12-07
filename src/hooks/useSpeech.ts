import { useCallback, useEffect, useState } from "react";
import { settingsStore } from "./settings";

const supported = typeof window !== "undefined" && "speechSynthesis" in window;

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const zh = voices.filter((v) => /^(zh|cmn)/i.test(v.lang));
  return (
    zh.find((v) => /zh[-_]CN/i.test(v.lang) && /natural|premium|enhanced|online/i.test(v.name)) ??
    zh.find((v) => /zh[-_]CN/i.test(v.lang)) ??
    zh.find((v) => !/HK|yue/i.test(v.lang)) ??
    null
  );
}

let cachedVoice: SpeechSynthesisVoice | null = null;

/** Speaks Mandarin with the device's built-in Chinese voice. */
export function useSpeech() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [hasVoice, setHasVoice] = useState(!!cachedVoice);

  useEffect(() => {
    if (!supported) return;
    const load = () => {
      cachedVoice = pickVoice(window.speechSynthesis.getVoices());
      setHasVoice(!!cachedVoice);
    };
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    const t = setInterval(load, 600);
    const stop = setTimeout(() => clearInterval(t), 6000);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", load);
      clearInterval(t);
      clearTimeout(stop);
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = useCallback((text: string, id: string = text) => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = cachedVoice?.lang ?? "zh-CN";
    if (cachedVoice) u.voice = cachedVoice;
    u.rate = settingsStore.get().rate;
    u.onstart = () => setSpeakingId(id);
    u.onend = u.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
    setSpeakingId(id);
    window.speechSynthesis.speak(u);
  }, []);

  return { supported, hasVoice, speak, speakingId };
}
