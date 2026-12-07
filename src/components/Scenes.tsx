// Animated backdrops for conversations. Each is an SVG drawn at 400×240 and
// cropped to the stage; small details (clouds, lanterns, steam, traffic) move.

export type SceneId = "classroom" | "teahouse" | "street" | "market" | "restaurant" | PlaceId;

/** A generic room or outdoor spot, described by colours, a sign and emoji props. */
interface Place {
  kind: "indoor" | "outdoor";
  wall: string;
  floor: string;
  sign?: string;
  signColor?: string;
  window?: boolean;
  counter?: string;
  /** [emoji, x, y, size] on the 400×240 canvas. */
  props: [string, number, number, number][];
  lanterns?: boolean;
  clock?: boolean;
}

const PLACES = {
  hospital: { kind: "indoor", wall: "#e3f1ee", floor: "#b8c9c6", sign: "诊室", signColor: "#2f8a5b", window: true, clock: true, props: [["🩺", 300, 150, 18], ["💊", 330, 150, 16], ["🪴", 20, 186, 30]], counter: "#ffffff" },
  hotel: { kind: "indoor", wall: "#f3e6cf", floor: "#9b6b43", sign: "前台", signColor: "#8a5a2b", counter: "#7a4d2a", lanterns: true, props: [["🛎️", 188, 150, 18], ["🔑", 220, 150, 16], ["🪴", 18, 186, 30], ["🧳", 350, 196, 28]] },
  bank: { kind: "indoor", wall: "#e8edf3", floor: "#a7b1bc", sign: "银行", signColor: "#2c3e66", counter: "#3d4f6e", clock: true, props: [["💴", 186, 150, 18], ["💳", 220, 150, 16], ["🏧", 350, 160, 34], ["🪴", 18, 186, 30]] },
  station: { kind: "indoor", wall: "#dfe6ea", floor: "#8f9aa3", sign: "售票处", signColor: "#b8312f", counter: "#55606a", clock: true, props: [["🎫", 200, 150, 18], ["🚄", 300, 60, 34], ["🧳", 350, 196, 26]] },
  cafe: { kind: "indoor", wall: "#efe0cc", floor: "#7b5235", sign: "咖啡", signColor: "#5a3a22", window: true, counter: "#5a3a22", props: [["☕", 184, 148, 18], ["🥐", 214, 150, 16], ["🧁", 240, 150, 14], ["🪴", 18, 186, 30]] },
  boutique: { kind: "indoor", wall: "#f6e3e7", floor: "#c9a7ae", sign: "服装店", signColor: "#b03a5b", props: [["👗", 40, 100, 34], ["👔", 80, 100, 30], ["👖", 330, 100, 30], ["🧥", 366, 100, 30], ["🪞", 300, 170, 36]] },
  pharmacy: { kind: "indoor", wall: "#e6f4e9", floor: "#9fb3a3", sign: "药店", signColor: "#2f8a5b", counter: "#ffffff", props: [["💊", 186, 150, 16], ["🧴", 214, 148, 16], ["🩹", 240, 150, 14], ["🌡️", 340, 70, 22]] },
  police: { kind: "indoor", wall: "#e1e6ef", floor: "#8d97a8", sign: "派出所", signColor: "#1e2a44", counter: "#2c3e66", clock: true, props: [["🚓", 330, 70, 30], ["📋", 196, 150, 16], ["☎️", 226, 150, 16]] },
  airport: { kind: "indoor", wall: "#e6eef5", floor: "#b4bec8", sign: "值机", signColor: "#1e6fb8", window: true, counter: "#4a5a6a", props: [["✈️", 330, 52, 26], ["🧳", 360, 196, 28], ["🛂", 196, 150, 16]] },
  office: { kind: "indoor", wall: "#eef0f2", floor: "#8a8f96", window: true, clock: true, props: [["💻", 186, 150, 18], ["📊", 40, 80, 34], ["☕", 222, 150, 14], ["🪴", 18, 186, 30]], counter: "#c9b08a" },
  homevisit: { kind: "indoor", wall: "#f6e4c8", floor: "#a87a4f", window: true, lanterns: true, props: [["🥟", 186, 150, 16], ["🍵", 214, 150, 14], ["🍊", 238, 150, 14], ["🖼️", 40, 70, 34], ["🛋️", 350, 196, 34]], counter: "#7a4d2a" },
  cinema: { kind: "indoor", wall: "#2c1f3a", floor: "#4a2b45", sign: "电影院", signColor: "#e5b13a", counter: "#7a2b3b", props: [["🍿", 188, 150, 18], ["🥤", 218, 150, 16], ["🎬", 330, 60, 30], ["🎟️", 50, 60, 26]] },
  salon: { kind: "indoor", wall: "#f1e6f5", floor: "#b9a6c2", sign: "理发店", signColor: "#7b3f9e", props: [["💈", 30, 140, 40], ["🪞", 200, 90, 46], ["✂️", 330, 150, 20], ["💺", 200, 186, 34]] },
  park: { kind: "outdoor", wall: "#bfe3f2", floor: "#8fc771", props: [["🌳", 40, 150, 56], ["🌳", 350, 150, 50], ["🌸", 300, 196, 20], ["🪑", 90, 196, 28], ["🐦", 260, 60, 16]] },
  gym: { kind: "indoor", wall: "#e9ecef", floor: "#6c757d", sign: "健身房", signColor: "#c0392b", window: true, props: [["🏋️", 40, 180, 34], ["🚴", 340, 180, 34], ["🥤", 200, 150, 16]] },
} satisfies Record<string, Place>;

