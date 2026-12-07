export type Tab = "learn" | "talk" | "practice" | "review" | "profile";

const TABS: { id: Tab; label: string; glyph: string }[] = [
  { id: "learn", label: "Learn", glyph: "学" },
  { id: "talk", label: "Talk", glyph: "说" },
  { id: "practice", label: "Practice", glyph: "练" },
  { id: "review", label: "Review", glyph: "复" },
  { id: "profile", label: "Me", glyph: "我" },
];

export function TabBar({ tab, onSelect, badge }: { tab: Tab; onSelect: (t: Tab) => void; badge: number }) {
  return (
    <nav className="tab-bar" aria-label="Main">
      {TABS.map((t) => (
        <button key={t.id} className={"tab" + (tab === t.id ? " tab--active" : "")} onClick={() => onSelect(t.id)} aria-current={tab === t.id ? "page" : undefined}>
          <span className="tab-glyph" lang="zh-CN">
            {t.glyph}
            {t.id === "review" && badge > 0 && <span className="tab-badge">{badge}</span>}
          </span>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
