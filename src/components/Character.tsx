// Animated full-body people, drawn as inline SVG. Body parts are separate
// groups so CSS can breathe, blink, talk, gesture, walk and cheer.

export type Hair = "short" | "spiky" | "bun" | "ponytail" | "long" | "bald";
export type Hat = "cap" | "chef" | "none";
export type Mood = "neutral" | "happy" | "confused" | "cheer";

export interface Look {
  skin: string;
  hair: Hair;
  hairColor: string;
  top: string;
  bottom: string;
  shoes?: string;
  hat?: Hat;
  hatColor?: string;
  apron?: string;
  bowtie?: string;
  glasses?: boolean;
  older?: boolean;
  mustache?: boolean;
}

export const CAST: Record<string, Look> = {
  you: { skin: "#f1c7a3", hair: "short", hairColor: "#3b2a20", top: "#3f7d6e", bottom: "#2d3a4a", shoes: "#f4f1ea" },
  xiaoli: { skin: "#f3cfae", hair: "ponytail", hairColor: "#1c1512", top: "#e2a33b", bottom: "#33415c", shoes: "#c0392b" },
  waiter: { skin: "#e9bf98", hair: "short", hairColor: "#141010", top: "#f6f1e7", bottom: "#1f1f24", bowtie: "#b8312f", apron: "#3a2a22" },
  driver: { skin: "#d9a57c", hair: "short", hairColor: "#6d6a66", top: "#4b6584", bottom: "#2f3640", hat: "cap", hatColor: "#2c3e50", older: true, mustache: true },
  boss: { skin: "#e5b48d", hair: "bun", hairColor: "#2a201b", top: "#b8312f", bottom: "#3b2f2a", apron: "#f2d27a", older: true },
  server: { skin: "#f0c8a2", hair: "short", hairColor: "#20160f", top: "#ffffff", bottom: "#33302d", hat: "chef", hatColor: "#ffffff", apron: "#b8312f" },
  student: { skin: "#f5d0b0", hair: "spiky", hairColor: "#16110d", top: "#4a69bd", bottom: "#2d3436", glasses: true },
  grandma: { skin: "#eac09c", hair: "bun", hairColor: "#cfcac4", top: "#8e44ad", bottom: "#4a3b52", older: true },
  girl: { skin: "#f7d6b8", hair: "long", hairColor: "#1a1210", top: "#e17055", bottom: "#6c5ce7" },
  doctor: { skin: "#eec4a0", hair: "short", hairColor: "#2b211b", top: "#ffffff", bottom: "#5d7f99", glasses: true },
  clerk: { skin: "#f2cdb0", hair: "bun", hairColor: "#1c1512", top: "#2c3e66", bottom: "#2c3e66", bowtie: "#d4a017" },
  barista: { skin: "#f0c8a2", hair: "ponytail", hairColor: "#5a3a22", top: "#2f3640", bottom: "#4b4b4b", apron: "#3f7d6e" },
  police: { skin: "#e3b38c", hair: "short", hairColor: "#141010", top: "#2c3e66", bottom: "#1e2a44", hat: "cap", hatColor: "#1e2a44" },
  mom: { skin: "#f1c9a8", hair: "bun", hairColor: "#2a1c15", top: "#d6336c", bottom: "#4a4a6a" },
  grandpa: { skin: "#e2b48e", hair: "bald", hairColor: "#bdb6ad", top: "#7f8c8d", bottom: "#3d3d3d", older: true, mustache: true, glasses: true },
  colleague: { skin: "#f3cfae", hair: "short", hairColor: "#2a201b", top: "#dfe6e9", bottom: "#2d3436", glasses: true },
  friend: { skin: "#ecc19c", hair: "spiky", hairColor: "#2a1a10", top: "#00b894", bottom: "#34495e", shoes: "#f4f1ea" },
  receptionist: { skin: "#f5d3b5", hair: "ponytail", hairColor: "#1a1210", top: "#6c5ce7", bottom: "#2d2a4a", bowtie: "#fdcb6e" },
  stylist: { skin: "#eabf9a", hair: "spiky", hairColor: "#c0392b", top: "#2d3436", bottom: "#2d3436", apron: "#636e72" },
  pharmacist: { skin: "#f2cbaa", hair: "long", hairColor: "#2b1d14", top: "#ffffff", bottom: "#3f7d6e", glasses: true },
};

