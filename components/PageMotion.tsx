"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Page-wide motion: staggered reveals for `.reveal` elements, marquee tickers and
 * cursor spotlight on `.spot` cards. Everything is skipped for reduced motion.
 */
export function PageMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(".reveal", { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>(".ticker-track").forEach((track) => {
        const dir = track.dataset.reverse ? 1 : -1;
        const tween = gsap.fromTo(track, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: 40, ease: "none", repeat: -1 });
        ScrollTrigger.create({ trigger: track, onToggle: (self) => (self.isActive ? tween.play() : tween.pause()) });
      });
    });

    // Cursor spotlight on cards (pointer devices only).
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  });
  return null;
}
