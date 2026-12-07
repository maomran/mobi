import { useCallback, useEffect, useState } from "react";
import { settingsStore } from "./settings";

const supported = typeof window !== "undefined" && "speechSynthesis" in window;

export const isAppleDevice =
  typeof navigator !== "undefined" &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

const isMandarin = (v: SpeechSynthesisVoice) => /^(zh|cmn)/i.test(v.lang) && !/HK|yue|MO/i.test(v.lang);

/**
 * Higher is better. Apple's Mandarin voices (Tingting, Lilian, Li-mu, Yu-shu…)
 * come first, and their downloadable Enhanced/Premium versions sound far more natural.
 */
function score(v: SpeechSynthesisVoice): number {
  let s = 0;
  if (/zh[-_]CN|cmn/i.test(v.lang)) s += 50;
  else if (/zh[-_]TW/i.test(v.lang)) s += 20;
  if (/premium/i.test(v.name)) s += 40;
  else if (/enhanced|增强/i.test(v.name)) s += 30;
  if (/tingting|婷婷|lilian|li-?mu|yu-?shu|lili|yue/i.test(v.name)) s += 15;
  if (/natural|online|neural|xiaoxiao|yunxi|google/i.test(v.name)) s += 25;
  if (v.localService) s += 2;
  return s;
}

export function mandarinVoices(): SpeechSynthesisVoice[] {
  if (!supported) return [];
  return window.speechSynthesis
    .getVoices()
    .filter(isMandarin)
    .sort((a, b) => score(b) - score(a));
}

function chooseVoice(): SpeechSynthesisVoice | null {
  const voices = mandarinVoices();
  const wanted = settingsStore.get().voiceURI;
  return voices.find((v) => v.voiceURI === wanted) ?? voices[0] ?? null;
}

let unlocked = false;
/**
 * iOS Safari only lets speech start from a user gesture. Speaking a silent
 * utterance on the first tap unlocks it, so later timed speech (the next line
 * of a conversation, a listening question) plays too.
 */
function unlockOnFirstTouch() {
  if (!supported || unlocked) return;
  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    window.speechSynthesis.speak(u);
    window.removeEventListener("touchend", unlock, true);
    window.removeEventListener("click", unlock, true);
  };
  window.addEventListener("touchend", unlock, true);
  window.addEventListener("click", unlock, true);
}
unlockOnFirstTouch();

/** Speaks Mandarin with the device's built-in Chinese voice. */
export function useSpeech() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(() => chooseVoice());
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => mandarinVoices());

  useEffect(() => {
    if (!supported) return;
    const load = () => {
      setVoices(mandarinVoices());
      setVoice(chooseVoice());
    };
    load();
    // Safari loads voices late and doesn't always fire voiceschanged — poll briefly too.
    window.speechSynthesis.addEventListener("voiceschanged", load);
    const t = setInterval(load, 500);
    const stop = setTimeout(() => clearInterval(t), 8000);
    const unsub = settingsStore.subscribe(load);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", load);
      clearInterval(t);
      clearTimeout(stop);
      unsub();
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = useCallback((text: string, id: string = text) => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const v = chooseVoice();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = v?.lang ?? "zh-CN";
    if (v) u.voice = v;
    u.rate = settingsStore.get().rate;
    u.onstart = () => setSpeakingId(id);
    u.onend = u.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
    setSpeakingId(id);
    const busy = synth.speaking || synth.pending;
    synth.cancel();
    // Safari can drop an utterance queued in the same tick as cancel() and can
    // get stuck paused after the app returns from the background.
    const go = () => {
      synth.resume();
      synth.speak(u);
    };
    if (busy && isAppleDevice) setTimeout(go, 80);
    else go();
  }, []);

  /** Speak several lines one after another (e.g. your reply, then theirs). */
  const speakSeq = useCallback((items: { text: string; id: string }[]) => {
    if (!supported || !items.length) return;
    const synth = window.speechSynthesis;
    const v = chooseVoice();
    synth.cancel();
    const go = () => {
      synth.resume();
      items.forEach((it, i) => {
        const u = new SpeechSynthesisUtterance(it.text);
        u.lang = v?.lang ?? "zh-CN";
        if (v) u.voice = v;
        u.rate = settingsStore.get().rate;
        u.onstart = () => setSpeakingId(it.id);
        if (i === items.length - 1) u.onend = u.onerror = () => setSpeakingId((cur) => (cur === it.id ? null : cur));
        synth.speak(u);
      });
    };
    if (isAppleDevice) setTimeout(go, 80);
    else go();
  }, []);

  return { supported, hasVoice: !!voice, voice, voices, speak, speakSeq, speakingId };
}
