import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { DriftingClouds, Petals } from "./components/Ambient";
import { FlipQuiz, QuizModePicker } from "./components/FlipQuiz";
import { StoryPlayer } from "./components/Story";
import { STORIES } from "./data/stories-index";
import { CardDeck } from "./components/CardDeck";
import { BackIcon, ChevronIcon } from "./components/Icons";
import { LessonList, TRACKS, TrackSwitch } from "./components/LessonList";
import { Profile } from "./components/Profile";
import { Quiz } from "./components/Quiz";
import { Review } from "./components/Review";
import { TabBar, type Tab } from "./components/TabBar";
import { TalkList, TalkPlayer } from "./components/Talk";
import { ToneTrainer } from "./components/ToneTrainer";
import { CONVERSATIONS } from "./data/conversations";
import { LESSONS, PHRASE_CARDS, QA_CARDS, WORD_CARDS, itemsFor } from "./data/lessons";
import { useProgress } from "./hooks/progress";
import { useSettings } from "./hooks/settings";
import type { Track } from "./types";

type Screen =
  | { kind: "home" }
  | { kind: "lesson"; lesson: number }
  | { kind: "quiz"; lesson: number; mode?: "choice" | "flip" }
  | { kind: "story"; id: string }
  | { kind: "mixed" }
  | { kind: "tones" }
  | { kind: "talk"; id: string };

const TOTALS = { words: WORD_CARDS.length, phrases: PHRASE_CARDS.length, qa: QA_CARDS.length };

const HEADINGS: Record<Tab, { zh: string; title: string; sub: string }> = {
  learn: { zh: "墨笔", title: "Mobi", sub: "Mandarin, stroke by stroke" },
  talk: { zh: "对话", title: "Talk", sub: "Practise real conversations" },
  practice: { zh: "练习", title: "Practice", sub: "Quizzes and tone training" },
  review: { zh: "复习", title: "Review", sub: "Everything you've learned" },
  profile: { zh: "我的", title: "Me", sub: "Progress & settings" },
};

