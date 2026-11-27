"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { jobs } from "@/content/resume";

gsap.registerPlugin(useGSAP);

// Stack tags per Sabio workstream (from the resume bullets).
const STACK: Record<string, string[]> = {
  "Vidillion OTT API": ["Laravel", "MySQL", "Redis", "JWT", "VAST 4", "MRSS"],
  "Server-side ad insertion": ["HLS", "SCTE-35", "FFmpeg", "Laravel queues", "AWS S3"],
  "Sabio Ad Manager": ["Spring Boot 3", "Java 17", "Angular", "Javers", "JPA"],
  "Ad recognition on AWS": ["Go 1.23", "Kubernetes", "AWS ECR", "RBAC", "ZeroMQ"],
  "DAG ad server": ["CodeIgniter 3/4", "PHP 7.4/8", "Redis", "MySQL", "Docker"],
  "Magnite data integration": ["Python", "PySpark", "AWS EMR", "Airflow", "pytest"],
  Messaging: ["RabbitMQ", "ZeroMQ"],
};

export function Experience() {
  const sabio = jobs[jobs.length - 1];
  const earlier = jobs.slice(0, -1).reverse();
  const [tab, setTab] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { contextSafe } = useGSAP({ scope: panel });

  const select = contextSafe((i: number) => {
    setTab(i);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(".ws-panel-inner", { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: "power2.out" });
    }
  });

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKey = (e: KeyboardEvent) => {
    const n = sabio.items.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (tab + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (tab - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  const item = sabio.items[tab];

  return (
    <section className="section section-alt" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <p className="eyebrow reveal">02 Experience</p>
        <h2 className="h2 reveal" id="exp-title">
          Production systems for video and ads.
        </h2>

        <article className="job-current card reveal">
          <header className="job-head">
            <div>
              <h3>
                {sabio.role}, {sabio.company}
              </h3>
              <p>
                Ad tech and OTT engineering, {sabio.place}
              </p>
            </div>
            <span className="job-dates">{sabio.dates}</span>
          </header>

          <div className="ws">
            <div className="ws-tabs" role="tablist" aria-label="Sabio workstreams" aria-orientation="vertical" onKeyDown={onKey}>
              {sabio.items.map((it, i) => (
                <button
                  key={it.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`ws-tab-${i}`}
                  aria-selected={tab === i}
                  aria-controls="ws-panel"
                  tabIndex={tab === i ? 0 : -1}
                  className="ws-tab"
                  onClick={() => select(i)}
                >
                  <span className="ws-num">{String(i + 1).padStart(2, "0")}</span>
                  {it.title}
                </button>
              ))}
            </div>
            <div className="ws-panel" id="ws-panel" role="tabpanel" aria-labelledby={`ws-tab-${tab}`} ref={panel}>
              <div className="ws-panel-inner">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
                <ul className="chips" aria-label="Stack">
                  {(STACK[item.title ?? ""] ?? []).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>

        <div className="earlier">
          {earlier.map((job) => (
            <details key={job.company} className="earlier-job reveal">
              <summary>
                <span className="earlier-dates">{job.dates}</span>
                <span className="earlier-role">
                  {job.role}, <strong>{job.company}</strong>
                </span>
                <span className="earlier-plus" aria-hidden="true" />
              </summary>
              <ul>
                {job.items.map((it) => (
                  <li key={it.text.slice(0, 20)}>{it.text}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
