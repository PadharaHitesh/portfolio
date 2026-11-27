"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { introCues } from "@/content/intro";

const EVT_TOGGLE = "talk:toggle";
const EVT_STATE = "talk:state";
type TalkState = { playing: boolean; progress: number; open: boolean };

/**
 * The hero figure that speaks. Idle: the standing cut-out. On click it crossfades into
 * an AI-generated talking video in a rounded frame (voice and motion come from the same
 * file, so they never drift), with captions. When it ends it fades back to the figure.
 */
export function TalkingAvatar({ poster }: { poster: boolean }) {
  const figure = useRef<HTMLButtonElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [caption, setCaption] = useState("");
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  async function show() {
    const v = video.current;
    if (!v) return;
    setOpen(true);
    const d = reduce() ? 0 : 0.45;
    gsap.to(figure.current, { autoAlpha: 0, scale: 0.96, duration: d, ease: "power2.out", overwrite: true });
    gsap.fromTo(frame.current, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: d, ease: "power3.out", overwrite: true });
    try {
      await v.play();
    } catch {
      /* the browser blocked playback; controls stay visible so the visitor can retry */
    }
  }

  function hide() {
    const v = video.current;
    v?.pause();
    const d = reduce() ? 0 : 0.4;
    gsap.to(frame.current, { autoAlpha: 0, scale: 0.96, duration: d, ease: "power2.in", overwrite: true });
    gsap.to(figure.current, { autoAlpha: 1, scale: 1, duration: d, ease: "power2.out", delay: d * 0.5, overwrite: true });
    setOpen(false);
    setCaption("");
    if (v) v.currentTime = 0;
  }

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!open) return void show();
    if (v.paused) void v.play();
    else v.pause();
  };

  // Latest handlers for listeners registered once.
  const hideRef = useRef(hide);
  const toggleRef = useRef(toggle);
  useEffect(() => {
    hideRef.current = hide;
    toggleRef.current = toggle;
  });

  // Let the play button in the hero corner drive the avatar, and keep it in sync.
  useEffect(() => {
    const onToggle = () => toggleRef.current();
    document.addEventListener(EVT_TOGGLE, onToggle);
    return () => document.removeEventListener(EVT_TOGGLE, onToggle);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const emit = () =>
      document.dispatchEvent(new CustomEvent<TalkState>(EVT_STATE, { detail: { playing: !v.paused && !v.ended, progress: v.duration ? v.currentTime / v.duration : 0, open } }));
    const onTime = () => {
      const t = v.currentTime;
      setCaption(introCues.find((c) => t >= c.start && t <= c.end + 0.2)?.text ?? "");
      emit();
    };
    const onPlay = () => (setPlaying(true), emit());
    const onPause = () => (setPlaying(false), emit());
    const onEnd = () => hideRef.current();
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("ended", onEnd);
    emit();
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", onEnd);
    };
  }, [open]);

  return (
    <div className="talk">
      <button ref={figure} type="button" className="talk-figure" onClick={() => void show()} aria-label="Play the talking intro" tabIndex={open ? -1 : 0}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-optimised WebP */}
        <img className="hero-figure-img" src="/images/hitesh-avatar.webp" alt="3D avatar of Hitesh: bearded, glasses, red checked shirt" width={354} height={1130} fetchPriority="high" />
        <span className="talk-chip">Click to hear me</span>
      </button>

      <div ref={frame} className="talk-frame" aria-hidden={!open}>
        <video ref={video} src="/video/hitesh-intro.mp4" poster={poster ? "/video/hitesh-intro.jpg" : undefined} playsInline preload="none" aria-label="AI-generated talking intro by Hitesh">
          <track kind="captions" src="/audio/hitesh-intro.vtt" srcLang="en" label="English" />
        </video>
        <p className="talk-caption" aria-live="polite">
          {caption}
        </p>
        <div className="talk-controls">
          <button type="button" onClick={toggle} tabIndex={open ? 0 : -1}>
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={hide} tabIndex={open ? 0 : -1}>
            Close
          </button>
          <span className="talk-note">AI-generated video</span>
        </div>
      </div>
    </div>
  );
}

/** The round play button in the hero corner. It controls the TalkingAvatar. */
export function TalkButton() {
  const [state, setState] = useState<TalkState>({ playing: false, progress: 0, open: false });
  useEffect(() => {
    const on = (e: Event) => setState((e as CustomEvent<TalkState>).detail);
    document.addEventListener(EVT_STATE, on);
    return () => document.removeEventListener(EVT_STATE, on);
  }, []);
  return (
    <div className={`voice${state.playing ? " voice-playing" : ""}`}>
      <button type="button" className="voice-btn" onClick={() => document.dispatchEvent(new Event(EVT_TOGGLE))} aria-pressed={state.playing} aria-label={state.playing ? "Pause the intro" : "Play the 30-second talking intro"}>
        <svg className="voice-ring" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="30" pathLength={1} style={{ strokeDashoffset: 1 - state.progress }} />
        </svg>
        {state.playing ? (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        )}
      </button>
      <div className="voice-meta">
        <span className="voice-label">{state.playing ? "Hitesh is talking" : "Hear me introduce myself"}</span>
        <span className="voice-note">30 seconds, AI-generated video</span>
      </div>
    </div>
  );
}