interface Props {
  look: Look;
  talking?: boolean;
  walking?: boolean;
  mood?: Mood;
  /** Only head and shoulders (for card visuals and car windows). */
  bust?: boolean;
  className?: string;
}

function HairBack({ l }: { l: Look }) {
  if (l.hair === "long") return <path d="M30 40 C30 18 70 18 70 40 L72 86 C64 90 36 90 28 86 Z" fill={l.hairColor} />;
  if (l.hair === "ponytail") return <path className="ch-ponytail" d="M64 34 C80 36 82 58 74 74 C72 60 70 48 62 42 Z" fill={l.hairColor} />;
  return null;
}

function HairFront({ l }: { l: Look }) {
  switch (l.hair) {
    case "bald":
      return null;
    case "spiky":
      return <path d="M31 44 L30 30 L37 33 L38 22 L45 29 L50 19 L55 28 L62 21 L63 32 L70 30 L69 44 C63 34 38 34 31 44 Z" fill={l.hairColor} />;
    case "bun":
      return (
        <>
          <circle cx="50" cy="17" r="8" fill={l.hairColor} />
          <path d="M31 46 C29 24 71 24 69 46 C64 33 36 33 31 46 Z" fill={l.hairColor} />
        </>
      );
    case "long":
    case "ponytail":
      return <path d="M31 46 C28 22 72 22 69 46 C66 36 56 30 48 31 C42 34 36 38 31 46 Z" fill={l.hairColor} />;
    default:
      return <path d="M31 45 C29 23 71 23 69 45 C66 34 57 31 50 32 C42 32 35 36 31 45 Z" fill={l.hairColor} />;
  }
}

function HatView({ l }: { l: Look }) {
  if (l.hat === "cap")
    return (
      <>
        <path d="M30 38 C30 20 70 20 70 38 Z" fill={l.hatColor} />
        <path d="M28 38 H76 C76 42 70 43 66 42 H28 Z" fill={l.hatColor} />
        <rect x="45" y="27" width="10" height="5" rx="1" fill="#f1c40f" />
      </>
    );
  if (l.hat === "chef")
    return (
      <>
        <circle cx="40" cy="22" r="9" fill={l.hatColor} />
        <circle cx="50" cy="17" r="10" fill={l.hatColor} />
        <circle cx="60" cy="22" r="9" fill={l.hatColor} />
        <rect x="33" y="24" width="34" height="13" rx="3" fill={l.hatColor} stroke="#e6e1d6" />
      </>
    );
  return null;
}

