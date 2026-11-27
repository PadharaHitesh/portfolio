/**
 * Hand-drawn 2D developer character in a flat "sticker" style: a man around 30
 * with a full beard and glasses, typing on a laptop with a coffee mug and a plant.
 *
 * Every moving part is its own <g> with a class, so two engines can drive it:
 * - The website animates the classes with GSAP (see Hero.tsx). Pass no pose.
 * - Remotion passes a `pose` computed from the current frame (see remotion/Showreel.tsx).
 * Pose values are written to the SVG `transform` attribute only when a pose is given,
 * so they never fight GSAP on the website.
 */

export const ILLO = {
  ink: "#1C1E3A",
  violet: "#6C4DFF",
  teal: "#19C3A6",
  yellow: "#FFC93C",
  pink: "#FF5D8F",
  orange: "#FF6B35",
  lavender: "#E3E0FF",
  skin: "#C98B5E",
  skinShade: "#B07650",
  hair: "#2A1E1A",
  white: "#FFFFFF",
};

export type Pose = {
  /** 0 = eyes open, 1 = closed */
  blink?: number;
  /** Typing bounce in px, left and right hand */
  handL?: number;
  handR?: number;
  /** Head tilt in degrees */
  head?: number;
  /** 0 = typing, 1 = right arm fully raised in a wave; wiggle adds rotation */
  wave?: number;
  wiggle?: number;
  /** Speech bubble 0..1 */
  bubble?: number;
  /** Steam phase 0..1 */
  steam?: number;
  /** Float offset for the badges in px */
  float?: number;
  /** Badge and bubble reveal 0..1 */
  badges?: number;
};

type Props = {
  pose?: Pose;
  bubbleText?: string;
  showBadges?: boolean;
  className?: string;
  title?: string;
};

const S = 4; // outline width

