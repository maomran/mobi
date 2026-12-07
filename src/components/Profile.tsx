import { TOTAL_ITEMS } from "../data/lessons";
import { useSettings } from "../hooks/settings";
import { isAppleDevice, useSpeech } from "../hooks/useSpeech";

interface Props {
  learnedCount: number;
  byTrack: Record<string, number>;
  totals: Record<string, number>;
  streak: number;
  quizzes: number;
  correct: number;
  talks: number;
  onReset: () => void;
}

export function Profile({ learnedCount, byTrack, totals, streak, quizzes, correct, talks, onReset }: Props) {
  const [s, set] = useSettings();
  const { supported, hasVoice, voice, voices, speak } = useSpeech();
  const enhanced = !!voice && /enhanced|premium|增强/i.test(voice.name);
  const pct = Math.round((learnedCount / TOTAL_ITEMS) * 100);

  return (
    <div className="list">
      <div className="stat-grid">
        <div className="stat"><span className="stat-value">{streak}</span><span className="stat-label">day streak 🔥</span></div>
        <div className="stat"><span className="stat-value">{learnedCount}</span><span className="stat-label">items learned</span></div>
        <div className="stat"><span className="stat-value">{quizzes}</span><span className="stat-label">quizzes · {correct} right</span></div>
        <div className="stat"><span className="stat-value">{talks}</span><span className="stat-label">scenes completed</span></div>
      </div>

      <section className="panel">
        <h3 className="panel-title">Progress <span className="muted">{pct}%</span></h3>
        {(["words", "phrases", "qa"] as const).map((t) => (
          <div key={t} className="track-progress">
            <span>{t === "words" ? "字词 Words" : t === "phrases" ? "句子 Phrases" : "问答 Q&A"}</span>
            <span className="meter"><span style={{ width: `${((byTrack[t] ?? 0) / totals[t]) * 100}%` }} /></span>
            <span className="muted small">{byTrack[t] ?? 0}/{totals[t]}</span>
          </div>
        ))}
      </section>

      <section className="panel">
        <h3 className="panel-title">Settings</h3>
        <label className="toggle-row">
          <span>Dark ink theme</span>
          <input type="checkbox" checked={s.theme === "ink"} onChange={(e) => set({ theme: e.target.checked ? "ink" : "paper" })} />
        </label>
        <label className="toggle-row">
          <span>Colour characters by tone</span>
          <input type="checkbox" checked={s.toneColors} onChange={(e) => set({ toneColors: e.target.checked })} />
        </label>
        <label className="toggle-row">
          <span>Show pinyin on card fronts</span>
          <input type="checkbox" checked={s.pinyinOnFront} onChange={(e) => set({ pinyinOnFront: e.target.checked })} />
        </label>
        <label className="toggle-row">
          <span>Speaking speed <span className="muted small">{s.rate.toFixed(2)}×</span></span>
          <input type="range" min={0.5} max={1.2} step={0.05} value={s.rate} onChange={(e) => set({ rate: Number(e.target.value) })} />
        </label>
        <label className="toggle-row">
          <span>Mandarin voice</span>
          <select className="select" value={s.voiceURI} onChange={(e) => set({ voiceURI: e.target.value })} disabled={!voices.length}>
            <option value="">{voice ? `Auto · ${voice.name}` : "Auto"}</option>
            {voices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
            ))}
          </select>
        </label>
        <button className="text-button" onClick={() => speak("你好，欢迎学习中文！")}>▶ Test voice</button>
        {!supported && <p className="muted small">This browser can't speak. Try Safari, Chrome or Edge.</p>}
        {supported && !hasVoice && <p className="muted small">No Mandarin voice found on this device yet.</p>}
        {isAppleDevice && (!hasVoice || !enhanced) && (
          <div className="voice-help">
            <p className="voice-help-title">🎧 Better pronunciation on iPhone &amp; iPad</p>
            <ol>
              <li>Open <b>Settings → Accessibility → Spoken Content → Voices</b>.</li>
              <li>Choose <b>Chinese (China mainland)</b>.</li>
              <li>Download <b>Tingting (Enhanced)</b> or <b>Lilian (Premium)</b>.</li>
              <li>Come back here. The app uses the best installed voice automatically.</li>
            </ol>
            <p className="muted small">If you hear nothing, check that the ring/silent switch isn't on silent and the volume is up.</p>
          </div>
        )}
      </section>

      <section className="panel">
        <h3 className="panel-title">The four tones</h3>
        <div className="tone-legend">
          <span className="t1">mā <span lang="zh-CN">妈</span> <small>1 · high</small></span>
          <span className="t2">má <span lang="zh-CN">麻</span> <small>2 · rising</small></span>
          <span className="t3">mǎ <span lang="zh-CN">马</span> <small>3 · dip</small></span>
          <span className="t4">mà <span lang="zh-CN">骂</span> <small>4 · falling</small></span>
          <span className="t5">ma <span lang="zh-CN">吗</span> <small>neutral</small></span>
        </div>
      </section>

      <button
        className="text-button danger"
        onClick={() => {
          if (confirm("Reset all progress? This cannot be undone.")) onReset();
        }}
      >
        Reset progress
      </button>
      <p className="muted small center">Hanyu · 汉语 — progress is saved on this device.</p>
    </div>
  );
}
