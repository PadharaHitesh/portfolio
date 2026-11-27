// Every fact here comes from the master resume (~/Documents/Resume/build_resume_v2.js).
// Do not add claims, numbers or technologies that are not on the resume.

export const person = {
  name: "Hitesh Padhara",
  role: "Senior Backend / Full Stack Engineer",
  headline: "Engineering systems that power connected experiences.",
  intro:
    "Senior Backend / Full Stack Engineer building scalable platforms across AdTech, OTT, distributed systems, and AI-powered developer tools.",
  availability: "Open to senior backend roles, remote with US overlap",
  location: "Hyderabad, India. Open to remote work with US overlap.",
  email: "padharahitesh007@gmail.com",
  linkedin: "https://linkedin.com/in/hitesh-padhara",
  github: "https://github.com/PadharaHitesh",
};

export const about = [
  "I have 9+ years of experience building web platforms. Since 2022 I've worked at Sabio on video ad tech and OTT streaming, where I write Laravel, Java Spring Boot, Angular, Go and Python, and run services on AWS and Kubernetes.",
  "Before that I led a team of 6 engineers delivering Laravel and Vue.js products for clients in healthcare, recruitment, education and real estate.",
];

/** Career segments, oldest first. Used by the hero scrubber and the work section. */
export type Job = {
  company: string;
  place: string;
  role: string;
  start: { y: number; m: number };
  end: { y: number; m: number } | null;
  dates: string;
  items: { title?: string; text: string }[];
};

export const jobs: Job[] = [
  {
    company: "Nestcode Infotech",
    place: "Gujarat, India",
    role: "Laravel developer",
    start: { y: 2016, m: 7 },
    end: { y: 2019, m: 7 },
    dates: "Jul 2016 – Jul 2019",
    items: [
      { text: "Built a real-time crypto tracking platform (Cryptochartindex) on several pricing APIs; SQL optimization cut database load by 40%." },
      { text: "Developed iBrainPowers, an interactive learning platform with quizzes and real-time audio." },
      { text: "Refactored legacy Laravel codebases to improve stability and API response times." },
    ],
  },
  {
    company: "Dynamic Dreamz",
    place: "Gujarat, India",
    role: "Senior full stack developer",
    start: { y: 2019, m: 8 },
    end: { y: 2020, m: 8 },
    dates: "Aug 2019 – Aug 2020",
    items: [
      { text: "Added a Redis caching layer with cache invalidation to Aftercare, a Laravel doctor–patient platform, cutting p95 API response time by 40%." },
      { text: "Built NovaTalent, a real-time interview management system with WebSocket updates, in Laravel and Vue.js." },
      { text: "Containerized development, staging and production with Docker." },
    ],
  },
  {
    company: "Alita Infotech",
    place: "Gujarat, India",
    role: "Lead full stack developer",
    start: { y: 2020, m: 8 },
    end: { y: 2022, m: 10 },
    dates: "Aug 2020 – Oct 2022",
    items: [
      { text: "Led a team of 6 engineers delivering 15+ full-stack applications for enterprise clients." },
      { text: "Designed REST APIs and integrated Stripe and Razorpay payment flows." },
      { text: "Mentored junior engineers and introduced CI and code-review gates." },
    ],
  },
  {
    company: "Sabio",
    place: "California, US (remote)",
    role: "Senior full stack engineer",
    start: { y: 2022, m: 11 },
    end: null,
    dates: "Nov 2022 – now",
    items: [
      { title: "Vidillion OTT API", text: "Sole developer of the REST API behind the mobile, CTV and Roku apps (Laravel, MySQL, Redis): JWT with refresh tokens, QR-code TV login, signed requests, Roku MRSS feeds, VAST 4 ad tags and CDN-protected video URLs." },
      { title: "Server-side ad insertion", text: "HLS manifests with SCTE-35 CUE-OUT/CUE-IN markers, a visual SSAI playlist builder, and FFmpeg ad-break jobs on Laravel queues writing to AWS S3." },
      { title: "Sabio Ad Manager", text: "Full-stack features in Angular, Spring Boot 3 and Java 17: an audit-history API and UI built on Javers, monthly impression caps with pacing checks, role-based permissions and country, state and DMA targeting." },
      { title: "Ad recognition on AWS", text: "Moved a Go perceptual-hash ad-recognition service from on-prem to Kubernetes on AWS: Go 1.23 modules, images in ECR, in-cluster RBAC and right-sized pods." },
      { title: "DAG ad server", text: "Ported the admin console from CodeIgniter 2 / PHP 5 to CodeIgniter 3 / PHP 7.4 (about 30 controllers) and rebuilt the MySQL-to-Redis loader on PHP 8." },
      { title: "Magnite data integration", text: "Weekly audience-segment delivery to Magnite with PySpark on AWS EMR and Airflow, with validation, 2 GB file splitting and pytest tests." },
      { title: "Messaging", text: "Migrated SSAI messaging between services from ZeroMQ to RabbitMQ." },
    ],
  },
];

