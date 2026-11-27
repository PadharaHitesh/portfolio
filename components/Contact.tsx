"use client";

import { useState } from "react";
import { person } from "@/content/resume";
import { Ticker } from "./Ticker";

/** Contact: a "ping" that resolves to my status, plus email copy and links. */
export function Contact({ hasResume }: { hasResume: boolean }) {
  const [ping, setPing] = useState<"idle" | "sending" | "done">("idle");
  const [copied, setCopied] = useState(false);

  const sendPing = () => {
    if (ping === "sending") return;
    setPing("sending");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => setPing("done"), reduce ? 0 : 900);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow reveal">07 Contact</p>
          <h2 className="h2 contact-h reveal" id="contact-title">
            Let&apos;s build something that ships.
          </h2>
          <p className="lead reveal">Hiring for backend, ad tech, OTT or AI tooling? Email is the fastest way to reach me.</p>
          <div className="contact-actions reveal">
            <a className="btn btn-accent" href={`mailto:${person.email}`}>
              Email me <span className="arrow" aria-hidden="true">→</span>
            </a>
            <button type="button" className="btn" onClick={copy}>
              {copied ? "Copied" : "Copy email"}
            </button>
            {hasResume && (
              <a className="btn" href="/HiteshPadhara_Resume.pdf" download>
                Download resume <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
          <p className="contact-links reveal">
            <a href={person.linkedin}>LinkedIn</a>
            <a href={person.github}>GitHub</a>
            <span>{person.location}</span>
          </p>
        </div>

        <div className="ping card reveal">
          <div className="term-bar" aria-hidden="true">
            <i /><i /><i />
            <span>ping</span>
          </div>
          <div className="ping-body" aria-live="polite">
            <p>
              <span className="term-prompt">$ </span>ping hitesh
            </p>
            {ping !== "idle" && <p className="ping-wait">PING hitesh ({person.email})</p>}
            {ping === "done" && (
              <>
                <p className="ping-ok">reply from hitesh: status=available</p>
                <p className="ping-ok">open to: senior backend, ad tech, OTT, AI tooling</p>
                <p className="ping-ok">timezone: IST, overlaps US mornings</p>
              </>
            )}
          </div>
          <button type="button" className="btn btn-primary ping-btn" onClick={sendPing} disabled={ping === "sending"}>
            {ping === "done" ? "Ping again" : ping === "sending" ? "Pinging…" : "Send a ping"}
          </button>
        </div>
      </div>
      <Ticker items={["Say hello", "Let's talk", "Backend", "Ad tech", "OTT", "MCP"]} reverse />
    </section>
  );
}
