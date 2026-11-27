// The periodic table of programming languages. Every element links to where it was
// really used (from the master resume).

export type Family = "Languages" | "Backend" | "Frontend" | "Video & ad tech" | "Data & messaging" | "Cloud & DevOps" | "AI tooling";

export type Element = { sym: string; name: string; family: Family; usedIn: string[] };

export const FAMILIES: Family[] = ["Languages", "Backend", "Frontend", "Video & ad tech", "Data & messaging", "Cloud & DevOps", "AI tooling"];

export const elements: Element[] = [
  { sym: "Ph", name: "PHP", family: "Languages", usedIn: ["Vidillion OTT API (Sabio)", "DAG ad server admin and Redis loader (Sabio)", "Client platforms 2016–2022"] },
  { sym: "Jv", name: "Java", family: "Languages", usedIn: ["Sabio Ad Manager: Spring Boot 3, Java 17"] },
  { sym: "Go", name: "Go", family: "Languages", usedIn: ["phash ad-recognition service migration to AWS (Sabio)"] },
  { sym: "Py", name: "Python", family: "Languages", usedIn: ["Magnite audience pipeline (Sabio)", "vast-hls-mcp"] },
  { sym: "Js", name: "JavaScript", family: "Languages", usedIn: ["Vue.js client platforms", "Sabio Ad Manager frontend"] },
  { sym: "Ts", name: "TypeScript", family: "Languages", usedIn: ["Sabio Ad Manager (Angular)", "This portfolio"] },
  { sym: "Sq", name: "SQL", family: "Languages", usedIn: ["MySQL and PostgreSQL across every role"] },
];
