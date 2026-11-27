// The periodic table of the stack. Every element links to where it was really used
// (from the master resume). React and Next.js are backed by this portfolio itself.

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

  { sym: "La", name: "Laravel", family: "Backend", usedIn: ["Vidillion OTT API and Video CMS (Sabio)", "Aftercare, NovaTalent, Reverifi, Walen Schools"] },
  { sym: "Sb", name: "Spring Boot", family: "Backend", usedIn: ["Sabio Ad Manager: audit history, permissions, targeting"] },
  { sym: "Ci", name: "CodeIgniter", family: "Backend", usedIn: ["DAG admin port to CodeIgniter 3, Redis loader on CodeIgniter 4 (Sabio)"] },
  { sym: "Ra", name: "REST APIs", family: "Backend", usedIn: ["OTT API for mobile, CTV and Roku apps", "Payment integrations at Alita Infotech"] },
  { sym: "Jw", name: "JWT auth", family: "Backend", usedIn: ["OTT API: refresh tokens, QR-code TV login, signed requests"] },
  { sym: "Qw", name: "Queue workers", family: "Backend", usedIn: ["FFmpeg ad-break jobs on Laravel queues (Sabio)"] },
  { sym: "Hb", name: "JPA / Hibernate", family: "Backend", usedIn: ["Sabio Ad Manager data layer"] },

  { sym: "An", name: "Angular", family: "Frontend", usedIn: ["Sabio Ad Manager UI"] },
  { sym: "Vu", name: "Vue.js", family: "Frontend", usedIn: ["NovaTalent, iBrainPowers, Reverifi, Walen Schools"] },
  { sym: "Re", name: "React", family: "Frontend", usedIn: ["This portfolio"] },
  { sym: "Nx", name: "Next.js", family: "Frontend", usedIn: ["This portfolio"] },

  { sym: "Ss", name: "SSAI", family: "Video & ad tech", usedIn: ["Vidillion Video CMS: DPI manifest generation, SSAI playlist builder"] },
  { sym: "Hl", name: "HLS", family: "Video & ad tech", usedIn: ["SSAI manifests and HLS transcoding jobs (Sabio)", "vast-hls-mcp"] },
  { sym: "Sc", name: "SCTE-35", family: "Video & ad tech", usedIn: ["CUE-OUT/CUE-IN markers in SSAI manifests (Sabio)", "vast-hls-mcp decoder"] },
  { sym: "Va", name: "VAST 4", family: "Video & ad tech", usedIn: ["VAST 4 ad tags in the OTT API (Sabio)", "vast-hls-mcp validator"] },
  { sym: "Mr", name: "MRSS", family: "Video & ad tech", usedIn: ["Roku and Xumo feeds (Sabio)"] },
  { sym: "Ff", name: "FFmpeg", family: "Video & ad tech", usedIn: ["Ad-break processing jobs writing to S3 (Sabio)"] },

  { sym: "My", name: "MySQL", family: "Data & messaging", usedIn: ["OTT API, DAG loader, client platforms"] },
  { sym: "Pg", name: "PostgreSQL", family: "Data & messaging", usedIn: ["Reverifi"] },
  { sym: "Rd", name: "Redis", family: "Data & messaging", usedIn: ["OTT API catalog and watchlist", "DAG MySQL-to-Redis loader", "Aftercare caching layer"] },
  { sym: "Es", name: "Elasticsearch", family: "Data & messaging", usedIn: ["Video CMS search (Sabio)"] },
  { sym: "Rq", name: "RabbitMQ", family: "Data & messaging", usedIn: ["SSAI messaging migration from ZeroMQ (Sabio)"] },
  { sym: "Zq", name: "ZeroMQ", family: "Data & messaging", usedIn: ["phash service and the earlier SSAI messaging (Sabio)"] },
  { sym: "Sp", name: "PySpark", family: "Data & messaging", usedIn: ["Magnite membership builder on AWS EMR (Sabio)"] },
  { sym: "Af", name: "Airflow", family: "Data & messaging", usedIn: ["Weekly Magnite delivery DAG (Sabio)"] },

  { sym: "Aw", name: "AWS", family: "Cloud & DevOps", usedIn: ["S3, ECR, EC2, RDS and EMR at Sabio"] },
  { sym: "Dk", name: "Docker", family: "Cloud & DevOps", usedIn: ["Containerised legacy services (Sabio)", "Dev, staging and production parity (Dynamic Dreamz)"] },
  { sym: "K8", name: "Kubernetes", family: "Cloud & DevOps", usedIn: ["phash service on AWS: RBAC, manifests, pod sizing (Sabio)"] },
  { sym: "Gh", name: "GitHub Actions", family: "Cloud & DevOps", usedIn: ["CI for Java and Angular services (Sabio)", "vast-hls-mcp CI and Pages deploy"] },
  { sym: "Lx", name: "Linux", family: "Cloud & DevOps", usedIn: ["Servers across every role"] },

  { sym: "Mc", name: "MCP", family: "AI tooling", usedIn: ["vast-hls-mcp, an MCP server with 5 tools"] },
  { sym: "Ll", name: "LLM tools", family: "AI tooling", usedIn: ["vast-hls-mcp tool design for AI clients"] },
  { sym: "Cc", name: "Claude Code", family: "AI tooling", usedIn: ["Daily AI-assisted development"] },
];
