import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { Actor, Anim, Fx, Scene, Story } from "../data/stories";
import { useSpeech } from "../hooks/useSpeech";
import { shuffle } from "../utils/shuffle";
import { Lanterns } from "./Ambient";
import { Hanzi, Pinyin } from "./Hanzi";
import { SpeakButton } from "./SpeakButton";
import { Stars } from "./Talk";

const LOOP: Record<Anim, TargetAndTransition> = {
  bob: { y: [0, -5, 0], transition: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } },
  hop: { y: [0, -22, 0, 0], transition: { duration: 0.9, repeat: Infinity, times: [0, 0.35, 0.7, 1] } },
  sway: { rotate: [-5, 5, -5], transition: { duration: 3, repeat: Infinity, ease: "easeInOut" } },
  float: { y: [0, -10, 0], transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" } },
  crawl: { x: [0, 3, 0], rotate: [0, -2, 0], transition: { duration: 0.8, repeat: Infinity } },
  sleep: { scale: [1, 1.05, 1], rotate: -70, transition: { duration: 2.4, repeat: Infinity } },
  still: {},
};

function Effects({ fx }: { fx: Fx[] }) {
  return (
    <>
      {fx.includes("sun") && <motion.span className="fx-sun" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 4, repeat: Infinity }} />}
      {fx.includes("moon") && <motion.span className="fx-moon" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 2 }} />}
      {fx.includes("stars") &&
        Array.from({ length: 14 }, (_, i) => (
          <motion.span key={i} className="fx-star" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 45}%` }}
            animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.3 }} />
        ))}
      {fx.includes("clouds") &&
        [0, 1].map((i) => (
          <motion.span key={i} className="fx-cloud" style={{ top: `${8 + i * 14}%` }}
            initial={{ x: i ? "110%" : "-30%" }} animate={{ x: i ? "-40%" : "120%" }}
            transition={{ duration: 28 + i * 8, repeat: Infinity, ease: "linear" }}>☁️</motion.span>
        ))}
      {fx.includes("rain") && <span className="fx-rain" />}
      {fx.includes("lanterns") &&
        [12, 38, 64, 90].map((x, i) => (
          <motion.span key={x} className="fx-lantern" style={{ left: `${x}%` }}
            animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 2.6 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}>🏮</motion.span>
        ))}
      {fx.includes("steam") &&
        [0, 1, 2].map((i) => (
          <motion.span key={i} className="fx-steam" style={{ left: `${44 + i * 8}%` }}
            animate={{ y: [0, -40], opacity: [0, 0.7, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.7 }} />
        ))}
      {fx.includes("snow") &&
        Array.from({ length: 16 }, (_, i) => (
          <motion.span key={`s${i}`} className="fx-snow" style={{ left: `${(i * 29) % 100}%`, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2 }}
            animate={{ y: [-20, 280], x: [0, 12, -8, 6] }} transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: (i * 0.45) % 6, ease: "linear" }} />
        ))}
      {fx.includes("fireworks") &&
        [18, 50, 80].map((x, i) => (
          <motion.span key={`f${x}`} className="fx-firework" style={{ left: `${x}%`, top: `${14 + (i % 2) * 12}%`, color: ["#ffd23f", "#ff6b8b", "#7fd8ff"][i] }}
            animate={{ scale: [0, 1.4, 1.6], opacity: [0, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.6, repeatDelay: 0.8 }} />
        ))}
      {fx.includes("petals") &&
        Array.from({ length: 6 }, (_, i) => (
          <motion.span key={i} className="fx-petal" style={{ left: `${(i * 41) % 100}%` }}
            animate={{ y: [-20, 260], x: [0, 30, -10], rotate: [0, 200] }} transition={{ duration: 7 + i, repeat: Infinity, delay: i * 1.1, ease: "linear" }} />
        ))}
    </>
  );
}

function ActorView({ a, pos, anim, pulse }: { a: Actor; pos: { x: number; y: number }; anim: Anim; pulse: number }) {
  return (
    <motion.div
      className="actor"
      style={{ fontSize: `${a.size ?? 2.6}rem` }}
      initial={false}
      animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      transition={{ duration: 1.4, ease: "easeInOut" }}
    >
      <motion.div key={pulse} animate={pulse ? { scale: [1, 1.35, 1], y: [0, -12, 0] } : {}} transition={{ duration: 0.6 }}>
        <motion.span className="actor-emoji" style={{ display: "inline-block", scaleX: a.flip ? -1 : 1 }} animate={LOOP[anim]}>
          {a.e}
        </motion.span>
        {anim === "sleep" && (
          <motion.span className="actor-zzz" animate={{ y: [0, -14], opacity: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>z</motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}

function Stage({ scene, lineIndex }: { scene: Scene; lineIndex: number }) {
  // Apply every move up to and including the current line.
  const state = useMemo(() => {
    const pos = scene.actors.map((a) => ({ x: a.x, y: a.y }));
    const anim = scene.actors.map((a) => a.anim ?? "bob");
    scene.lines.slice(0, lineIndex + 1).forEach((l) =>
      l.moves?.forEach((m) => {
        pos[m.actor] = { x: m.x, y: m.y ?? pos[m.actor].y };
        if (m.anim) anim[m.actor] = m.anim;
      })
    );
    return { pos, anim };
  }, [scene, lineIndex]);
  const focus = scene.lines[lineIndex]?.focus;

  return (
    <div className={`stage stage--${scene.bg}`}>
      <Effects fx={scene.fx ?? []} />
      <span className="stage-ground" />
      {scene.actors.map((a, i) => (
        <ActorView key={i} a={a} pos={state.pos[i]} anim={state.anim[i]} pulse={focus === i ? lineIndex + 1 : 0} />
      ))}
    </div>
  );
}

export function StoryPlayer({ story, onFinish, onExit }: { story: Story; onFinish: (id: string, stars: number) => void; onExit: () => void }) {
  const { speak, speakingId } = useSpeech();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [asking, setAsking] = useState(false);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [started, setStarted] = useState(false);

  const scene = story.scenes[sceneIdx];
  const line = scene.lines[lineIdx];
  const choices = useMemo(() => shuffle(scene.question?.choices ?? []), [scene]);
  const totalLines = story.scenes.reduce((n, s) => n + s.lines.length, 0);
  const seen = story.scenes.slice(0, sceneIdx).reduce((n, s) => n + s.lines.length, 0) + lineIdx + 1;
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;

  useEffect(() => {
    if (started && autoplay && !asking && !done) speak(line.hanzi, "line");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, sceneIdx, lineIdx, asking]);

  function next() {
    if (lineIdx + 1 < scene.lines.length) return setLineIdx((i) => i + 1);
    if (scene.question && !asking) {
      setAsking(true);
      if (autoplay) speak(scene.question.prompt.hanzi, "q");
      return;
    }
    if (sceneIdx + 1 < story.scenes.length) {
      setSceneIdx((s) => s + 1);
      setLineIdx(0);
      setAsking(false);
      setSolved(false);
      setWrong([]);
      return;
    }
    setDone(true);
    onFinish(story.id, stars);
  }

  function answer(c: (typeof choices)[number]) {
    if (solved) return;
    speak(c.text.hanzi, "c");
    if (c.correct) setSolved(true);
    else {
      setWrong((w) => [...w, c.text.hanzi]);
      setMistakes((m) => m + 1);
    }
  }

  if (!started) {
    return (
      <div className="talk-intro">
        <motion.span className="story-cover" animate={{ y: [0, -10, 0], rotate: [0, -4, 4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          {story.cover}
        </motion.span>
        <p className="talk-intro-title" lang="zh-CN">{story.chinese}</p>
        <Pinyin pinyin={story.pinyin} className="card-pinyin" />
        <p className="muted">{story.blurb}</p>
        <button className="primary-button" onClick={() => setStarted(true)}>Begin the story</button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="talk-done">
        <Lanterns />
        <motion.span className="big-seal" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -5 }} transition={{ type: "spring", stiffness: 220, damping: 12 }}>完</motion.span>
        <p className="deck-empty-title">The end · 完</p>
        <Stars count={stars} size={26} />
        <p className="muted">{mistakes === 0 ? "You understood every question!" : `${mistakes} wrong guess${mistakes === 1 ? "" : "es"} along the way.`}</p>
        <div className="deck-actions">
          <button className="deck-action deck-action--again" onClick={onExit}>All stories</button>
          <button className="deck-action deck-action--got" onClick={() => { setSceneIdx(0); setLineIdx(0); setAsking(false); setSolved(false); setWrong([]); setMistakes(0); setDone(false); }}>
            Read again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="story">
      <AnimatePresence mode="wait">
        <motion.div key={sceneIdx} initial={{ opacity: 0, clipPath: "circle(0% at 50% 50%)" }} animate={{ opacity: 1, clipPath: "circle(100% at 50% 50%)" }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
          <Stage scene={scene} lineIndex={asking ? scene.lines.length - 1 : lineIdx} />
        </motion.div>
      </AnimatePresence>

      <div className="story-meta">
        <span className="story-progress"><span style={{ width: `${(seen / totalLines) * 100}%` }} /></span>
        <label className="toggle-row toggle-row--compact">
          <input type="checkbox" checked={autoplay} onChange={(e) => setAutoplay(e.target.checked)} />
          <span>Read aloud</span>
        </label>
      </div>

      <AnimatePresence mode="wait">
        {!asking ? (
          <motion.div key={`${sceneIdx}-${lineIdx}`} className="scroll" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <Hanzi hanzi={line.hanzi} pinyin={line.pinyin} className="scroll-hanzi" reveal onCharTap={(ch) => speak(ch, "ch")} />
            <Pinyin pinyin={line.pinyin} className="scroll-pinyin" />
            <span className="scroll-en">{line.english}</span>
            <SpeakButton onClick={() => speak(line.hanzi, "line")} active={speakingId === "line"} />
          </motion.div>
        ) : (
          <motion.div key={`q${sceneIdx}`} className="scroll scroll--question" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <span className="card-divider">问 · Question</span>
            <Hanzi hanzi={scene.question!.prompt.hanzi} pinyin={scene.question!.prompt.pinyin} className="scroll-hanzi" onCharTap={(ch) => speak(ch, "ch")} />
            <Pinyin pinyin={scene.question!.prompt.pinyin} className="scroll-pinyin" />
            <span className="scroll-en">{scene.question!.prompt.english}</span>
            <div className="story-choices">
              {choices.map((c) => {
                const isWrong = wrong.includes(c.text.hanzi);
                return (
                  <motion.button
                    key={c.text.hanzi}
                    className={"quiz-choice" + (solved && c.correct ? " quiz-choice--correct" : "") + (isWrong ? " quiz-choice--wrong" : "")}
                    animate={isWrong ? { x: [0, -8, 8, -5, 5, 0] } : solved && c.correct ? { scale: [1, 1.06, 1] } : {}}
                    transition={{ duration: 0.4 }}
                    disabled={isWrong || solved}
                    onClick={() => answer(c)}
                  >
                    <span className="choice-zh">
                      <Hanzi hanzi={c.text.hanzi} pinyin={c.text.pinyin} />
                      <Pinyin pinyin={c.text.pinyin} className="choice-pinyin" />
                      {(solved || isWrong) && <small className="choice-en">{c.text.english}</small>}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button className="primary-button story-next" onClick={next} disabled={asking && !solved}>
        {asking && !solved ? "Choose an answer" : lineIdx + 1 < scene.lines.length || (scene.question && !asking) ? "Continue →" : sceneIdx + 1 < story.scenes.length ? "Next scene →" : "Finish story"}
      </button>
    </div>
  );
}
