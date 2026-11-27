import { useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { jobs, person, type Job } from "../data/resume";
import { Character } from "../components/Character";
import { Decor } from "../components/Decor";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const JOB_COLORS = ["var(--illo-teal)", "var(--illo-yellow)", "var(--illo-pink)", "var(--illo-violet)"];

const now = new Date();
const nowYM = { y: now.getFullYear(), m: now.getMonth() + 1 };
const toIndex = (d: { y: number; m: number }) => d.y * 12 + (d.m - 1);
const first = toIndex(jobs[0].start);
const total = toIndex(nowYM) - first;
const frac = (d: { y: number; m: number }) => (toIndex(d) - first) / total;
const fmt = (i: number) => `${MONTHS[i % 12]} ${Math.floor(i / 12)}`;

/**
 * Hero: the cartoon developer at his desk, and the career timeline drawn as a
 * video scrubber. On load the name slides in, the character pops up and starts
 * typing, and the playhead plays from July 2016 to today.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const waving = useRef(false);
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

        // 1. Name, intro and the character pop in.
        tl.from(split.lines, { yPercent: 105, duration: 0.9, stagger: 0.12 })
          .from(".hero-intro, .hero-role, .hero-links > *", { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.07 }, "-=0.5")
          .from(".hero-art .ch-blob", { scale: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(1.6)" }, 0.2)
          .from(".hero-art svg > :not(.ch-blob):not(.ch-badges):not(.ch-bubble):not(.ch-steam)", { y: 40, autoAlpha: 0, duration: 0.6, stagger: 0.03 }, 0.4)
          .from(".hero-art .ch-badge", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.12, ease: "back.out(2.5)" }, 1.0)
          // 2. The career playhead plays to today.
          .addLabel("play", 1.1)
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
        gsap.utils.toArray<HTMLElement>(".cue").forEach((cue) => {
          tl.from(cue, { scaleY: 0, duration: 0.35, ease: "back.out(3)" }, `play+=${Number(cue.dataset.at) * 2.4 - 0.1}`);
        });
        tl.from(".label", { autoAlpha: 0, y: 6, duration: 0.4, stagger: 0.15 }, "play+=0.3");

        // 3. Idle loops: typing, blinking, a nodding head, steam, swaying plant, floating badges.
        gsap.to(".hero-art .ch-hand-l", { y: -7, duration: 0.13, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".hero-art .ch-hand-r", { y: -7, duration: 0.15, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.07 });
        gsap.to(".hero-art .ch-head", { rotation: 3, svgOrigin: "260 280", duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap
          .timeline({ repeat: -1, repeatDelay: 3.2 })
          .to(".hero-art .ch-eyes", { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.08, yoyo: true, repeat: 1 });
        gsap.fromTo(".hero-art .ch-steam", { y: 0, autoAlpha: 0 }, { y: -16, autoAlpha: 0.7, duration: 1.4, repeat: -1, ease: "sine.out", yoyo: true });
        gsap.to(".hero-art .ch-plant", { rotation: 4, svgOrigin: "80 356", duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.utils.toArray<SVGGElement>(".hero-art .ch-badge").forEach((b, i) => {
          gsap.to(b, { y: i % 2 ? 10 : -10, duration: 1.8 + i * 0.3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.6 });
        });

        // 4. Decorations drift at different speeds as you scroll.
        gsap.utils.toArray<HTMLElement>(".hero .deco").forEach((d) => {
          gsap.to(d, {
            yPercent: Number(d.dataset.speed ?? 30),
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
          });
        });

        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".track-played", { scaleX: 1 });
        gsap.set(".playhead-rail", { xPercent: 100 });
      });
    },
    { scope: root },
  );

  /** Click the character: he stops typing, waves and says hello. */
  const wave = contextSafe(() => {
    if (waving.current) return;
    waving.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tl = gsap.timeline({ onComplete: () => void (waving.current = false) });
    if (reduce) {
      tl.set(".hero-art .ch-bubble", { autoAlpha: 1 }).set(".hero-art .ch-bubble", { autoAlpha: 0 }, 2.5);
      return;
    }
    tl.to(".hero-art .ch-arm-r", { rotation: -150, svgOrigin: "346 322", duration: 0.35, ease: "back.out(2)" })
      .fromTo(
        ".hero-art .ch-bubble",
        { autoAlpha: 0, scale: 0.6, transformOrigin: "10% 100%" },
        { autoAlpha: 1, scale: 1, duration: 0.3, ease: "back.out(2.5)" },
        "<0.1",
      )
      .to(".hero-art .ch-arm-r", { rotation: -132, svgOrigin: "346 322", duration: 0.16, repeat: 5, yoyo: true, ease: "sine.inOut" })
      .to(".hero-art .ch-arm-r", { rotation: 0, svgOrigin: "346 322", duration: 0.4, ease: "power2.inOut" }, "+=0.2")
      .to(".hero-art .ch-bubble", { autoAlpha: 0, duration: 0.25 }, "<");
  });

  const seek = contextSafe((index: number) => {
    const seg = segments[index];
    setActive(seg.job);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = seg.left + seg.width;
    const to = seg.job.end ? fmt(toIndex(seg.job.end)) : "now";
    const vars = { duration: reduce ? 0 : 0.6, ease: "power2.inOut", overwrite: true };
    gsap.to(".track-played", { scaleX: target, ...vars });
    gsap.to(".playhead-rail", { xPercent: target * 100, ...vars });
    if (readout.current) readout.current.textContent = `${fmt(toIndex(seg.job.start))} – ${to}`;
  });

  return (
    <header className="hero" ref={root}>
      <Decor variant="hero" />
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>
            <span className="line">Hitesh</span>
            <span className="line">Padhara</span>
          </h1>
          <p className="hero-intro">{person.intro}</p>
          <p className="hero-role">
            {person.role} at Sabio. {person.location}
          </p>
          <nav className="hero-links" aria-label="Profiles">
            <a className="btn btn-primary" href={`mailto:${person.email}`}>
              Email me
            </a>
            <a className="btn" href={person.linkedin}>
              LinkedIn
            </a>
            <a className="btn" href={person.github}>
              GitHub
            </a>
          </nav>
        </div>

        <button type="button" className="hero-art" onClick={wave} aria-label="Say hello to the cartoon of Hitesh">
          <Character />
          <span className="hero-art-hint" aria-hidden="true">
            Click me
          </span>
        </button>
      </div>

      <div className="wrap">
        <div className="scrubber">
          <div className="scrubber-head">
            <p id="scrubber-help">Career timeline. Select a segment to see that role.</p>
            <span className="readout" ref={readout}>
              {fmt(first + total)}
            </span>
          </div>

          <div className="track" role="group" aria-describedby="scrubber-help">
            <div className="track-bar">
              {segments.map((s, i) => (
                <span key={s.job.company} className="track-seg" style={{ left: `${s.left * 100}%`, width: `${s.width * 100}%`, background: JOB_COLORS[i] }} />
              ))}
            </div>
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
              <div
                key={s.job.company}
                className={`label${i === segments.length - 1 ? " end" : ""}${i % 2 ? " low" : ""}${i > 0 && i < segments.length - 1 ? " mid" : ""}`}
                style={{ left: i === segments.length - 1 ? "100%" : `${s.left * 100}%` }}
              >
                <strong>
                  <i style={{ background: JOB_COLORS[i] }} />
                  {s.job.company}
                </strong>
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
