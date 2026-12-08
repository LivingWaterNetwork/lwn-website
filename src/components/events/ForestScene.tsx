import { useId } from "react";

/**
 * Original illustrated atmosphere for the cabin retreat. It is artwork, not a
 * photograph of the property, and the page labels it as illustrative. Pines are
 * generated from a fixed seed so server and client markup always match.
 */

export type SceneVariant = "dusk" | "morning" | "sunrise";

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pines(seed: number, count: number, baseY: number, minH: number, maxH: number) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const x = (i + r() * 0.8) * (1440 / count);
    const h = minH + r() * (maxH - minH);
    const w = h * 0.34;
    const tiers = 4;
    for (let t = 0; t < tiers; t++) {
      const top = baseY - h + t * h * 0.2;
      const bottom = top + h * 0.34;
      const hw = w * (0.4 + t * 0.2);
      d += `M${x.toFixed(1)} ${top.toFixed(1)}L${(x - hw).toFixed(1)} ${bottom.toFixed(1)}L${(x + hw).toFixed(1)} ${bottom.toFixed(1)}Z`;
    }
    d += `M${(x - 2).toFixed(1)} ${(baseY - h * 0.12).toFixed(1)}h4v${(h * 0.14 + 12).toFixed(1)}h-4Z`;
  }
  return d;
}

function ridge(seed: number, baseY: number, amp: number, step = 90) {
  const r = rng(seed);
  let d = `M0 800L0 ${baseY}`;
  for (let x = 0; x <= 1440 + step; x += step) {
    d += `L${x} ${(baseY - r() * amp).toFixed(1)}`;
  }
  return d + "L1440 800Z";
}

const SKY: Record<SceneVariant, { stops: [string, string][]; far: string; mid: string; near: string; mist: string }> = {
  dusk: {
    stops: [["0", "#0a1c2a"], ["0.45", "#1b3b47"], ["0.78", "#a8573a"], ["1", "#f2a65a"]],
    far: "#1c3a3f",
    mid: "#11292a",
    near: "#071611",
    mist: "#f2a65a",
  },
  morning: {
    stops: [["0", "#35606a"], ["0.55", "#8fb5ae"], ["1", "#e7e4cf"]],
    far: "#6f9a8f",
    mid: "#3f7060",
    near: "#173a30",
    mist: "#f4f1e0",
  },
  sunrise: {
    stops: [["0", "#173a4a"], ["0.4", "#5a7f7c"], ["0.75", "#e9b673"], ["1", "#f7d8a0"]],
    far: "#46706b",
    mid: "#244f45",
    near: "#0e2a22",
    mist: "#f7d8a0",
  },
};

export function ForestScene({
  variant,
  className = "",
  fire = false,
  stars = false,
}: {
  variant: SceneVariant;
  className?: string;
  /** Warm fire glow in the foreground. */
  fire?: boolean;
  stars?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const c = SKY[variant];
  const starPts = (() => {
    const r = rng(7);
    return Array.from({ length: 36 }, () => ({ x: r() * 1440, y: r() * 360, s: 0.8 + r() * 1.6, d: Math.round(r() * 4000) }));
  })();
  const sun = variant === "dusk" ? { x: 1080, y: 520, r: 70, o: 0.55 } : variant === "sunrise" ? { x: 420, y: 470, r: 84, o: 0.8 } : { x: 980, y: 300, r: 46, o: 0.45 };

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMax slice"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          {c.stops.map(([o, col]) => (
            <stop key={o} offset={o} stopColor={col} />
          ))}
        </linearGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0" stopColor="#fff2d2" stopOpacity={sun.o} />
          <stop offset="1" stopColor="#fff2d2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.mist} stopOpacity="0" />
          <stop offset="1" stopColor={c.mist} stopOpacity="0.38" />
        </linearGradient>
        <radialGradient id={`${uid}-fire`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd08a" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#f2893a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f2893a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="800" fill={`url(#${uid}-sky)`} />

      {stars &&
        starPts.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff6dd" className="ev-twinkle" style={{ "--ev-delay": `${s.d}ms` } as React.CSSProperties} />
        ))}

      <circle cx={sun.x} cy={sun.y} r={sun.r * 4} fill={`url(#${uid}-sun)`} />
      <circle cx={sun.x} cy={sun.y} r={sun.r} fill="#fff2d2" opacity={variant === "dusk" ? 0.8 : 0.9} />

      <path d={ridge(11, 520, 90, 120)} fill={c.far} />
      <path d={pines(21, 34, 560, 50, 90)} fill={c.far} opacity="0.9" />
      <rect y="470" width="1440" height="140" fill={`url(#${uid}-mist)`} />
      <path d={ridge(31, 590, 70, 80)} fill={c.mid} />
      <path d={pines(41, 24, 640, 90, 170)} fill={c.mid} />
      <rect y="560" width="1440" height="120" fill={`url(#${uid}-mist)`} opacity="0.7" />
      <path d={ridge(51, 690, 40, 70)} fill={c.near} />
      <path d={pines(61, 16, 800, 220, 420)} fill={c.near} />

      {fire && (
        <g className="ev-flicker" style={{ transformOrigin: "720px 720px" }}>
          <ellipse cx="720" cy="740" rx="360" ry="150" fill={`url(#${uid}-fire)`} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={700 + i * 8} cy="700" r={1.6 + (i % 3) * 0.6} fill="#ffc678" className="ev-ember" style={{ "--ev-delay": `${i * 900}ms`, "--ev-dx": `${(i % 2 ? 1 : -1) * (14 + i * 6)}px` } as React.CSSProperties} />
          ))}
          <path d="M720 690C700 722 686 742 720 768C754 742 740 720 720 690Z" fill="#ffb55e" opacity="0.95" />
          <path d="M720 722C710 740 706 752 720 764C734 752 730 740 720 722Z" fill="#fff0c8" />
        </g>
      )}
    </svg>
  );
}