export function Character({ pose, bubbleText = "Hi, I'm Hitesh!", showBadges = true, className, title }: Props) {
  const p = pose;
  const t = (v: string | undefined) => (p ? v : undefined);
  const steam = p?.steam ?? 0;
  const badgeIn = p?.badges ?? 1;
  // Badges always need their base position; a pose adds the float and pop-in scale.
  const badge = (i: number, x: number, y: number) =>
    p
      ? `translate(${x} ${y + (p.float ?? 0) * (i % 2 ? -1 : 1)}) scale(${Math.min(1, Math.max(0, badgeIn * 4 - i * 0.6))})`
      : `translate(${x} ${y})`;

  return (
    <svg className={className} viewBox="0 0 520 480" role="img" aria-label={title ?? "Cartoon of Hitesh, a bearded developer in glasses, typing on a laptop"}>
      {/* Backdrop */}
      <ellipse cx="260" cy="452" rx="200" ry="14" fill={ILLO.ink} opacity="0.12" />
      <circle className="ch-blob" cx="260" cy="232" r="186" fill={ILLO.yellow} stroke={ILLO.ink} strokeWidth={S} />

      {/* Plant */}
      <g className="ch-plant">
        <ellipse cx="64" cy="318" rx="12" ry="30" transform="rotate(-28 64 318)" fill={ILLO.teal} stroke={ILLO.ink} strokeWidth={S} />
        <ellipse cx="96" cy="314" rx="12" ry="32" transform="rotate(24 96 314)" fill={ILLO.teal} stroke={ILLO.ink} strokeWidth={S} />
        <ellipse cx="80" cy="298" rx="11" ry="36" fill="#2FD9BA" stroke={ILLO.ink} strokeWidth={S} />
      </g>
      <path d="M52 356 H108 L102 406 H58 Z" fill={ILLO.pink} stroke={ILLO.ink} strokeWidth={S} strokeLinejoin="round" />

      {/* Body */}
      <rect x="240" y="258" width="40" height="44" fill={ILLO.skin} stroke={ILLO.ink} strokeWidth={S} />
      <path d="M156 420 V348 Q156 300 204 292 H316 Q364 300 364 348 V420 Z" fill={ILLO.violet} stroke={ILLO.ink} strokeWidth={S} strokeLinejoin="round" />
      <path d="M226 292 Q260 322 294 292" fill={ILLO.skin} stroke={ILLO.ink} strokeWidth={S} strokeLinejoin="round" />
      <path d="M246 306 L243 338 M274 306 L277 338" stroke={ILLO.white} strokeWidth="4" strokeLinecap="round" />

      {/* Head */}
      <g className="ch-head" transform={t(`rotate(${p?.head ?? 0} 260 280)`)}>
        <circle cx="197" cy="214" r="14" fill={ILLO.skin} stroke={ILLO.ink} strokeWidth={S} />
        <circle cx="323" cy="214" r="14" fill={ILLO.skin} stroke={ILLO.ink} strokeWidth={S} />
        <ellipse cx="260" cy="206" rx="62" ry="70" fill={ILLO.skin} stroke={ILLO.ink} strokeWidth={S} />
        {/* Hair */}
        <path
          d="M198 200 Q186 124 262 122 Q336 126 322 200 Q318 168 298 160 Q270 176 236 156 Q206 160 198 200 Z"
          fill={ILLO.hair}
          stroke={ILLO.ink}
          strokeWidth={S}
          strokeLinejoin="round"
        />
        {/* Beard */}
        <path
          d="M199 214 Q198 296 260 298 Q322 296 321 214 Q316 248 298 252 Q262 266 222 252 Q204 248 199 214 Z"
          fill={ILLO.hair}
          stroke={ILLO.ink}
          strokeWidth={S}
          strokeLinejoin="round"
        />
        <path d="M234 250 Q247 238 260 247 Q273 238 286 250 Q273 256 260 252 Q247 256 234 250 Z" fill={ILLO.hair} />
        <path d="M244 260 Q260 276 276 260 Z" fill={ILLO.white} stroke={ILLO.ink} strokeWidth="3" strokeLinejoin="round" />
        {/* Nose and cheeks */}
        <path d="M262 212 Q252 232 264 236" fill="none" stroke={ILLO.skinShade} strokeWidth="4" strokeLinecap="round" />
        <circle cx="222" cy="232" r="7" fill={ILLO.pink} opacity="0.35" />
        <circle cx="298" cy="232" r="7" fill={ILLO.pink} opacity="0.35" />
        {/* Brows and eyes */}
        <path className="ch-brows" d="M216 174 Q232 166 246 173 M274 173 Q288 166 304 174" fill="none" stroke={ILLO.hair} strokeWidth="6" strokeLinecap="round" />
        <g className="ch-eyes" transform={t(`translate(0 ${198 * (1 - (1 - (p?.blink ?? 0) * 0.9))}) scale(1 ${1 - (p?.blink ?? 0) * 0.9})`)}>
          <ellipse cx="232" cy="198" rx="5.5" ry="6.5" fill={ILLO.ink} />
          <ellipse cx="288" cy="198" rx="5.5" ry="6.5" fill={ILLO.ink} />
        </g>
        {/* Glasses */}
        <g fill="none" stroke={ILLO.ink} strokeWidth="5" strokeLinecap="round">
          <rect x="208" y="181" width="46" height="35" rx="13" fill={ILLO.white} fillOpacity="0.28" />
          <rect x="266" y="181" width="46" height="35" rx="13" fill={ILLO.white} fillOpacity="0.28" />
          <path d="M254 195 Q260 189 266 195 M208 193 L198 190 M312 193 L322 190" />
        </g>
        <path d="M216 188 L224 186" stroke={ILLO.white} strokeWidth="3" strokeLinecap="round" />
        <path d="M274 188 L282 186" stroke={ILLO.white} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Left arm and hand (typing) */}
      <g className="ch-hand-l" transform={t(`translate(0 ${p?.handL ?? 0})`)}>
        <path d="M172 326 Q146 360 168 398" fill="none" stroke={ILLO.ink} strokeWidth="34" strokeLinecap="round" />
        <path d="M172 326 Q146 360 168 398" fill="none" stroke={ILLO.violet} strokeWidth="26" strokeLinecap="round" />
        <circle cx="170" cy="400" r="15" fill={ILLO.skin} stroke={ILLO.ink} strokeWidth={S} />
      </g>

      {/* Right arm: types, or waves when clicked */}
      <g className="ch-arm-r" transform={t(`rotate(${-(p?.wave ?? 0) * 150 + (p?.wiggle ?? 0)} 346 322)`)}>
        <g className="ch-hand-r" transform={t(`translate(0 ${p?.handR ?? 0})`)}>
          <path d="M348 326 Q374 360 352 398" fill="none" stroke={ILLO.ink} strokeWidth="34" strokeLinecap="round" />
          <path d="M348 326 Q374 360 352 398" fill="none" stroke={ILLO.violet} strokeWidth="26" strokeLinecap="round" />
          <circle cx="350" cy="400" r="15" fill={ILLO.skin} stroke={ILLO.ink} strokeWidth={S} />
        </g>
      </g>

      {/* Laptop (back of the lid faces us) */}
      <g className="ch-laptop">
        <rect x="178" y="312" width="164" height="96" rx="10" fill={ILLO.lavender} stroke={ILLO.ink} strokeWidth={S} />
        <circle cx="260" cy="358" r="20" fill={ILLO.orange} stroke={ILLO.ink} strokeWidth="3" />
        <text x="260" y="364" textAnchor="middle" fontSize="16" fontWeight="800" fill={ILLO.ink} fontFamily="Archivo Variable, Arial, sans-serif">
          {"</>"}
        </text>
      </g>

      {/* Desk */}
      <rect x="28" y="404" width="464" height="20" rx="10" fill={ILLO.ink} />
      <rect x="70" y="420" width="14" height="34" rx="4" fill={ILLO.ink} />
      <rect x="436" y="420" width="14" height="34" rx="4" fill={ILLO.ink} />

      {/* Coffee */}
      <g className="ch-steam" opacity={p ? 0.6 * Math.sin(steam * Math.PI) : 0.55} transform={t(`translate(0 ${-steam * 14})`)}>
        <path d="M410 354 Q403 342 411 332 Q419 322 411 310 M428 354 Q421 342 429 332 Q437 322 429 310" fill="none" stroke={ILLO.ink} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g className="ch-mug">
        <path d="M438 374 Q458 378 440 398" fill="none" stroke={ILLO.ink} strokeWidth={S + 1} strokeLinecap="round" />
        <rect x="398" y="362" width="42" height="44" rx="7" fill={ILLO.teal} stroke={ILLO.ink} strokeWidth={S} />
        <path d="M408 378 H430" stroke={ILLO.white} strokeWidth="4" strokeLinecap="round" />
      </g>

      {showBadges && (
        <g className="ch-badges" fontFamily="Archivo Variable, Arial, sans-serif" fontWeight="800" fontSize="18" textAnchor="middle">
          <g className="ch-badge" transform={badge(0, 22, 84)}>
            <rect width="88" height="40" rx="20" fill={ILLO.teal} stroke={ILLO.ink} strokeWidth={S} />
            <text x="44" y="26" fill={ILLO.ink}>HLS</text>
          </g>
          <g className="ch-badge" transform={badge(1, 380, 56)}>
            <rect width="122" height="40" rx="20" fill={ILLO.pink} stroke={ILLO.ink} strokeWidth={S} />
            <text x="61" y="26" fill={ILLO.ink}>SCTE-35</text>
          </g>
          <g className="ch-badge" transform={badge(2, 420, 196)}>
            <rect width="88" height="40" rx="20" fill={ILLO.orange} stroke={ILLO.ink} strokeWidth={S} />
            <text x="44" y="26" fill={ILLO.ink}>VAST</text>
          </g>
          <g className="ch-badge" transform={badge(3, 14, 190)}>
            <rect width="70" height="40" rx="20" fill={ILLO.white} stroke={ILLO.ink} strokeWidth={S} />
            <text x="35" y="26" fill={ILLO.ink}>{"{ }"}</text>
          </g>
        </g>
      )}

      {/* Speech bubble, shown on wave */}
      <g className="ch-bubble" opacity={p ? (p.bubble ?? 0) : 0} transform={t(`translate(300 96) scale(${0.6 + 0.4 * (p?.bubble ?? 0)})`) ?? "translate(300 96)"}>
        <path d="M0 14 Q0 0 14 0 H196 Q210 0 210 14 V44 Q210 58 196 58 H44 L22 78 L26 58 H14 Q0 58 0 44 Z" fill={ILLO.white} stroke={ILLO.ink} strokeWidth={S} strokeLinejoin="round" />
        <text x="105" y="36" textAnchor="middle" fontSize="20" fontWeight="800" fill={ILLO.ink} fontFamily="Archivo Variable, Arial, sans-serif">
          {bubbleText}
        </text>
      </g>
    </svg>
  );
}
