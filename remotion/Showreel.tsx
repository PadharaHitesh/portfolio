import type React from "react";
import { AbsoluteFill, Easing, Sequence, Track, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../src/components/Character";

// Same 60/30/10 tokens as the website (src/styles.css): dominant, secondary, accent, and text colours.
const C = { paper: "#F5F3FF", track: "#E3E0FF", cue: "#FF6B35", ink: "#1C1E3A", muted: "#4A4D6A", violet: "#6C4DFF", yellow: "#FFC93C", teal: "#19C3A6", pink: "#FF5D8F" };
const FONT = '"Archivo Variable", "Helvetica Neue", Arial, sans-serif';
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 1920×1080: keep key content 140px from the sides and 120px from top and bottom.
const scene: React.CSSProperties = {
  backgroundColor: C.paper,
  color: C.ink,
  fontFamily: FONT,
  padding: "120px 140px",
  justifyContent: "center",
};

/** A line that slides up out of a mask. */
const Reveal = ({ delay, children, style }: { delay: number; children: React.ReactNode; style?: React.CSSProperties }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ overflow: "hidden" }}>
      <div
        style={{
          translate: interpolate(frame, [delay, delay + 22], ["0px 110%", "0px 0%"], { ...clamp, easing: ease }),
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Fade = ({ delay, children, style }: { delay: number; children: React.ReactNode; style?: React.CSSProperties }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        opacity: interpolate(frame, [delay, delay + 18], [0, 1], clamp),
        translate: interpolate(frame, [delay, delay + 18], ["0px 24px", "0px 0px"], { ...clamp, easing: ease }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const display: React.CSSProperties = {
  fontSize: 200,
  lineHeight: 0.95,
  fontWeight: 760,
  letterSpacing: "-0.035em",
  fontVariationSettings: '"wdth" 125',
};
const support: React.CSSProperties = { fontSize: 64, lineHeight: 1.25, color: C.muted, marginTop: 44 };

/** The cartoon developer, driven frame by frame: typing, blinking, nodding, steam, and an optional wave. */
const AnimatedCharacter = ({ waveFrom, bubbleText, width = 720 }: { waveFrom?: number; bubbleText?: string; width?: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const typing = (offset: number) => -7 * Math.abs(Math.sin((frame + offset) * 0.9));
  const blinkAt = frame % (2 * fps);
  const waving = waveFrom !== undefined && frame >= waveFrom;
  const wave = waving ? interpolate(frame, [waveFrom, waveFrom + 10], [0, 1], { ...clamp, easing: Easing.back(2) }) : 0;
  return (
    <div
      style={{
        width,
        scale: interpolate(frame, [0, 18], [0.85, 1], { ...clamp, easing: Easing.back(1.6) }),
        opacity: interpolate(frame, [0, 10], [0, 1], clamp),
      }}
    >
      <Character
        bubbleText={bubbleText}
        pose={{
          handL: typing(0),
          handR: waving ? 0 : typing(3),
          blink: blinkAt < 3 ? 1 : 0,
          head: 3 * Math.sin(frame / 12),
          steam: (frame % 40) / 40,
          float: 10 * Math.sin(frame / 14),
          badges: interpolate(frame, [12, 40], [0, 1], clamp),
          wave,
          wiggle: waving ? 9 * Math.sin((frame - (waveFrom ?? 0)) * 0.7) : 0,
          bubble: waving ? interpolate(frame, [waveFrom! + 4, waveFrom! + 12], [0, 1], clamp) : 0,
        }}
      />
    </div>
  );
};

const TitleScene = () => (
  <AbsoluteFill style={{ ...scene, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
    <div>
      <Reveal delay={0} style={{ ...display, fontSize: 168 }}>Hitesh</Reveal>
      <Reveal delay={6} style={{ ...display, fontSize: 168, color: C.violet }}>Padhara</Reveal>
      <Fade delay={24} style={{ ...support, maxWidth: 820 }}>Senior backend engineer, video ad tech and OTT</Fade>
    </div>
    <AnimatedCharacter />
  </AbsoluteFill>
);

/** Career as a track: four segments, amber cues at each job change, a playhead. */
const CAREER = [
  { name: "Nestcode", from: 0, to: 0.29 },
  { name: "Dynamic Dreamz", from: 0.29, to: 0.39 },
  { name: "Alita", from: 0.39, to: 0.61 },
  { name: "Sabio", from: 0.61, to: 1 },
];

const CareerTrack = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, 70], [0, 1], { ...clamp, easing: Easing.bezier(0.45, 0, 0.55, 1) });
  return (
    <div style={{ position: "relative", height: 150, marginTop: 90 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 40, height: 22, backgroundColor: C.track }} />
      <div style={{ position: "absolute", left: 0, top: 40, height: 22, width: "100%", backgroundColor: C.ink, transformOrigin: "left center", scale: `${p} 1` }} />
      {CAREER.slice(1).map((c) => (
        <div
          key={c.name}
          style={{
            position: "absolute", left: `${c.from * 100}%`, top: 14, width: 10, height: 74, marginLeft: -5,
            backgroundColor: C.cue, transformOrigin: "bottom center",
            scale: `1 ${p >= c.from ? 1 : 0}`,
          }}
        />
      ))}
      <div style={{ position: "absolute", left: `${p * 100}%`, top: 0, width: 5, height: 102, marginLeft: -2, backgroundColor: C.ink }} />
      {CAREER.map((c, i) => (
        <div
          key={c.name}
          style={{
            position: "absolute", top: 112, fontSize: 34, fontWeight: 650, whiteSpace: "nowrap",
            left: i === CAREER.length - 1 ? undefined : `${c.from * 100}%`,
            right: i === CAREER.length - 1 ? 0 : undefined,
            opacity: p >= c.from ? 1 : 0.25,
          }}
        >
          {c.name}
        </div>
      ))}
    </div>
  );
};

const YearsScene = () => (
  <AbsoluteFill style={scene}>
    <Reveal delay={0} style={{ ...display, fontSize: 160 }}>9+ years</Reveal>
    <Fade delay={10} style={{ ...support, marginTop: 28 }}>of backend and full stack work, 2016 to now</Fade>
    <CareerTrack />
  </AbsoluteFill>
);

/** A content stream with ad breaks stitched in, each named after the tech behind it. */
const BREAKS = [
  { label: "SSAI", at: 0.06 },
  { label: "HLS", at: 0.3 },
  { label: "SCTE-35", at: 0.54 },
  { label: "VAST 4", at: 0.78 },
];

const AdBreak = ({ label, at, delay }: { label: string; at: number; delay: number }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: `${at * 100}%`, top: 0, width: "16%" }}>
      <div
        style={{
          height: 64, backgroundColor: C.cue, transformOrigin: "left center",
          scale: interpolate(frame, [delay, delay + 14], ["0 1", "1 1"], { ...clamp, easing: ease }),
        }}
      />
      <div style={{ marginTop: 26, fontSize: 52, fontWeight: 700, opacity: interpolate(frame, [delay + 6, delay + 18], [0, 1], clamp) }}>
        {label}
      </div>
    </div>
  );
};

const AdTechScene = () => (
  <AbsoluteFill style={scene}>
    <Reveal delay={0} style={{ ...display, fontSize: 150 }}>Video ad tech</Reveal>
    <Fade delay={8} style={{ ...support, marginTop: 28 }}>OTT APIs for mobile, CTV and Roku. Ads stitched into the stream.</Fade>
    <div style={{ position: "relative", height: 160, marginTop: 100 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 64, backgroundColor: C.track }} />
      <AdBreak label="SSAI" at={BREAKS[0].at} delay={20} />
      <AdBreak label="HLS" at={BREAKS[1].at} delay={30} />
      <AdBreak label="SCTE-35" at={BREAKS[2].at} delay={40} />
      <AdBreak label="VAST 4" at={BREAKS[3].at} delay={50} />
    </div>
  </AbsoluteFill>
);

const Typed = ({ text, delay }: { text: string; delay: number }) => {
  const frame = useCurrentFrame();
  const chars = Math.floor(interpolate(frame, [delay, delay + 40], [0, text.length], clamp));
  return (
    <div style={{ fontSize: 50, fontWeight: 600, marginTop: 70, padding: "28px 40px", backgroundColor: "#FFFFFF", border: `3px solid ${C.track}`, alignSelf: "flex-start", fontVariantNumeric: "tabular-nums" }}>
      <span style={{ color: C.muted }}>decode_scte35: </span>
      {text.slice(0, chars)}
      <span style={{ display: "inline-block", width: 4, height: 52, marginLeft: 6, verticalAlign: -8, backgroundColor: C.cue }} />
    </div>
  );
};

const ProjectScene = () => (
  <AbsoluteFill style={scene}>
    <Fade delay={0} style={{ fontSize: 44, color: C.muted, fontWeight: 600 }}>Open source, 2026</Fade>
    <Reveal delay={4} style={{ ...display, fontSize: 170, marginTop: 16 }}>vast-hls-mcp</Reveal>
    <Fade delay={14} style={{ ...support, marginTop: 28, color: C.ink }}>An MCP server that lets AI assistants debug video ads</Fade>
    <Typed text="splice_insert, ad start, 60.29 s" delay={28} />
  </AbsoluteFill>
);

const ContactScene = () => (
  <AbsoluteFill style={{ ...scene, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
    <div>
      <Reveal delay={0} style={{ ...display, fontSize: 104 }}>Laravel, Spring Boot,</Reveal>
      <Reveal delay={5} style={{ ...display, fontSize: 104 }}>Go, Python, AWS</Reveal>
      <Fade delay={18} style={{ ...support, color: C.ink }}>Open to senior backend roles</Fade>
      <Fade delay={26} style={{ ...support, marginTop: 16 }}>github.com/PadharaHitesh</Fade>
    </div>
    <AnimatedCharacter waveFrom={14} bubbleText="Let's talk!" width={600} />
  </AbsoluteFill>
);

export const SHOWREEL = { fps: 30, durationInFrames: 450, width: 1920, height: 1080 };

export const Showreel = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.paper }}>
      <Track name="Scenes">
        <Sequence name="Title" from={0} durationInFrames={3 * fps}>
          <TitleScene />
        </Sequence>
        <Sequence name="Years" from={3 * fps} durationInFrames={3 * fps}>
          <YearsScene />
        </Sequence>
        <Sequence name="Ad tech" from={6 * fps} durationInFrames={3.5 * fps}>
          <AdTechScene />
        </Sequence>
        <Sequence name="Project" from={9.5 * fps} durationInFrames={3 * fps}>
          <ProjectScene />
        </Sequence>
        <Sequence name="Contact" from={12.5 * fps} durationInFrames={2.5 * fps}>
          <ContactScene />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
