import { useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { jobs, person, type Job } from "../data/resume";

gsap.registerPlugin(useGSAP, SplitText);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const now = new Date();
const nowYM = { y: now.getFullYear(), m: now.getMonth() + 1 };
const toIndex = (d: { y: number; m: number }) => d.y * 12 + (d.m - 1);
const first = toIndex(jobs[0].start);
const total = toIndex(nowYM) - first;
const frac = (d: { y: number; m: number }) => (toIndex(d) - first) / total;
const fmt = (i: number) => `${MONTHS[i % 12]} ${Math.floor(i / 12)}`;

/**
 * The hero is a video scrubber for the career: each job is a segment on the
 * track, each job change is an amber cue marker, and on load the playhead plays
 * from July 2016 to today. Hover, focus or click a segment to jump to it.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState<Job>(jobs[jobs.length - 1]);

  const segments = useMemo(
    () =>
      jobs.map((job) => {
        const left = frac(job.start);
        const right = job.end ? frac(job.end) : 1;
        return { job, left, width: right - left };
      }),
    [],
  );

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const state = { i: first };
        const split = SplitText.create(".hero h1 .line", { type: "lines", mask: "lines" });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(split.lines, { yPercent: 105, duration: 0.9, stagger: 0.12 })
          .from(".hero-intro, .hero-role, .hero-links", { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.08 }, "-=0.45")
          .addLabel("play", "-=0.2")
          .fromTo(".track-played", { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: "power1.inOut" }, "play")
          .fromTo(".playhead-rail", { xPercent: 0 }, { xPercent: 100, duration: 2.4, ease: "power1.inOut" }, "play")
          .fromTo(
            state,
            { i: first },
            {
              i: first + total,
              duration: 2.4,
              ease: "power1.inOut",
              onUpdate: () => {
                if (readout.current) readout.current.textContent = fmt(Math.round(state.i));
              },
            },
            "play",
          );

        // Each cue marker drops in as the playhead reaches it.
        gsap.utils.toArray<HTMLElement>(".cue").forEach((cue) => {
          const at = Number(cue.dataset.at);
          tl.from(cue, { scaleY: 0, duration: 0.35, ease: "back.out(3)" }, `play+=${at * 2.4 - 0.1}`);
        });
        tl.from(".label", { autoAlpha: 0, y: 6, duration: 0.4, stagger: 0.15 }, "play+=0.3");

        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".track-played", { scaleX: 1 });
        gsap.set(".playhead-rail", { xPercent: 100 });
      });
    },
    { scope: root },
  );

  const seek = contextSafe((index: number) => {
    const seg = segments[index];
    setActive(seg.job);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = seg.left + seg.width;
    const from = toIndex(seg.job.start);
    const to = seg.job.end ? toIndex(seg.job.end) : toIndex(nowYM);
    const vars = { duration: reduce ? 0 : 0.6, ease: "power2.inOut", overwrite: true };
    gsap.to(".track-played", { scaleX: target, ...vars });
    gsap.to(".playhead-rail", { xPercent: target * 100, ...vars });
    if (readout.current) readout.current.textContent = `${fmt(from)} – ${seg.job.end ? fmt(to) : "now"}`;
  });

  return (
    <header className="hero" ref={root}>
      <div className="wrap">
        <h1>
          <span className="line">Hitesh</span>
          <span className="line">Padhara</span>
        </h1>
        <p className="hero-intro">{person.intro}</p>
        <p className="hero-role">
          {person.role} at Sabio. {person.location}
        </p>
        <nav className="hero-links" aria-label="Profiles">
          <a className="btn btn-primary" href={`mailto:${person.email}`}>Email me</a>
          <a className="btn" href={person.linkedin}>LinkedIn</a>
          <a className="btn" href={person.github}>GitHub</a>
        </nav>

        <div className="scrubber">
          <div className="scrubber-head">
            <p id="scrubber-help">Career timeline. Select a segment to see that role.</p>
            <span className="readout" ref={readout}>
              {fmt(first + total)}
            </span>
          </div>

          <div className="track" role="group" aria-describedby="scrubber-help">
            <div className="track-bar" />
            <div className="track-played" />
            {segments.map((s, i) => (
              <button
                key={s.job.company}
                type="button"
                className="segment"
                style={{ left: `${s.left * 100}%`, width: `${s.width * 100}%` }}
                aria-pressed={active === s.job}
                aria-label={`${s.job.role}, ${s.job.company}, ${s.job.dates}`}
                onMouseEnter={() => seek(i)}
                onFocus={() => seek(i)}
                onClick={() => seek(i)}
              />
            ))}
            {segments.slice(1).map((s) => (
              <span key={s.job.company} className="cue" data-at={s.left} style={{ left: `${s.left * 100}%` }} />
            ))}
            {/* The rail slides right by its own width; the clip box stops it widening the page. */}
            <div className="playhead-clip">
              <div className="playhead-rail">
                <span className="playhead" />
              </div>
            </div>
          </div>

          <div className="labels" aria-hidden="true">
            {segments.map((s, i) => (
              <div key={s.job.company} className={`label${i === segments.length - 1 ? " end" : ""}${i % 2 ? " low" : ""}${i > 0 && i < segments.length - 1 ? " mid" : ""}`} style={{ left: i === segments.length - 1 ? "100%" : `${s.left * 100}%` }}>
                <strong>{s.job.company}</strong>
                <span>{s.job.start.y}</span>
              </div>
            ))}
          </div>

          <p className="scrubber-detail" aria-live="polite">
            <strong>
              {active.role}, {active.company}
            </strong>{" "}
            ({active.dates}). {active.items[0].title ? `${active.items[0].title}: ` : ""}
            {active.items[0].text}
          </p>
        </div>
      </div>
    </header>
  );
}
