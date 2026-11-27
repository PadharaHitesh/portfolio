import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Player, type PlayerRef } from "@remotion/player";
import { Hero } from "./sections/Hero";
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

/** Sticky bar: the page itself is a scrubber, with an amber cue at each section. */
function TopBar() {
  const bar = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState<number[]>([]);
  const [current, setCurrent] = useState("");

  useGSAP(() => {
    gsap.to(".page-scrubber .fill", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });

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
    <div className="topbar" ref={bar}>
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
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? player.current?.play() : player.current?.pause()),
      { threshold: 0.6 },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="block alt" id="showreel" aria-labelledby="showreel-title">
      <div className="wrap block-grid">
        <h2 className="block-title" id="showreel-title">
          Showreel
        </h2>
        <div className="block-body">
          <div className="reel" ref={box}>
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

function About() {
  return (
    <section className="block about" aria-labelledby="about-title">
      <div className="wrap block-grid">
        <h2 className="block-title" id="about-title">
          About
        </h2>
        <div className="block-body">
          {about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="block" id="work" aria-labelledby="work-title">
      <div className="wrap block-grid">
        <h2 className="block-title" id="work-title">
          Work
        </h2>
        <div className="block-body">
          {[...jobs].reverse().map((job) => (
            <article key={job.company} className={`job${job.end ? "" : " current"}`}>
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
      <div className="wrap block-grid">
        <h2 className="block-title" id="projects-title">
          Projects
        </h2>
        <div className="block-body">
          <article className="featured">
            <h3>{featured.name}</h3>
            <p className="summary">{featured.summary}</p>
            <p className="detail">{featured.detail}</p>
            <p className="stack">
              {featured.stack}. Open source, {featured.year}.
            </p>
            <div className="links">
              <a className="btn btn-primary" href={featured.demo}>Try the live demo</a>
              <a className="btn" href={featured.code}>Read the code on GitHub</a>
            </div>
          </article>
          <h3 className="sr-heading" style={{ fontSize: 18, margin: "0 0 12px" }}>
            Client work
          </h3>
          <ul className="project-list">
            {projects.map((p) => (
              <li key={p.name} className="project">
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
        <h2 className="block-title" id="skills-title">
          Skills
        </h2>
        <div className="block-body">
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h3 style={{ fontSize: 18, margin: "40px 0 4px" }}>Education</h3>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.degree}>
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
  return (
    <section className="block alt" id="contact" aria-labelledby="contact-title">
      <div className="wrap block-grid">
        <h2 className="block-title" id="contact-title">
          Contact
        </h2>
        <div className="block-body">
          <a className="contact-mail" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <div className="contact-links">
            <a className="btn" href={person.linkedin}>LinkedIn</a>
            <a className="btn" href={person.github}>GitHub</a>
          </div>
          <p className="contact-note">{person.location}</p>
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
        <div className="wrap">Built with React, GSAP and Remotion by {person.name}.</div>
      </footer>
    </>
  );
}
