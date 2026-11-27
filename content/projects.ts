// Featured projects. Status is shown on every card so visitors can tell what is
// live, what is professional work, and what is only a concept.

export type Status = "Live" | "Professional" | "Prototype" | "Concept";

export type Project = {
  slug: string;
  name: string;
  status: Status;
  year: string;
  tagline: string;
  problem: string;
  approach: string[];
  features: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  note?: string;
  /** Which illustrative mock to draw on the card */
  mock: "terminal" | "agent" | "timeline" | "json";
};

export const projects: Project[] = [
  {
    slug: "vast-hls-mcp",
    name: "vast-hls-mcp",
    status: "Live",
    year: "2026",
    tagline: "An open-source MCP server that lets AI assistants debug video ad delivery.",
    problem:
      "Debugging server-side ad insertion means juggling ad tags, XML, playlists and binary SCTE-35 cues across several tools. An ad doesn't play or a break runs short, and finding the cause takes an hour of copy-pasting into validators.",
    approach: [
      "Five read-only tools an AI client can call: validate_vast, unwrap_vast, inspect_hls, find_ad_breaks and decode_scte35.",
      "The server never calls an LLM. The logic is deterministic and tested; the assistant picks tools and explains results.",
      "SCTE-35 is decoded from scratch with a small bit reader and a CRC-32/MPEG-2 check.",
      "Safe by default: SSRF protection, redirect re-checks, size and time limits, and defusedxml for XML.",
    ],
    features: ["VAST 2.0–4.3 validation", "Wrapper chain unwrapping", "HLS playlist inspection", "SCTE-35 cue decoding", "Works with Claude, Cursor and other MCP clients"],
    stack: ["Python", "MCP", "Pyodide", "pytest", "GitHub Actions"],
    links: [
      { label: "Live demo", href: "https://padharahitesh.github.io/vast-hls-mcp/" },
      { label: "Source on GitHub", href: "https://github.com/PadharaHitesh/vast-hls-mcp" },
    ],
    note: "68 tests in CI. The browser demo runs the same Python package through WebAssembly.",
    mock: "terminal",
  },
  {
    slug: "adtech-ai-ops-agent",
    name: "AdTech AI Operations Agent",
    status: "Concept",
    year: "Planned",
    tagline: "An engineering assistant that investigates ad delivery issues and proposes fixes.",
    problem:
      "When fill rate drops or ads stop playing, engineers dig through logs, VAST responses and dashboards by hand before they even know where to look.",
    approach: [
      "An agent loop with read-only tools: log search, VAST and HLS checks (reusing vast-hls-mcp), and metric queries.",
      "It forms a hypothesis, gathers evidence, and writes a root-cause summary with a proposed remediation.",
      "Every change stays with a human: the agent proposes, an engineer approves.",
    ],
    features: ["Log and trace analysis", "Root-cause summaries with evidence", "Remediation proposals", "Human approval for any action"],
    stack: ["Python", "MCP", "LLM tool use"],
    note: "Concept. Not built yet.",
    mock: "agent",
  },
  {
    slug: "ssai-debugging-platform",
    name: "SSAI Debugging Platform",
    status: "Concept",
    year: "Planned",
    tagline: "A visual debugger for HLS manifests, ad breaks, SCTE-35 markers and VAST responses.",
    problem:
      "Ad-break problems are hard to see in raw manifests: a break that runs short or a marker without its pair hides in hundreds of lines.",
    approach: [
      "Load a stream and see content and ad segments on a timeline, with every SCTE-35 marker decoded in place.",
      "Click a break to see the VAST response that filled it, planned against actual duration.",
      "Built on the parsers from vast-hls-mcp.",
    ],
    features: ["Manifest timeline view", "Decoded SCTE-35 markers", "Break-to-VAST correlation", "Planned vs actual duration"],
    stack: ["TypeScript", "React", "Python"],
    note: "Concept. Not built yet.",
    mock: "timeline",
  },
  {
    slug: "openrtb-request-inspector",
    name: "OpenRTB Request Inspector",
    status: "Concept",
    year: "Planned",
    tagline: "A developer tool for inspecting OpenRTB bid requests and diagnosing bid issues.",
    problem:
      "A missing or malformed field in a bid request quietly costs bids, and the cause is buried in large JSON payloads.",
    approach: [
      "Paste a bid request and see it validated field by field against the OpenRTB 2.6 object model.",
      "Highlight fields that commonly block bids, such as video placement, protocols and device data.",
      "Compare two requests side by side.",
    ],
    features: ["Field-by-field validation", "Common bid-blocker checks", "Request diff"],
    stack: ["TypeScript", "JSON Schema"],
    note: "Concept. Not built yet.",
    mock: "json",
  },
];

export const clientWork = [
  { name: "Aftercare", url: "https://aftercare.seasonsbali.org", stack: "Laravel, MySQL, Redis", text: "Doctor–patient platform with appointment scheduling, notifications and secure patient records." },
  { name: "NovaTalent", url: "https://candidates.novatalent.com", stack: "Laravel, Vue.js, WebSockets", text: "Candidate tracking with live interview updates and automated recruiter workflows." },
  { name: "iBrainPowers", url: "https://ibrainpowers.com", stack: "Laravel, Vue.js, MySQL", text: "Learning platform for children with quizzes, audio recording and game-style modules." },
  { name: "Reverifi", url: "https://reverifi.com", stack: "Laravel, Vue.js, PostgreSQL", text: "Real estate platform for listings, agent workflows and client communication." },
  { name: "Walen Schools", url: "https://walenschool.com", stack: "Laravel, Vue.js, MySQL", text: "School management: student records, timetables, staff and a parent portal." },
];
