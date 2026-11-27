import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Player, type PlayerRef } from "@remotion/player";
import { Hero, JOB_COLORS } from "./sections/Hero";
import { Character, ILLO } from "./components/Character";
import { Decor } from "./components/Decor";
import { Showreel, SHOWREEL } from "../remotion/Showreel";
import { about, education, featured, jobs, person, projects, skills } from "./data/resume";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SECTIONS = [
  { id: "showreel", label: "Showreel" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const CARD_COLORS = ["var(--illo-teal)", "var(--illo-pink)", "var(--illo-yellow)", "var(--illo-violet)", "var(--color-accent)"];
const swatch = (c: string) => ({ "--swatch": c }) as CSSProperties;
const shadow = (c: string) => ({ "--shadow": c }) as CSSProperties;

/** Split "AWS (S3, ECR), Docker" on commas that are not inside brackets. */
const chipsOf = (list: string) => list.split(/,(?![^(]*\))/).map((s) => s.trim());

/** Sticky bar: the page itself is a scrubber, with a cue mark at each section. */
function TopBar() {
  const [marks, setMarks] = useState<number[]>([]);
  const [current, setCurrent] = useState("");

  useGSAP(() => {
    gsap.to(".page-scrubber .fill", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setMarks(SECTIONS.map(({ id }) => Math.min(1, (document.getElementById(id)?.offsetTop ?? 0) / max)));
    };
    ScrollTrigger.addEventListener("refresh", measure);
    measure();

    SECTIONS.forEach(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 40%",
        end: "bottom 40%",
        onToggle: (self) => self.isActive && setCurrent(id),
        onLeaveBack: () => id === SECTIONS[0].id && setCurrent(""),
      }),
    );
    return () => ScrollTrigger.removeEventListener("refresh", measure);
  });

  return (
    <div className="topbar">
      <div className="wrap topbar-inner">
        <a className="topbar-name" href="#top">
          {person.name}
        </a>
        <nav aria-label="Sections">
          {SECTIONS.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`} className={current === s.id ? "active" : undefined} aria-current={current === s.id ? "location" : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="page-scrubber" aria-hidden="true">
        <div className="fill" />
        {marks.map((m, i) => (
          <span key={SECTIONS[i].id} className="mark" style={{ left: `calc(${m} * (100% - 3px))` }} />
        ))}
      </div>
    </div>
  );
}

function ShowreelBlock() {
  const player = useRef<PlayerRef>(null);
  const box = useRef<HTMLDivElement>(null);

  // Play while the reel is on screen; never autoplay for reduced-motion users.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !box.current) return;
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? player.current?.play() : player.current?.pause()), { threshold: 0.6 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="block alt" id="showreel" aria-labelledby="showreel-title">
      <Decor variant="showreel" />
      <div className="wrap block-grid">
        <h2 className="block-title" id="showreel-title" style={swatch("var(--illo-yellow)")}>
          Showreel
        </h2>
        <div className="block-body">
          <div className="reel card" ref={box} style={shadow("var(--illo-violet)")}>
            <Player
              ref={player}
              component={Showreel}
              durationInFrames={SHOWREEL.durationInFrames}
              fps={SHOWREEL.fps}
              compositionWidth={SHOWREEL.width}
              compositionHeight={SHOWREEL.height}
              style={{ width: "100%", aspectRatio: "16 / 9" }}
              controls
              initialFrame={60}
              loop
              acknowledgeRemotionLicense
            />
          </div>
          <p className="reel-caption">A 15-second summary, written in React and played with Remotion. The same code renders it to MP4.</p>
        </div>
      </div>
    </section>
  );
}

/** Small illustration for About: a video window with code and an ad-break marker. */
function AboutArt() {
  return (
    <svg viewBox="0 0 200 170" aria-hidden="true">
      <rect x="6" y="8" width="186" height="132" rx="14" fill={ILLO.white} stroke={ILLO.ink} strokeWidth="4" />
      <path d="M6 36 H192" stroke={ILLO.ink} strokeWidth="4" />
      <circle cx="24" cy="22" r="5" fill={ILLO.pink} stroke={ILLO.ink} strokeWidth="2" />
      <circle cx="40" cy="22" r="5" fill={ILLO.yellow} stroke={ILLO.ink} strokeWidth="2" />
      <circle cx="56" cy="22" r="5" fill={ILLO.teal} stroke={ILLO.ink} strokeWidth="2" />
      <circle cx="99" cy="80" r="24" fill={ILLO.violet} stroke={ILLO.ink} strokeWidth="4" />
      <path d="M92 68 L112 80 L92 92 Z" fill={ILLO.white} />
      <rect x="22" y="118" width="154" height="10" rx="5" fill={ILLO.lavender} stroke={ILLO.ink} strokeWidth="3" />
      <rect x="22" y="118" width="70" height="10" rx="5" fill={ILLO.ink} />
      <rect x="104" y="112" width="12" height="22" rx="3" fill={ILLO.orange} stroke={ILLO.ink} strokeWidth="3" />
      <rect x="120" y="148" width="66" height="18" rx="9" fill={ILLO.yellow} stroke={ILLO.ink} strokeWidth="3" />
      <text x="153" y="161" textAnchor="middle" fontSize="11" fontWeight="800" fill={ILLO.ink} fontFamily="Archivo Variable, Arial, sans-serif">
        CUE-OUT
      </text>
    </svg>
  );
}

function About() {
  return (
    <section className="block about" aria-labelledby="about-title">
      <div className="wrap block-grid">
        <h2 className="block-title" id="about-title" style={swatch("var(--illo-teal)")}>
          About
        </h2>
        <div className="block-body about-grid">
          <div>
            {about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div className="about-art">
            <AboutArt />
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="block" id="work" aria-labelledby="work-title">
      <div className="wrap block-grid">
        <h2 className="block-title" id="work-title" style={swatch("var(--illo-pink)")}>
          Work
        </h2>
        <div className="block-body jobs">
          {jobs
            .map((job, i) => ({ job, color: JOB_COLORS[i] }))
            .reverse()
            .map(({ job, color }) => (
              <article key={job.company} className="job card" style={shadow(color)}>
                <div className="job-dates">{job.dates}</div>
                <div>
                  <h3>
                    {job.role}, {job.company}
                  </h3>
                  <p className="job-meta">{job.place}</p>
                  <ul>
                    {job.items.map((item) => (
                      <li key={item.text.slice(0, 24)}>
                        {item.title && <strong>{item.title}. </strong>}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="block alt" id="projects" aria-labelledby="projects-title">
      <Decor variant="projects" />
      <div className="wrap block-grid">
        <h2 className="block-title" id="projects-title" style={swatch("var(--illo-violet)")}>
          Projects
        </h2>
        <div className="block-body">
          <article className="featured card">
            <span className="tag">Open source, {featured.year}</span>
            <h3>{featured.name}</h3>
            <p className="summary">{featured.summary}</p>
            <p className="detail">{featured.detail}</p>
            <p className="stack">{featured.stack}</p>
            <div className="links">
              <a className="btn btn-primary" href={featured.demo}>
                Try the live demo
              </a>
              <a className="btn" href={featured.code}>
                Read the code on GitHub
              </a>
            </div>
          </article>
          <h3 className="client-title">Client work</h3>
          <ul className="project-grid">
            {projects.map((p, i) => (
              <li key={p.name} className="project card" style={shadow(CARD_COLORS[i % CARD_COLORS.length])}>
                <h4>{p.name}</h4>
                <p>{p.text}</p>
                <span className="stack">{p.stack}</span>
                <a href={p.url}>{p.host}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="block" id="skills" aria-labelledby="skills-title">
      <div className="wrap block-grid">
        <h2 className="block-title" id="skills-title" style={swatch("var(--illo-yellow)")}>
          Skills
        </h2>
        <div className="block-body">
          <div className="skill-groups">
            {skills.map(([group, list], i) => (
              <div key={group} className="skill-group" style={{ "--chip": CARD_COLORS[i % CARD_COLORS.length] } as CSSProperties}>
                <h3>{group}</h3>
                <ul className="chips">
                  {chipsOf(list).map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="edu-title">Education</h3>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.degree} className="card">
                <strong>
                  {e.degree}, {e.school}
                </strong>
                <span>{e.dates}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const root = useRef<HTMLElement>(null);

  // The character waves hello while the contact section is on screen.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.2 });
        tl.to(".ch-arm-r", { rotation: -150, svgOrigin: "346 322", duration: 0.35, ease: "back.out(2)" })
          .to(".ch-bubble", { autoAlpha: 1, duration: 0.25 }, "<")
          .to(".ch-arm-r", { rotation: -132, svgOrigin: "346 322", duration: 0.16, repeat: 5, yoyo: true, ease: "sine.inOut" })
          .to(".ch-arm-r", { rotation: 0, svgOrigin: "346 322", duration: 0.4, ease: "power2.inOut" }, "+=0.6")
          .to(".ch-bubble", { autoAlpha: 0, duration: 0.25 }, "<");
        gsap.to(".ch-hand-l", { y: -7, duration: 0.14, repeat: -1, yoyo: true, ease: "sine.inOut" });
        ScrollTrigger.create({ trigger: root.current, start: "top 70%", end: "bottom top", onToggle: (self) => (self.isActive ? tl.play() : tl.pause()) });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".ch-arm-r", { rotation: -150, svgOrigin: "346 322" });
        gsap.set(".ch-bubble", { autoAlpha: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section className="block alt" id="contact" aria-labelledby="contact-title" ref={root}>
      <Decor variant="contact" />
      <div className="wrap block-grid">
        <h2 className="block-title" id="contact-title" style={swatch("var(--color-accent)")}>
          Contact
        </h2>
        <div className="block-body contact-grid">
          <div>
            <p className="contact-lead">Hiring for a backend or video ad tech role? I'd like to hear about it.</p>
            <a className="contact-mail" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <div className="contact-links">
              <a className="btn btn-primary" href={`mailto:${person.email}`}>
                Email me
              </a>
              <a className="btn" href={person.linkedin}>
                LinkedIn
              </a>
              <a className="btn" href={person.github}>
                GitHub
              </a>
            </div>
            <p className="contact-note">{person.location}</p>
          </div>
          <div className="contact-art">
            <Character showBadges={false} bubbleText="Let's talk!" title="Cartoon of Hitesh waving hello" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <span id="top" />
      <TopBar />
      <main>
        <Hero />
        <ShowreelBlock />
        <About />
        <Work />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="wrap">Built with React, GSAP and Remotion by {person.name}. Illustrations drawn in SVG.</div>
      </footer>
    </>
  );
}
