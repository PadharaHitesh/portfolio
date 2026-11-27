"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { person } from "@/content/resume";
import { VoiceIntro } from "./VoiceIntro";
import { TalkButton, TalkingAvatar } from "./TalkingAvatar";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export function Hero({ hasResume, talk }: { hasResume: boolean; talk: { video: boolean; poster: boolean } }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".ghost-letter", { yPercent: 40, autoAlpha: 0, duration: 1.1, stagger: 0.06 })
          .from(".hero-figure", { y: 60, autoAlpha: 0, duration: 1.1 }, 0.15)
          .from(split.lines, { yPercent: 110, duration: 0.9, stagger: 0.1 }, 0.35)
          .from(".hero-fade", { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.7);

        // Depth on scroll: the ghost name drifts slower than the figure.
        gsap.to(".hero-ghost", { yPercent: 25, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-figure", { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root} aria-labelledby="hero-title">
      <div className="grid-bg hero-grid-bg" aria-hidden="true" />
      <div className="hero-ghost" aria-hidden="true">
        {"HITESH".split("").map((c, i) => (
          <span key={i} className="ghost-letter">
            {c}
          </span>
        ))}
      </div>

      {talk.video ? (
        <div className="hero-figure">
          <TalkingAvatar poster={talk.poster} />
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static export, pre-optimised WebP
        <img className="hero-figure" src="/images/hitesh-avatar.webp" alt="3D avatar of Hitesh: bearded, glasses, red checked shirt" width={354} height={1130} fetchPriority="high" />
      )}

      <div className="wrap hero-layout">
        <div className="hero-voice hero-fade">
          {talk.video ? <TalkButton /> : <VoiceIntro />}
        </div>

        <div className="hero-copy">
          <p className="hero-status hero-fade">
            <span className="pulse" aria-hidden="true" />
            {person.availability}
          </p>
          <p className="hero-name hero-fade">{person.name}</p>
          <h1 id="hero-title" className="hero-title">
            {person.headline}
          </h1>
          <p className="hero-sub hero-fade">{person.intro}</p>
        </div>

        <div className="hero-ctas">
          <a className="btn btn-primary hero-fade" href="#projects">
            View projects <span className="arrow" aria-hidden="true">→</span>
          </a>
          <div className="hero-ctas-row">
            {hasResume && (
              <a className="btn hero-fade" href="/HiteshPadhara_Resume.pdf" download>
                Download resume <span aria-hidden="true">↓</span>
              </a>
            )}
            <a className="btn hero-fade" href={person.github} aria-label="GitHub profile">
              GitHub
            </a>
            <a className="btn hero-fade" href={person.linkedin} aria-label="LinkedIn profile">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