export type PlaceId = keyof typeof PLACES;

function PlaceScene({ p }: { p: Place }) {
  if (p.kind === "outdoor") {
    return (
      <>
        <rect width="400" height="240" fill={p.wall} />
        <circle className="sc-pulse" cx="350" cy="40" r="18" fill="#ffd23f" />
        <g className="sc-drift-slow"><ellipse cx="80" cy="44" rx="26" ry="10" fill="#fff" /><ellipse cx="100" cy="38" rx="16" ry="10" fill="#fff" /></g>
        <g className="sc-drift"><ellipse cx="230" cy="70" rx="20" ry="8" fill="#fff" opacity=".9" /></g>
        <path d="M0 150 Q100 120 200 140 T400 132 V240 H0 Z" fill={p.floor} />
        <path d="M0 196 Q200 176 400 196 V240 H0 Z" fill="#d8c59a" />
        {p.props.map(([e, x, y, size], i) => (
          <text key={i} className={e === "🐦" ? "sc-drift" : i % 2 ? "sc-sway" : undefined} x={x} y={y} fontSize={size} style={{ transformOrigin: `${x + size / 2}px ${y}px` }}>{e}</text>
        ))}
      </>
    );
  }
  return (
    <>
      <rect width="400" height="240" fill={p.wall} />
      <rect width="400" height="12" fill="rgba(0,0,0,.08)" />
      {p.window && (
        <g>
          <rect x="262" y="30" width="96" height="74" rx="4" fill="#bfe3f2" stroke="#8a6a45" strokeWidth="5" />
          <clipPath id={`w-${p.sign ?? "x"}`}><rect x="262" y="30" width="96" height="74" /></clipPath>
          <g clipPath={`url(#w-${p.sign ?? "x"})`}>
            <g className="sc-drift-slow"><ellipse cx="280" cy="56" rx="16" ry="7" fill="#fff" /><ellipse cx="294" cy="52" rx="10" ry="7" fill="#fff" /></g>
            <path d="M262 104 Q300 84 320 96 T358 90 V104 Z" fill="#7fb069" />
          </g>
          <path d="M310 30 V104 M262 67 H358" stroke="#8a6a45" strokeWidth="3" />
        </g>
      )}
      {p.sign && (
        <g>
          <rect x="140" y="24" width="120" height="40" rx="6" fill={p.signColor ?? "#b8312f"} />
          <text x="200" y="53" textAnchor="middle" fontFamily="'Ma Shan Zheng','Noto Serif SC',serif" fontSize="24" fill="#fff8e7">{p.sign}</text>
        </g>
      )}
      {p.clock && (
        <g>
          <circle cx="100" cy="44" r="14" fill="#fff" stroke="#555" strokeWidth="3" />
          <line x1="100" y1="44" x2="100" y2="36" stroke="#333" strokeWidth="2" />
          <line className="sc-clock" x1="100" y1="44" x2="108" y2="44" stroke="#b8312f" strokeWidth="1.5" style={{ transformOrigin: "100px 44px" }} />
        </g>
      )}
      {p.lanterns && <><Lantern x={40} y={40} s={0.9} /><Lantern x={370} y={40} s={0.9} d={0.6} /></>}
      <rect y="178" width="400" height="62" fill={p.floor} />
      <path d="M0 196 H400 M0 216 H400" stroke="rgba(0,0,0,.12)" strokeWidth="2" />
      {p.counter && (
        <g>
          <rect x="150" y="156" width="110" height="10" rx="2" fill={p.counter} />
          <rect x="156" y="166" width="98" height="40" fill={p.counter} opacity=".85" />
        </g>
      )}
      {p.props.map(([e, x, y, size], i) => (
        <text key={i} className={i === 0 ? "sc-bob" : undefined} x={x} y={y} fontSize={size}>{e}</text>
      ))}
      {p.props.some(([e]) => e === "☕") && <Steam x={194} y={130} />}
    </>
  );
}

