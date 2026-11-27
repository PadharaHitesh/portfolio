import type { CSSProperties } from "react";
import { skillGroups } from "@/content/skills";
import { SKILL_ICONS, textOn } from "./skillIcons";

/** Brand colour for the hover fill, and readable text on top of it. */
const brand = (name: string) => {
  const icon = SKILL_ICONS[name];
  const color = icon?.color ?? "#5b5750";
  return { "--brand": color, "--on-brand": textOn(color) } as CSSProperties;
};

/** Skills as centred tiles: logo and name, filling with the brand colour on hover. */
export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <p className="eyebrow reveal">05 Skills</p>
        <h2 className="h2 reveal" id="skills-title">
          The stack I build with.
        </h2>
        <p className="lead reveal">Languages, frameworks and tools from my day-to-day work. No skill bars, just the stack.</p>

        <div className="skill-groups">
          {skillGroups.map((g) => (
            <div key={g.title} className="skill-group reveal">
              <h3>{g.title}</h3>
              <ul className="skill-grid">
                {g.items.map((name) => {
                  const icon = SKILL_ICONS[name];
                  return (
                    <li key={name} className={`skill${icon?.ink ? " skill-ink" : ""}`} style={brand(name)} tabIndex={0}>
                      {icon && (
                        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
                          <path d={icon.path} fill="currentColor" />
                        </svg>
                      )}
                      <span>{name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