export const featured = {
  name: "vast-hls-mcp",
  year: "2026",
  summary:
    "An open-source MCP server that lets AI assistants like Claude debug video ads. It validates VAST tags, follows wrapper chains, inspects HLS playlists, and finds and decodes SCTE-35 ad breaks with its own bit-level decoder.",
  detail:
    "SSRF-safe fetching, 68 tests in CI, and a browser demo that runs the same Python package through WebAssembly.",
  stack: "Python, MCP, Pyodide, pytest, GitHub Actions",
  demo: "https://padharahitesh.github.io/vast-hls-mcp/",
  code: "https://github.com/PadharaHitesh/vast-hls-mcp",
};

export const projects = [
  { name: "Aftercare", url: "https://aftercare.seasonsbali.org", host: "aftercare.seasonsbali.org", stack: "Laravel, MySQL, Redis", text: "Doctor–patient platform with appointment scheduling, notifications and secure patient records." },
  { name: "NovaTalent", url: "https://candidates.novatalent.com", host: "candidates.novatalent.com", stack: "Laravel, Vue.js, WebSockets", text: "Candidate tracking with live interview updates and automated recruiter workflows." },
  { name: "iBrainPowers", url: "https://ibrainpowers.com", host: "ibrainpowers.com", stack: "Laravel, Vue.js, MySQL", text: "Learning platform for children with quizzes, audio recording and game-style modules." },
  { name: "Reverifi", url: "https://reverifi.com", host: "reverifi.com", stack: "Laravel, Vue.js, PostgreSQL", text: "Real estate platform for listings, agent workflows and client communication." },
  { name: "Walen Schools", url: "https://walenschool.com", host: "walenschool.com", stack: "Laravel, Vue.js, MySQL", text: "School management: student records, timetables, staff and a parent portal." },
];

export const skills: [string, string][] = [
  ["Languages", "PHP, Java, Go, Python, JavaScript, TypeScript, SQL"],
  ["Backend", "Laravel, Spring Boot, CodeIgniter, REST APIs, JWT, queue workers, JPA/Hibernate"],
  ["Frontend", "Angular, Vue.js"],
  ["Video and ad tech", "SSAI, HLS, SCTE-35, VAST 4, MRSS for Roku and Xumo, FFmpeg, programmatic ad management, pixel and ROI tracking"],
  ["Data and messaging", "MySQL, PostgreSQL, Redis, Elasticsearch, RabbitMQ, ZeroMQ, PySpark, AWS EMR, Airflow"],
  ["Cloud and DevOps", "AWS (S3, ECR, EC2, RDS), Docker, Kubernetes, GitHub Actions, Linux"],
  ["Testing", "PHPUnit, pytest"],
  ["AI tooling", "MCP servers, LLM tool integration, Claude Code"],
];

export const education = [
  { degree: "Master of Computer Applications", school: "Pune University", dates: "2014 – 2016" },
  { degree: "Bachelor of Computer Applications", school: "VNSGU, Surat", dates: "2011 – 2014" },
];