const Lantern = ({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) => (
  <g className="sc-swing" style={{ transformOrigin: `${x}px ${y - 18 * s}px`, animationDelay: `${d}s` }}>
    <line x1={x} y1={y - 18 * s} x2={x} y2={y - 10 * s} stroke="#3b2a20" strokeWidth="1.2" />
    <ellipse cx={x} cy={y} rx={11 * s} ry={10 * s} fill="#d63a2f" />
    <path d={`M${x - 11 * s} ${y} H${x + 11 * s}`} stroke="#f2c14e" strokeWidth={1.2 * s} />
    <rect x={x - 5 * s} y={y - 12 * s} width={10 * s} height={3 * s} fill="#f2c14e" />
    <rect x={x - 5 * s} y={y + 9 * s} width={10 * s} height={3 * s} fill="#f2c14e" />
    <line x1={x} y1={y + 12 * s} x2={x} y2={y + 20 * s} stroke="#f2c14e" strokeWidth="1.2" />
    <ellipse className="sc-glow" cx={x} cy={y} rx={18 * s} ry={16 * s} fill="#ffb347" opacity=".18" />
  </g>
);

const Steam = ({ x, y }: { x: number; y: number }) => (
  <g>
    {[0, 1, 2].map((i) => (
      <path key={i} className="sc-steam" style={{ animationDelay: `${i * 0.8}s` }} d={`M${x + i * 6 - 6} ${y} q4 -6 0 -12 q-4 -6 0 -12`} stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity=".7" />
    ))}
  </g>
);

function Classroom() {
  return (
    <>
      <rect width="400" height="240" fill="#f2e2c2" />
      <rect y="0" width="400" height="10" fill="#d9c39a" />
      {/* window */}
      <rect x="292" y="34" width="84" height="84" rx="4" fill="#bfe3f2" stroke="#8a6a45" strokeWidth="5" />
      <g clipPath="url(#win)">
        <g className="sc-drift-slow"><ellipse cx="300" cy="62" rx="16" ry="7" fill="#fff" /><ellipse cx="314" cy="58" rx="10" ry="7" fill="#fff" /></g>
        <circle cx="356" cy="52" r="9" fill="#ffd23f" />
        <path d="M292 118 Q320 96 340 110 T376 104 V118 Z" fill="#7fb069" />
      </g>
      <clipPath id="win"><rect x="292" y="34" width="84" height="84" /></clipPath>
      <path d="M334 34 V118 M292 76 H376" stroke="#8a6a45" strokeWidth="3" />
      {/* chalkboard */}
      <rect x="30" y="30" width="200" height="104" rx="4" fill="#2f4a3a" stroke="#8a6a45" strokeWidth="6" />
      <text x="62" y="78" fontFamily="'Ma Shan Zheng','Noto Serif SC',serif" fontSize="30" fill="#f3f1e7" opacity=".92">你好！</text>
      <text x="60" y="110" fontFamily="'Noto Sans',sans-serif" fontSize="13" fill="#f3f1e7" opacity=".7">nǐ hǎo · 学中文</text>
      <rect x="160" y="126" width="24" height="5" rx="2" fill="#f3f1e7" />
      {/* clock */}
      <circle cx="262" cy="46" r="14" fill="#fff" stroke="#8a6a45" strokeWidth="3" />
      <line x1="262" y1="46" x2="262" y2="38" stroke="#333" strokeWidth="2" />
      <line className="sc-clock" x1="262" y1="46" x2="270" y2="46" stroke="#b8312f" strokeWidth="1.5" style={{ transformOrigin: "262px 46px" }} />
      {/* floor & desks */}
      <rect y="186" width="400" height="54" fill="#c79a63" />
      <path d="M0 200 H400 M0 218 H400" stroke="#b5884f" strokeWidth="2" />
      <rect x="150" y="168" width="100" height="10" rx="2" fill="#8a5a33" />
      <rect x="160" y="178" width="6" height="30" fill="#6d4526" /><rect x="234" y="178" width="6" height="30" fill="#6d4526" />
      <rect x="176" y="158" width="26" height="10" rx="1" fill="#e17055" /><rect x="206" y="160" width="20" height="8" rx="1" fill="#74b9ff" />
    </>
  );
}

function TeaHouse() {
  return (
    <>
      <rect width="400" height="240" fill="#6b2e22" />
      <rect width="400" height="240" fill="url(#tea-wall)" />
      <defs>
        <linearGradient id="tea-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1f16" /><stop offset="1" stopColor="#8a3d28" /></linearGradient>
      </defs>
      {/* moon window with bamboo */}
      <circle cx="200" cy="92" r="62" fill="#cfe8d6" stroke="#2e1a12" strokeWidth="8" />
      <g clipPath="url(#moonwin)">
        {[150, 172, 228, 250].map((x, i) => (
          <g key={x} className="sc-sway" style={{ transformOrigin: `${x}px 160px`, animationDelay: `${i * 0.6}s` }}>
            <rect x={x} y="20" width="6" height="140" fill="#5b8c3e" />
            <path d={`M${x + 3} 60 l18 -8 M${x + 3} 90 l-18 -6 M${x + 3} 118 l16 -10`} stroke="#6fae4c" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <clipPath id="moonwin"><circle cx="200" cy="92" r="58" /></clipPath>
      <path d="M200 30 V154 M138 92 H262" stroke="#2e1a12" strokeWidth="3" opacity=".7" />
      {/* lattice side panels */}
      {[20, 320].map((x) => (
        <g key={x} stroke="#c9974d" strokeWidth="2.4" fill="none" opacity=".75">
          <rect x={x} y="30" width="60" height="120" />
          <path d={`M${x} 60 H${x + 60} M${x} 90 H${x + 60} M${x} 120 H${x + 60} M${x + 20} 30 V150 M${x + 40} 30 V150`} />
        </g>
      ))}
      <Lantern x={110} y={40} d={0} />
      <Lantern x={290} y={40} d={0.8} />
      {/* table, teapot, cups */}
      <rect y="190" width="400" height="50" fill="#3a1d13" />
      <rect x="140" y="170" width="120" height="12" rx="3" fill="#7a4a2a" />
      <rect x="150" y="182" width="8" height="34" fill="#5a3520" /><rect x="242" y="182" width="8" height="34" fill="#5a3520" />
      <ellipse cx="196" cy="160" rx="16" ry="12" fill="#e8e1d1" />
      <path d="M210 156 q12 -2 12 -10" stroke="#e8e1d1" strokeWidth="4" fill="none" />
      <rect x="190" y="145" width="12" height="4" rx="2" fill="#c9974d" />
      <rect x="224" y="162" width="12" height="8" rx="2" fill="#e8e1d1" />
      <Steam x={196} y={142} />
    </>
  );
}

function Street({ driving }: { driving?: boolean }) {
  const buildings = (fill: string, y: number, w: number, hs: number[]) =>
    hs.map((h, i) => (
      <g key={i}>
        <rect x={i * w} y={y - h} width={w - 6} height={h} fill={fill} />
        {Array.from({ length: Math.floor(h / 22) }, (_, r) => (
          <rect key={r} x={i * w + 8} y={y - h + 10 + r * 22} width={w - 22} height="8" fill="#ffe29a" opacity=".55" />
        ))}
      </g>
    ));
  return (
    <>
      <rect width="400" height="240" fill="url(#sky)" />
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a8" /><stop offset="1" stopColor="#f7a072" /></linearGradient>
      </defs>
      <circle cx="320" cy="60" r="22" fill="#fff1c1" opacity=".9" />
      <g className={"sc-parallax-far" + (driving ? " is-moving" : "")}>
        <g opacity=".55">{buildings("#b46a55", 170, 50, [70, 100, 60, 120, 80, 95, 65, 110])}</g>
        <g opacity=".55" transform="translate(400 0)">{buildings("#b46a55", 170, 50, [70, 100, 60, 120, 80, 95, 65, 110])}</g>
      </g>
      <g className={"sc-parallax-near" + (driving ? " is-moving" : "")}>
        {[0, 400].map((dx) => (
          <g key={dx} transform={`translate(${dx} 0)`}>
            {buildings("#7a3f3a", 176, 80, [60, 90, 50, 75, 85])}
            <rect x="120" y="96" width="28" height="9" fill="#b8312f" />
            <text x="124" y="104" fontSize="7" fill="#ffe29a" fontFamily="'Noto Serif SC',serif">酒店</text>
          </g>
        ))}
      </g>
      <rect y="176" width="400" height="64" fill="#4b4b55" />
      <rect y="172" width="400" height="6" fill="#9b9590" />
      <g className={"sc-road" + (driving ? " is-moving" : "")}>
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 70} y="212" width="36" height="4" fill="#f5f0e6" />)}
      </g>
    </>
  );
}

function Market() {
  return (
    <>
      <rect width="400" height="240" fill="url(#night)" />
      <defs>
        <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1b3a" /><stop offset="1" stopColor="#4a2c4f" /></linearGradient>
      </defs>
      {Array.from({ length: 12 }, (_, i) => <circle key={i} className="sc-twinkle" style={{ animationDelay: `${i * 0.35}s` }} cx={(i * 67) % 400} cy={(i * 29) % 60 + 8} r="1.3" fill="#fff" />)}
      {/* string of lights */}
      <path d="M0 30 Q100 62 200 30 T400 30" stroke="#2b2219" strokeWidth="1" fill="none" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = i * 33 + 4;
        const t = (x % 200) / 200;
        const y = 30 + 4 * 32 * t * (1 - t);
        return <circle key={i} className="sc-bulb" style={{ animationDelay: `${i * 0.2}s` }} cx={x} cy={y + 3} r="3.4" fill={["#ffd166", "#ef476f", "#06d6a0"][i % 3]} />;
      })}
      {/* stalls */}
      {[{ x: 10, c: "#b8312f" }, { x: 210, c: "#d68c2f" }].map((s, k) => (
        <g key={k}>
          <rect x={s.x} y="92" width="180" height="96" fill="#3a2a22" />
          <path d={`M${s.x - 6} 92 h192 l-10 -26 h-172 z`} fill={s.c} />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${s.x + 6 + i * 30} 92 q15 14 30 0`} fill={i % 2 ? "#fff3e0" : s.c} />)}
          {k === 0
            ? ["#e17055", "#00b894", "#fdcb6e", "#6c5ce7", "#d63031"].map((c, i) => (
                <g key={i} className="sc-sway" style={{ transformOrigin: `${s.x + 22 + i * 32}px 108px`, animationDelay: `${i * 0.3}s` }}>
                  <line x1={s.x + 22 + i * 32} y1="104" x2={s.x + 22 + i * 32} y2="114" stroke="#c9974d" />
                  <rect x={s.x + 10 + i * 32} y="114" width="24" height="22" rx="4" fill={c} />
                  <path d={`M${s.x + 15 + i * 32} 116 q7 -10 14 0`} stroke={c} strokeWidth="2" fill="none" />
                </g>
              ))
            : ["🍢", "🍡", "🥟", "🍗"].map((e, i) => <text key={i} x={s.x + 16 + i * 42} y="140" fontSize="22">{e}</text>)}
          <rect x={s.x} y="150" width="180" height="14" fill="#6d4526" />
        </g>
      ))}
      <Lantern x={200} y={74} s={1.1} />
      <rect y="188" width="400" height="52" fill="#2a1f24" />
      <path d="M0 204 H400" stroke="#3a2c33" strokeWidth="3" />
    </>
  );
}

function Restaurant() {
  return (
    <>
      <rect width="400" height="240" fill="#f0d9b5" />
      <rect y="120" width="400" height="70" fill="#d9b48a" />
      <path d="M0 120 H400" stroke="#a7784c" strokeWidth="4" />
      {/* menu boards */}
      {[["饺子", "¥28"], ["面条", "¥22"], ["米饭", "¥3"], ["啤酒", "¥12"]].map(([d, p], i) => (
        <g key={d}>
          <rect x={30 + i * 88} y="22" width="72" height="44" rx="3" fill="#2e1a12" />
          <text x={42 + i * 88} y="48" fontSize="16" fill="#f7e6c4" fontFamily="'Noto Serif SC',serif">{d}</text>
          <text x={48 + i * 88} y="61" fontSize="9" fill="#f2c14e" fontFamily="'Noto Sans',sans-serif">{p}</text>
        </g>
      ))}
      <Lantern x={60} y={98} s={0.8} d={0.4} />
      <Lantern x={340} y={98} s={0.8} d={1.2} />
      {/* steamer stack */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={176} y={138 - i * 14} width="48" height="14" rx="3" fill="#c79a5b" stroke="#8a6436" />
          <path d={`M176 ${145 - i * 14} H224`} stroke="#8a6436" />
        </g>
      ))}
      <ellipse cx="200" cy="108" rx="26" ry="6" fill="#b5884f" />
      <Steam x={200} y={100} />
      <rect y="190" width="400" height="50" fill="#8a5a33" />
      <path d="M0 206 H400 M0 224 H400" stroke="#7a4d2a" strokeWidth="2" />
      <ellipse cx="200" cy="184" rx="70" ry="10" fill="#6d4526" />
      <text x="180" y="182" fontSize="16">🥟</text>
      <text x="206" y="182" fontSize="14">🍚</text>
    </>
  );
}

export function SceneBackdrop({ id, driving }: { id: SceneId; driving?: boolean }) {
  return (
    <svg className="scene-svg" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {id === "classroom" && <Classroom />}
      {id === "teahouse" && <TeaHouse />}
      {id === "street" && <Street driving={driving} />}
      {id === "market" && <Market />}
      {id === "restaurant" && <Restaurant />}
      {id in PLACES && <PlaceScene p={PLACES[id as PlaceId]} />}
    </svg>
  );
}

/** A taxi with room for passengers in its windows. */
export function Taxi({ children, driving }: { children?: React.ReactNode; driving?: boolean }) {
  return (
    <div className={"taxi" + (driving ? " is-driving" : "")}>
      <div className="taxi-windows">{children}</div>
      <svg viewBox="0 0 220 110" className="taxi-svg" aria-hidden="true">
        <path fillRule="evenodd" d="M30 40 L62 10 H150 L184 40 Z M68 16 H104 V40 H48 Z M110 16 H146 L172 40 H110 Z" fill="#f2c230" />
        <path d="M68 16 H104 V40 H48 Z" fill="#bfe3f2" opacity=".22" />
        <path d="M110 16 H146 L172 40 H110 Z" fill="#bfe3f2" opacity=".22" />
        <rect x="94" y="0" width="34" height="11" rx="3" fill="#b8312f" />
        <text x="99" y="9" fontSize="8" fill="#fff" fontFamily="'Noto Serif SC',serif">出租</text>
        <rect x="8" y="40" width="204" height="40" rx="12" fill="#f2c230" />
        <path d="M8 60 H212" stroke="#2b2219" strokeWidth="5" strokeDasharray="8 8" />
        <circle cx="206" cy="50" r="5" fill="#fff6b0" />
        <rect x="8" y="48" width="8" height="8" rx="2" fill="#e74c3c" />
        <g className="taxi-wheel" style={{ transformOrigin: "52px 82px" }}><circle cx="52" cy="82" r="17" fill="#2b2219" /><circle cx="52" cy="82" r="7" fill="#aaa" /><path d="M52 75 V89 M45 82 H59" stroke="#666" strokeWidth="2" /></g>
        <g className="taxi-wheel" style={{ transformOrigin: "168px 82px" }}><circle cx="168" cy="82" r="17" fill="#2b2219" /><circle cx="168" cy="82" r="7" fill="#aaa" /><path d="M168 75 V89 M161 82 H175" stroke="#666" strokeWidth="2" /></g>
      </svg>
    </div>
  );
}
