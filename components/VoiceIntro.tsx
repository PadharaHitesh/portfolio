"use client";

import { useEffect, useRef, useState } from "react";
import { introCues } from "@/content/intro";

/**
 * Play button for the narrated intro. While playing it draws a live waveform from
 * the Web Audio analyser and shows synced captions. It never autoplays, and it is
 * labelled as AI-narrated because the voice is text-to-speech, not Hitesh's own.
 */
export function VoiceIntro() {
  const audio = useRef<HTMLAudioElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const graph = useRef<{ ctx: AudioContext; analyser: AnalyserNode } | null>(null);
  const raf = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [caption, setCaption] = useState("");
  const [progress, setProgress] = useState(0);

  const draw = () => {
    const c = canvas.current;
    const g = graph.current;
    if (!c || !g) return;
    const ctx2d = c.getContext("2d")!;
    const data = new Uint8Array(g.analyser.frequencyBinCount);
    g.analyser.getByteFrequencyData(data);
    const { width, height } = c;
    ctx2d.clearRect(0, 0, width, height);
    const bars = 28;
    const color = getComputedStyle(c).color;
    for (let i = 0; i < bars; i++) {
      const v = data[Math.floor((i / bars) * data.length * 0.6)] / 255;
      const bh = Math.max(3, v * height);
      ctx2d.fillStyle = color;
      ctx2d.beginPath();
      ctx2d.roundRect(i * (width / bars) + 1, (height - bh) / 2, width / bars - 3, bh, 2);
      ctx2d.fill();
    }
    raf.current = requestAnimationFrame(draw);
  };

  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    if (!graph.current) {
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      ctx.createMediaElementSource(a).connect(analyser);
      analyser.connect(ctx.destination);
      graph.current = { ctx, analyser };
    }
    if (graph.current.ctx.state === "suspended") await graph.current.ctx.resume();
    if (a.paused) await a.play();
    else a.pause();
  };

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const onPlay = () => {
      setPlaying(true);
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(draw);
    };
    const onStop = () => {
      setPlaying(false);
      cancelAnimationFrame(raf.current);
    };
    const onTime = () => {
      const t = a.currentTime;
      setCaption(introCues.find((c) => t >= c.start && t <= c.end + 0.2)?.text ?? "");
      setProgress(a.duration ? t / a.duration : 0);
    };
    const onEnd = () => {
      onStop();
      setCaption("");
      setProgress(0);
    };
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onStop);
    a.addEventListener("ended", onEnd);
    a.addEventListener("timeupdate", onTime);
    return () => {
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onStop);
      a.removeEventListener("ended", onEnd);
      a.removeEventListener("timeupdate", onTime);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- draw reads refs only
  }, []);

  return (
    <div className={`voice${playing ? " voice-playing" : ""}`}>
      <button type="button" className="voice-btn" onClick={toggle} aria-pressed={playing} aria-label={playing ? "Pause the intro" : "Play a 30-second intro"}>
        <svg className="voice-ring" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="30" pathLength={1} style={{ strokeDashoffset: 1 - progress }} />
        </svg>
        {playing ? (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        )}
      </button>
      <div className="voice-meta">
        <canvas ref={canvas} className="voice-wave" width={168} height={32} aria-hidden="true" />
        <span className="voice-label">{playing ? "Playing intro" : "Hear the 30-second intro"}</span>
        <span className="voice-note">AI-narrated</span>
      </div>
      <p className="voice-caption" aria-live="polite">
        {caption}
      </p>
      <audio ref={audio} src="/audio/hitesh-intro.m4a" preload="none">
        <track kind="captions" src="/audio/hitesh-intro.vtt" srcLang="en" label="English" default />
      </audio>
    </div>
  );
}
