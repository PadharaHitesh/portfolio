"use client";

import { useState } from "react";
import { FAMILIES, elements, type Family } from "@/content/skills";

/** The periodic table of the stack: filter by family, select an element to see where it was used. */
export function Skills() {
  const [family, setFamily] = useState<Family | "All">("All");
  const [picked, setPicked] = useState(elements.find((e) => e.name === "Laravel")!);

  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <p className="eyebrow reveal">05 Skills</p>
        <h2 className="h2 reveal" id="skills-title">
          The periodic table of my stack.
        </h2>
        <p className="lead reveal">Pick a family to highlight it, then select an element to see where I used it. No skill bars, just real projects.</p>

        <div className="families reveal" role="group" aria-label="Filter by family">
          {(["All", ...FAMILIES] as const).map((f) => (
            <button key={f} type="button" className="family" aria-pressed={family === f} data-family={f} onClick={() => setFamily(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="ptable-wrap">
          <ul className="ptable reveal">
            {elements.map((el, i) => {
              const dim = family !== "All" && el.family !== family;
              return (
                <li key={el.name}>
                  <button
                    type="button"
                    className={`element${dim ? " element-dim" : ""}${picked.name === el.name ? " element-picked" : ""}`}
                    data-family={el.family}
                    aria-pressed={picked.name === el.name}
                    onClick={() => setPicked(el)}
                  >
                    <span className="el-num">{i + 1}</span>
                    <span className="el-sym">{el.sym}</span>
                    <span className="el-name">{el.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <aside className="el-detail card" aria-live="polite">
            <span className="el-detail-sym" data-family={picked.family}>
              {picked.sym}
            </span>
            <h3>{picked.name}</h3>
            <p className="el-family">{picked.family}</p>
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
