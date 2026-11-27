import type { CSSProperties } from "react";

/**
 * Decorative shapes drawn in the illustration palette. They are aria-hidden and
 * sit behind content. Hero shapes drift on scroll (data-speed is the yPercent
 * they travel while the hero scrolls away).
 */
type Shape = { kind: "ring" | "squiggle" | "dots" | "tri" | "plus" | "half" | "star"; color: string; style: CSSProperties; speed?: number; size: number };

const SETS: Record<string, Shape[]> = {
  hero: [
    { kind: "ring", color: "var(--illo-violet)", size: 120, style: { left: "-30px", top: "120px" }, speed: 60 },
    { kind: "squiggle", color: "var(--illo-pink)", size: 160, style: { right: "4%", top: "30px" }, speed: -40 },
    { kind: "dots", color: "var(--illo-teal)", size: 140, style: { left: "44%", top: "36px" }, speed: 30 },
    { kind: "plus", color: "var(--color-accent)", size: 44, style: { left: "38%", bottom: "34%" }, speed: 80 },
    { kind: "star", color: "var(--illo-yellow)", size: 56, style: { right: "3%", bottom: "30%" }, speed: -60 },
  ],
  showreel: [
    { kind: "half", color: "var(--illo-yellow)", size: 180, style: { right: "-40px", top: "40px" } },
    { kind: "dots", color: "var(--illo-violet)", size: 120, style: { left: "2%", bottom: "40px" } },
  ],
  projects: [
    { kind: "squiggle", color: "var(--illo-teal)", size: 170, style: { left: "1%", top: "60px" } },
    { kind: "ring", color: "var(--illo-pink)", size: 90, style: { right: "4%", bottom: "60px" } },
  ],
  contact: [
    { kind: "tri", color: "var(--illo-pink)", size: 70, style: { left: "6%", top: "50px" } },
    { kind: "plus", color: "var(--illo-violet)", size: 40, style: { left: "20%", bottom: "50px" } },
  ],
};

function Glyph({ kind, color }: { kind: Shape["kind"]; color: string }) {
  const ink = "var(--text-strong)";
  switch (kind) {
    case "ring":
      return <circle cx="50" cy="50" r="38" fill="none" stroke={color} strokeWidth="14" />;
    case "squiggle":
      return <path d="M4 60 Q16 30 28 60 T52 60 T76 60 T100 60" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />;
    case "dots":
      return (
        <g fill={color}>
          {Array.from({ length: 25 }, (_, i) => (
            <circle key={i} cx={10 + (i % 5) * 20} cy={10 + Math.floor(i / 5) * 20} r="4" />
          ))}
        </g>
      );
    case "tri":
      return <path d="M50 8 L94 88 H6 Z" fill={color} stroke={ink} strokeWidth="5" strokeLinejoin="round" />;
    case "plus":
      return <path d="M50 10 V90 M10 50 H90" stroke={color} strokeWidth="18" strokeLinecap="round" />;
    case "half":
      return <path d="M6 94 A44 44 0 0 1 94 94 Z" fill={color} stroke={ink} strokeWidth="5" />;
    case "star":
      return (
        <path
          d="M50 6 L61 38 L94 40 L68 60 L77 93 L50 74 L23 93 L32 60 L6 40 L39 38 Z"
          fill={color}
          stroke={ink}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      );
  }
}

export function Decor({ variant }: { variant: keyof typeof SETS }) {
  return (
    <div className="decor" aria-hidden="true">
      {SETS[variant].map((s, i) => (
        <svg key={i} className="deco" data-speed={s.speed} viewBox="0 0 100 100" style={{ width: s.size, height: s.size, ...s.style }}>
          <Glyph kind={s.kind} color={s.color} />
        </svg>
      ))}
    </div>
  );
}