function Face({ l, mood, talking }: { l: Look; mood: Mood; talking?: boolean }) {
  const brow = mood === "confused" ? "M38 39 L45 41 M55 41 L62 38" : "M38 40 Q42 37 46 40 M54 40 Q58 37 62 40";
  return (
    <>
      <path d={brow} stroke={l.hair === "bald" || l.older ? "#7a6e66" : l.hairColor} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <g className="ch-eyes">
        {mood === "cheer" ? (
          <path d="M39 46 Q42 43 45 46 M55 46 Q58 43 61 46" stroke="#2b2219" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : (
          <>
            <ellipse cx="42" cy="46" rx="2.2" ry="2.6" fill="#2b2219" />
            <ellipse cx="58" cy="46" rx="2.2" ry="2.6" fill="#2b2219" />
            <circle cx="42.8" cy="45" r="0.7" fill="#fff" />
            <circle cx="58.8" cy="45" r="0.7" fill="#fff" />
          </>
        )}
      </g>
      {l.glasses && (
        <g fill="none" stroke="#2b2219" strokeWidth="1.4">
          <circle cx="42" cy="46" r="5" />
          <circle cx="58" cy="46" r="5" />
          <path d="M47 46 H53" />
        </g>
      )}
      {l.older && <path d="M36 50 Q38 52 40 51 M64 50 Q62 52 60 51" stroke="rgba(0,0,0,.2)" strokeWidth="1" fill="none" />}
      <circle cx="37" cy="53" r="3" fill="#e8846f" opacity=".25" />
      <circle cx="63" cy="53" r="3" fill="#e8846f" opacity=".25" />
      {l.mustache && <path d="M43 56 Q50 52 57 56 Q50 55 43 56 Z" fill="#5d5650" />}
      {talking ? (
        <ellipse className="ch-mouth-talk" cx="50" cy="59" rx="4" ry="3" fill="#8a3b2e" />
      ) : mood === "confused" ? (
        <path d="M45 60 Q50 57 55 60" stroke="#8a3b2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      ) : mood === "happy" || mood === "cheer" ? (
        <path d="M43 57 Q50 64 57 57 Z" fill="#8a3b2e" />
      ) : (
        <path d="M45 58 Q50 61 55 58" stroke="#8a3b2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      )}
    </>
  );
}

export function Character({ look: l, talking, walking, mood = "neutral", bust, className = "" }: Props) {
  const cls = ["character", talking && "is-talking", walking && "is-walking", `mood-${mood}`, className].filter(Boolean).join(" ");
  return (
    <svg className={cls} viewBox={bust ? "18 4 64 82" : "0 0 100 220"} aria-hidden="true" overflow="visible">
      <g className="ch-body">
        {/* legs */}
        <g className="ch-leg ch-leg--l">
          <rect x="38" y="138" width="10" height="66" rx="4" fill={l.bottom} />
          <ellipse cx="42" cy="206" rx="8" ry="4.5" fill={l.shoes ?? "#2b2219"} />
        </g>
        <g className="ch-leg ch-leg--r">
          <rect x="52" y="138" width="10" height="66" rx="4" fill={l.bottom} />
          <ellipse cx="58" cy="206" rx="8" ry="4.5" fill={l.shoes ?? "#2b2219"} />
        </g>
        {/* back arm */}
        <g className="ch-arm ch-arm--l">
          <rect x="24" y="78" width="10" height="56" rx="5" fill={l.top} />
          <circle cx="29" cy="136" r="5.5" fill={l.skin} />
        </g>
        {/* torso */}
        <g className="ch-torso">
          <path d="M32 80 C32 72 40 68 50 68 C60 68 68 72 68 80 L70 146 H30 Z" fill={l.top} />
          {l.apron && <path d="M37 96 H63 L65 146 H35 Z" fill={l.apron} />}
          {l.apron && <path d="M37 96 L42 74 M63 96 L58 74" stroke={l.apron} strokeWidth="2" />}
          {l.bowtie && <path d="M44 70 L50 74 L56 70 L56 78 L50 74 L44 78 Z" fill={l.bowtie} />}
          <path d="M30 140 H70 V150 C70 152 30 152 30 150 Z" fill={l.bottom} />
        </g>
        {/* gesturing arm */}
        <g className="ch-arm ch-arm--r">
          <rect x="66" y="78" width="10" height="56" rx="5" fill={l.top} />
          <circle cx="71" cy="136" r="5.5" fill={l.skin} />
        </g>
        {/* head */}
        <g className="ch-head">
          <HairBack l={l} />
          <rect x="45" y="58" width="10" height="14" rx="4" fill={l.skin} />
          <ellipse cx="31" cy="48" rx="3.5" ry="4.5" fill={l.skin} />
          <ellipse cx="69" cy="48" rx="3.5" ry="4.5" fill={l.skin} />
          <ellipse cx="50" cy="46" rx="19" ry="21" fill={l.skin} />
          <Face l={l} mood={mood} talking={talking} />
          <HairFront l={l} />
          <HatView l={l} />
        </g>
      </g>
    </svg>
  );
}
