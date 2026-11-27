import * as si from "simple-icons";

// Logos from Simple Icons (CC0). `color` is the brand colour used for the hover fill.
// A few brands are not in Simple Icons (Java's own logo, AWS, SQL); those use the
// closest available mark or a plain glyph.
export type SkillIcon = { path: string; color: string; ink?: boolean };

const DB =
  "M12 2C7.03 2 3 3.57 3 5.5v13C3 20.43 7.03 22 12 22s9-1.57 9-3.5v-13C21 3.57 16.97 2 12 2Zm0 2c4.42 0 7 1.36 7 1.5S16.42 7 12 7 5 5.64 5 5.5 7.58 4 12 4ZM5 8.24C6.7 8.98 9.2 9.5 12 9.5s5.3-.52 7-1.26V12c0 .14-2.58 1.5-7 1.5S5 12.14 5 12V8.24Zm0 6.5c1.7.74 4.2 1.26 7 1.26s5.3-.52 7-1.26v3.76c0 .14-2.58 1.5-7 1.5s-7-1.36-7-1.5v-3.76Z";
const CLOUD = "M19.35 10.04A7.49 7.49 0 0 0 12 4a7.5 7.5 0 0 0-6.65 4.04A6 6 0 0 0 6 20h13a5 5 0 0 0 .35-9.96Z";

const from = (icon: { path: string; hex: string }, color?: string): SkillIcon => ({ path: icon.path, color: color ?? `#${icon.hex}` });

export const SKILL_ICONS: Record<string, SkillIcon> = {
  PHP: from(si.siPhp),
  Java: from(si.siOpenjdk, "#ED8B00"),
  Python: from(si.siPython),
  JavaScript: from(si.siJavascript),
  TypeScript: from(si.siTypescript),
  HTML5: from(si.siHtml5),
  CSS: from(si.siCss),
  SQL: { path: DB, color: "#4479A1" },
  "React.js": from(si.siReact),
  Angular: from(si.siAngular, "#DD0031"),
  "Vue.js": from(si.siVuedotjs),
  "Next.js": { ...from(si.siNextdotjs), ink: true },
  "Node.js": from(si.siNodedotjs),
  Laravel: from(si.siLaravel),
  CodeIgniter: from(si.siCodeigniter),
  "Spring Boot": from(si.siSpringboot),
  MySQL: from(si.siMysql),
  PostgreSQL: from(si.siPostgresql),
  Redis: from(si.siRedis),
  Elasticsearch: from(si.siElasticsearch),
  RabbitMQ: from(si.siRabbitmq),
  PySpark: from(si.siApachespark),
  Airflow: from(si.siApacheairflow),
  AWS: { path: CLOUD, color: "#FF9900" },
  Docker: from(si.siDocker),
  Kubernetes: from(si.siKubernetes),
  "GitHub Actions": from(si.siGithubactions),
  Linux: from(si.siLinux),
  Git: from(si.siGit),
  FFmpeg: from(si.siFfmpeg),
  Pytest: from(si.siPytest),
  "Claude Code": from(si.siClaude),
};

/** White or near-black, whichever reads better on the brand colour (WCAG contrast). */
export function textOn(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return 1.05 / (L + 0.05) >= (L + 0.05) / (0.0073 + 0.05) ? "#ffffff" : "#121212";
}