function Mountains() {
  return (
    <svg className="mountains" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 80 L0 55 Q40 30 70 48 T140 38 Q170 18 200 40 T270 30 Q310 12 340 36 T400 42 L400 80 Z" className="m1" />
      <path d="M0 80 L0 66 Q50 48 90 62 T190 56 Q230 44 260 60 T360 54 Q385 50 400 58 L400 80 Z" className="m2" />
    </svg>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("learn");
  const [screen, setScreen] = useState<Screen>({ kind: "home" });
  const [track, setTrack] = useState<Track>("words");
  const [settings] = useSettings();
  const progress = useProgress();

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", settings.theme === "ink" ? "#16120f" : "#b8312f");
  }, [settings.theme]);

  const learnedList = useMemo(() => Object.values(progress.learned), [progress.learned]);
  const byTrack = useMemo(() => {
    const c: Record<string, number> = {};
    for (const it of learnedList) c[it.track] = (c[it.track] ?? 0) + 1;
    return c;
  }, [learnedList]);

  function lessonProgress(lesson: number) {
    const items = itemsFor(track, lesson);
    return { learned: items.filter((i) => i.id in progress.learned).length, total: items.length };
  }

  function selectTab(t: Tab) {
    setTab(t);
    setScreen({ kind: "home" });
  }

  const trackInfo = TRACKS.find((t) => t.id === track)!;
  let header: React.ReactNode;
  let content: React.ReactNode;

  const sub = (kicker: string, title: string, back: () => void, extra?: React.ReactNode) => (
    <header className="sub-header">
      <button className="icon-button" onClick={back} aria-label="Back"><BackIcon /></button>
      <div className="sub-header-text">
        <span className="sub-kicker">{kicker}</span>
        <span className="sub-title">{title}</span>
      </div>
      {extra}
    </header>
  );
  const home = () => setScreen({ kind: "home" });

  if (screen.kind === "lesson") {
    const meta = LESSONS[screen.lesson - 1];
    const items = itemsFor(track, screen.lesson);
    const p = lessonProgress(screen.lesson);
    header = sub(`${trackInfo.label} · Lesson ${meta.id}`, `${meta.title} · ${meta.chinese}`, home, <span className="sub-count">{p.learned}/{p.total}</span>);
    content = (
      <CardDeck
        key={track + screen.lesson}
        items={items.filter((i) => !(i.id in progress.learned))}
        onLearn={progress.markLearned}
        onAgain={progress.markUnlearned}
        onComplete={() => {
          setTab("practice");
          setScreen({ kind: "quiz", lesson: screen.lesson });
        }}
      />
    );
  } else if (screen.kind === "quiz") {
    const meta = LESSONS[screen.lesson - 1];
    header = sub(`${trackInfo.label} · Lesson ${meta.id} · Quiz`, `${meta.title} · ${meta.chinese}`, home);
    const lesson = screen.lesson;
    const items = itemsFor(track, lesson);
    content = !screen.mode ? (
      <QuizModePicker onPick={(mode) => setScreen({ kind: "quiz", lesson, mode })} />
    ) : screen.mode === "flip" ? (
      <FlipQuiz key={track + lesson} items={items} onExit={home} onFinish={progress.recordQuiz} />
    ) : (
      <Quiz key={track + lesson} items={items} onExit={home} onFinish={progress.recordQuiz} />
    );
  } else if (screen.kind === "mixed") {
    header = sub("Practice", "Review quiz · 复习", home);
    content = <Quiz items={learnedList} onExit={home} onFinish={progress.recordQuiz} />;
  } else if (screen.kind === "tones") {
    header = sub("Practice", "Tone trainer · 声调", home);
    content = <ToneTrainer onExit={home} onFinish={progress.recordQuiz} />;
  } else if (screen.kind === "story") {
    const st = STORIES.find((x) => x.id === screen.id)!;
    header = sub(`Story · ${st.level}`, `${st.title} · ${st.chinese}`, home);
    content = <StoryPlayer key={st.id} story={st} onExit={home} onFinish={(id, stars) => progress.recordTalk("story-" + id, stars)} />;
  } else if (screen.kind === "talk") {
    const c = CONVERSATIONS.find((x) => x.id === screen.id)!;
    const next = CONVERSATIONS[CONVERSATIONS.indexOf(c) + 1];
    header = sub(`Talk · ${c.level}`, c.title, home);
    content = <TalkPlayer key={c.id} conversation={c} onFinish={progress.recordTalk} onNext={next ? () => setScreen({ kind: "talk", id: next.id }) : null} />;
  } else {
    const h = HEADINGS[tab];
    header = (
      <header className="app-header">
        <DriftingClouds />
        <Mountains />
        <div className="app-header-row">
          <motion.span key={tab} className="header-seal" lang="zh-CN" initial={{ scale: 0.4, rotate: -30, opacity: 0 }} animate={{ scale: 1, rotate: -3, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 15 }}>
            {h.zh}
          </motion.span>
          <div>
            <h1>{h.title}</h1>
            <p className="app-sub">{h.sub}</p>
          </div>
          {(tab === "learn" || tab === "practice") && (
            <div className="streak" title="Day streak">
              <span className="streak-value">{progress.streak}</span>
              <span className="streak-label">day{progress.streak === 1 ? "" : "s"} 🔥</span>
            </div>
          )}
        </div>
      </header>
    );

    if (tab === "talk") {
      content = <TalkList stars={progress.talkStars} onSelect={(id) => setScreen({ kind: "talk", id })} onStory={(id) => setScreen({ kind: "story", id })} />;
    } else if (tab === "review") {
      content = <Review learned={progress.learned} onUnlearn={progress.markUnlearned} />;
    } else if (tab === "profile") {
      content = (
        <Profile
          learnedCount={learnedList.length}
          byTrack={byTrack}
          totals={TOTALS}
          streak={progress.streak}
          quizzes={progress.quizzes}
          correct={progress.correct}
          talks={Object.keys(progress.talkStars).length}
          onReset={progress.reset}
        />
      );
    } else {
      content = (
        <>
          {tab === "practice" && (
            <div className="feature-row">
              <button className="feature-card feature-card--red" onClick={() => setScreen({ kind: "tones" })}>
                <span className="feature-glyph" lang="zh-CN">声</span>
                <span className="feature-title">Tone trainer</span>
                <span className="feature-sub">Hear it, name the tone</span>
              </button>
              <button className="feature-card feature-card--jade" onClick={() => setScreen({ kind: "mixed" })} disabled={learnedList.length < 4}>
                <span className="feature-glyph" lang="zh-CN">复</span>
                <span className="feature-title">Review quiz</span>
                <span className="feature-sub">{learnedList.length < 4 ? "Learn 4+ cards first" : `From ${learnedList.length} learned`}</span>
              </button>
            </div>
          )}
          <TrackSwitch track={track} onSelect={setTrack} />
          <p className="hint">{trackInfo.hint}</p>
          <LessonList
            progress={lessonProgress}
            action={tab === "practice" ? "Quiz" : "Study"}
            onSelect={(lesson) => setScreen({ kind: tab === "practice" ? "quiz" : "lesson", lesson })}
          />
          {tab === "learn" && (
            <button className="list-card talk-promo" onClick={() => selectTab("talk")}>
              <span className="talk-scene">🏮</span>
              <span className="list-card-body">
                <span className="list-card-title">Stories & conversations</span>
                <span className="muted small">Animated stories and branching chats in the Talk tab.</span>
              </span>
              <ChevronIcon />
            </button>
          )}
        </>
      );
    }
  }

  const fit = screen.kind === "lesson";
  const screenKey = tab + ":" + screen.kind + ("lesson" in screen ? screen.lesson : "") + ("id" in screen ? screen.id : "");

  return (
    <div className="app">
      {header}
      <Petals />
      <AnimatePresence mode="wait">
        <motion.main
          key={screenKey}
          className={"content" + (fit ? " content--fit" : "")}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
        >
          {content}
        </motion.main>
      </AnimatePresence>
      <TabBar tab={tab} onSelect={selectTab} badge={learnedList.length} />
    </div>
  );
}
