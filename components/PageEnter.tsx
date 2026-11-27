"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Page transition for project pages: a curtain lifts and the content rises in. */
export function PageEnter() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline()
        .fromTo(".curtain", { scaleY: 1 }, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.7, ease: "power4.inOut" })
        .from(".page-enter", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, "-=0.3");
    });
    mm.add("(prefers-reduced-motion: reduce)", () => gsap.set(".curtain", { scaleY: 0 }));
  });
  return <div className="curtain" aria-hidden="true" />;
}
