"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { about, person } from "@/content/resume";
import { idCard, story } from "@/content/story";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Engineer ID badge on a lanyard. It swings in, sways gently, and flips to quick facts. */
function IdCard() {
  const root = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".lanyard", {
          rotation: 14,
          transformOrigin: "50% 0%",
          duration: 2.4,
          ease: "elastic.out(1, 0.25)",
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });
        gsap.to(".lanyard", { rotation: 1.5, transformOrigin: "50% 0%", duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 2.4 });
      });
    },
    { scope: root },
  );

  return (
    <div className="idcard-wrap" ref={root}>
      <div className="lanyard">
        <div className="lanyard-strap" aria-hidden="true">
          <span>HITESH · ENGINEER · </span>
        </div>
        <div className="lanyard-clip" aria-hidden="true" />
        <button
          type="button"
          className={`idcard${flipped ? " idcard-flipped" : ""}`}
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          aria-label={flipped ? "Show the front of the engineer ID card" : "Flip the engineer ID card to see quick facts"}
        >
          <span className="idcard-face idcard-front">
            <span className="idcard-top">
              <span className="idcard-logo">HP</span>
              <span>
                <strong>Engineer ID</strong>
                <small>{idCard.team}</small>
              </span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="idcard-photo" src="/images/hitesh-avatar.webp" alt="" width={362} height={1140} loading="lazy" />
            <strong className="idcard-name">{person.name}</strong>
            <span className="idcard-role">{idCard.role}</span>
            <span className="idcard-fields">
              <span>
                <small>ID No.</small>
                {idCard.idNo}
              </span>
              <span>
                <small>Since</small>
                {idCard.since}
              </span>
              <span>
                <small>Exp.</small>
                9+ yrs
              </span>
            </span>
            <span className="idcard-barcode" aria-hidden="true" />
          </span>
          <span className="idcard-face idcard-back">
            <strong className="idcard-back-title">Quick facts</strong>
            <span className="idcard-facts">
              {idCard.facts.map(([k, v]) => (
                <span key={k}>
                  <small>{k}</small>
                  {v}
                </span>
              ))}
            </span>
            <span className="idcard-traits">
              {idCard.traits.map((t) => (
                <span key={t}>✓ {t}</span>
              ))}
            </span>
          </span>
        </button>
        <p className="idcard-hint">Click the card to flip it</p>
      </div>
    </div>
  );
}

/** The engineering story: huge years and a line that fills as you scroll. */
function Story() {
  const root = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".story-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".story-item").forEach((item) => {
          ScrollTrigger.create({ trigger: item, start: "top 65%", end: "bottom 35%", toggleClass: "story-active" });
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".story-fill", { scaleY: 1 });
        gsap.utils.toArray<HTMLElement>(".story-item").forEach((el) => el.classList.add("story-active"));
      });
    },
    { scope: root },
  );

  return (
    <ol className="story" ref={root}>
      <span className="story-line" aria-hidden="true">
        <span className="story-fill" />
      </span>
      {story.map((s, i) => (
        <li key={s.year} className={`story-item${i % 2 ? " story-right" : ""}`}>
          <span className="story-year" aria-hidden="true">
            {s.year}
          </span>
          <span className="story-dot" aria-hidden="true" />
          <div className="story-body">
            <h3>
              <span className="sr-only">{s.year}: </span>
              {s.title}
            </h3>
            <p className="story-place">{s.place}</p>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div>
          <p className="eyebrow reveal">01 About</p>
          <h2 className="h2 reveal" id="about-title">
            Shipping backend systems since 2016.
          </h2>
          {about.map((p) => (
            <p className="lead reveal" key={p.slice(0, 16)}>
              {p}
            </p>
          ))}
        </div>
        <IdCard />
      </div>
      <div className="wrap">
        <h3 className="story-title reveal">One path, 2016 to now</h3>
        <Story />
      </div>
    </section>
  );
}
