import { motion } from "framer-motion";
import { useMemo } from "react";

/** Plum-blossom petals drifting down behind the app. */
export function Petals({ count = 9 }: { count?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 97) % 100,
        delay: (i * 1.7) % 12,
        duration: 13 + ((i * 5) % 9),
        size: 8 + ((i * 3) % 7),
        drift: i % 2 ? 60 : -50,
      })),
    [count]
  );
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.8,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ["--drift" as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/** Soft ink clouds drifting across the header. */
export function DriftingClouds() {
  return (
    <div className="drift-clouds" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <svg key={i} className={`drift-cloud drift-cloud--${i}`} viewBox="0 0 120 50">
          <path d="M10 40c0-8 7-14 15-14 3-9 16-12 22-4 7-6 19-3 21 6 8-2 16 3 16 12z" />
          <path d="M70 44c0-6 5-10 11-10 3-7 13-8 17-2 6 0 11 5 10 12z" />
        </svg>
      ))}
    </div>
  );
}

/** Red lanterns floating up — a celebration. */
export function Lanterns({ count = 7 }: { count?: number }) {
  return (
    <div className="lantern-burst" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <motion.span
          key={i}
          className="lantern"
          style={{ left: `${8 + i * (84 / (count - 1))}%` }}
          initial={{ y: 40, opacity: 0, scale: 0.6 }}
          animate={{ y: -260 - (i % 3) * 40, opacity: [0, 1, 1, 0], scale: 1, rotate: [0, -8, 8, 0] }}
          transition={{ duration: 3.2 + (i % 3) * 0.5, delay: i * 0.12, ease: "easeOut" }}
        >
          🏮
        </motion.span>
      ))}
    </div>
  );
}
