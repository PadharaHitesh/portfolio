"use client";

import { useState, type CSSProperties } from "react";
import { elements } from "@/content/skills";
import { LANG_ICONS, textOn } from "./langIcons";

function Logo({ name, size = 30 }: { name: string; size?: number }) {
  const icon = LANG_ICONS[name];
  if (!icon) return null;
  return (
    <svg className="el-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

/** Each tile carries its language's brand colour; hover or select fills the tile with it. */
const brand = (name: string) => {
  const color = LANG_ICONS[name]?.color ?? "#5b5750";
  return { "--brand": color, "--on-brand": textOn(color) } as CSSProperties;
};

/** The periodic table of languages: select an element to see where it was used. */
export function Skills() {
  const [picked, setPicked] = useState(elements[0]);

  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <p className="eyebrow reveal">05 Skills</p>
        <h2 className="h2 reveal" id="skills-title">
          The periodic table of my languages.
        </h2>
        <p className="lead reveal">Select a language to see where I used it. No skill bars, just real projects.</p>

        <div className="ptable-wrap">
          <ul className="ptable reveal">
            {elements.map((el, i) => (
              <li key={el.name}>
                <button
                  type="button"
                  className={`element${picked.name === el.name ? " element-picked" : ""}`}
                  style={brand(el.name)}
                  aria-pressed={picked.name === el.name}
                  onClick={() => setPicked(el)}
                >
                  <span className="el-top">
                    <span className="el-num">{i + 1}</span>
                    <span className="el-sym">{el.sym}</span>
                  </span>
                  <Logo name={el.name} />
                  <span className="el-name">{el.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <aside className="el-detail card" aria-live="polite" style={brand(picked.name)}>
            <span className="el-detail-sym">
              <Logo name={picked.name} size={36} />
            </span>
            <h3>{picked.name}</h3>
            <p className="el-family">Language</p>
            <p className="el-used">Where I used it</p>
            <ul>
              {picked.usedIn.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
