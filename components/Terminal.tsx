"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { person } from "@/content/resume";
import { projects } from "@/content/projects";

const CUE = "/DAvAAAAAAAA///wFAVIAACPf+/+c2nALv4AUsz1AAAAAAAKAAhDVUVJAAABNWLbowo=";
const CUE2 = "/DA0AAAAAAAA///wBQb+cr0AUAAeAhxDVUVJSAAAjn/PAAGlmbAICAAAAAAsoKGKNAIAmsnRfg==";
// Real output from vast-hls-mcp's decoder for the two SCTE-35 sample cues.
const DECODED: Record<string, string[]> = {
  [CUE]: ["splice_insert, OUT (ad start), duration 60.293567s, at PTS 21514.559089s", "crc_valid: true"],
  [CUE2]: ["time_signal, Provider Placement Opportunity Start (307.0s), at PTS 21388.766756s", "crc_valid: true"],
};

type Line = { kind: "in" | "out" | "err"; text: string };
const SUGGEST = ["help", "whoami", "experience", "projects", "decode", "contact"];

function run(raw: string): Line[] | "clear" {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  switch ((cmd ?? "").toLowerCase()) {
    case "":
      return [];
    case "help":
      return ["Commands:", "  whoami        who I am", "  experience    where I've worked", "  projects      what I've built", "  decode [cue]  decode a SCTE-35 cue (try: decode)", "  contact       how to reach me", "  clear         clear the screen"].map((t) => ({ kind: "out", text: t }));
    case "whoami":
      return [`${person.name}, ${person.role}`, "9+ years. Ad tech, OTT, distributed systems, AI tooling."].map((t) => ({ kind: "out", text: t }));
    case "experience":
      return ["2022–now  Sabio: OTT APIs, SSAI, Spring Boot, Go on Kubernetes", "2020–2022 Alita Infotech: led a team of 6", "2019–2020 Dynamic Dreamz: real-time Laravel and Vue.js", "2016–2019 Nestcode Infotech: Laravel"].map((t) => ({ kind: "out", text: t }));
    case "projects":
      return projects.map((p) => ({ kind: "out", text: `[${p.status.padEnd(7)}] ${p.name}` }));
    case "decode": {
      const cue = args[0] ?? CUE;
      const out = DECODED[cue];
      if (!out) return [{ kind: "err", text: "This demo knows two sample cues. Try: decode   (or use the live vast-hls-mcp demo for any cue)" }];
      return [{ kind: "out", text: `cue: ${cue.slice(0, 24)}…` }, ...out.map((t) => ({ kind: "out" as const, text: t }))];
    }
    case "contact":
      return [`email     ${person.email}`, `linkedin  ${person.linkedin}`, `github    ${person.github}`].map((t) => ({ kind: "out", text: t }));
    case "clear":
      return "clear";
    case "sudo":
      return [{ kind: "err", text: "Nice try. This terminal is read-only." }];
    default:
      return [{ kind: "err", text: `command not found: ${cmd}. Type help.` }];
  }
}

/** A small, honest terminal: real commands with real outputs, no fake typing effect. */
export function Terminal() {
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: "Type help, or pick a command below." }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const exec = (cmd: string) => {
    const res = run(cmd);
    setHistory((h) => [cmd, ...h]);
    setHi(-1);
    if (res === "clear") return setLines([]);
    setLines((l) => [...l, { kind: "in" as const, text: cmd }, ...res].slice(-60));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    exec(value);
    setValue("");
  };

  return (
    <section className="term-section" aria-labelledby="term-title">
      <div className="wrap term-grid">
        <div>
          <p className="eyebrow reveal">Try it</p>
          <h2 className="term-title reveal" id="term-title">
            Ask the terminal.
          </h2>
          <p className="lead reveal">
            The <code>decode</code> command prints real output from my open-source SCTE-35 decoder.
          </p>
        </div>
        <div className="term card reveal">
          <div className="term-bar" aria-hidden="true">
            <i /><i /><i />
            <span>hitesh@portfolio: ~</span>
          </div>
          <div className="term-body" ref={body} role="log" aria-live="polite">
            {lines.map((l, i) => (
              <p key={i} className={`term-line term-${l.kind}`}>
                {l.kind === "in" && <span className="term-prompt">$ </span>}
                {l.text}
              </p>
            ))}
          </div>
          <form onSubmit={submit} className="term-form">
            <label htmlFor="term-input" className="term-prompt">
              $<span className="sr-only">Command</span>
            </label>
            <input
              id="term-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" && history.length) {
                  e.preventDefault();
                  const n = Math.min(hi + 1, history.length - 1);
                  setHi(n);
                  setValue(history[n]);
                } else if (e.key === "Tab" && value) {
                  const m = SUGGEST.find((s) => s.startsWith(value.toLowerCase()));
                  if (m) {
                    e.preventDefault();
                    setValue(m);
                  }
                }
              }}
              autoComplete="off"
              spellCheck={false}
              placeholder="help"
            />
          </form>
          <div className="term-chips">
            {SUGGEST.map((s) => (
              <button key={s} type="button" onClick={() => exec(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
