// Reference architectures for the interactive diagrams. They describe how these
// systems generally work; `mine` says honestly which parts Hitesh has built or worked on.

export type ArchNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: "client" | "service" | "data" | "external" | "ai";
  role: string;
  inputs: string;
  outputs: string;
};

export type Architecture = {
  id: string;
  title: string;
  summary: string;
  mine: string;
  nodes: ArchNode[];
  edges: { from: string; to: string; label?: string }[];
};

export const architectures: Architecture[] = [
  {
    id: "ssai",
    title: "SSAI pipeline",
    summary: "Server-side ad insertion stitches ads into the stream itself, so the player sees one continuous HLS playlist.",
    mine: "At Sabio I built the manifest side: HLS playlists with SCTE-35 CUE-OUT/CUE-IN markers, the playlist builder and FFmpeg ad-break jobs.",
    nodes: [
      { id: "player", label: "Player", x: 0, y: 120, kind: "client", role: "Requests one playlist and plays content and ads as a single stream.", inputs: "Stitched HLS playlist", outputs: "Playlist requests, tracking beacons" },
      { id: "stitcher", label: "SSAI stitcher", x: 260, y: 120, kind: "service", role: "Rewrites the playlist: at each ad break it swaps content segments for ad segments.", inputs: "Origin playlist, SCTE-35 markers, ad decisions", outputs: "Personalised playlist" },
      { id: "origin", label: "Origin packager", x: 260, y: 0, kind: "service", role: "Packages content into HLS and marks ad breaks with SCTE-35 cues.", inputs: "Encoded video", outputs: "HLS playlist with CUE-OUT / CUE-IN" },
      { id: "ads", label: "Ad decision server", x: 540, y: 120, kind: "external", role: "Chooses which ads fill each break and returns them as VAST.", inputs: "Break duration, viewer and device context", outputs: "VAST response" },
      { id: "transcode", label: "Creative transcoder", x: 540, y: 250, kind: "service", role: "Converts ad creatives to renditions that match the content, so stitching is seamless.", inputs: "VAST media files", outputs: "Ad HLS renditions" },
      { id: "cdn", label: "CDN", x: 0, y: 250, kind: "data", role: "Serves content and ad segments close to the viewer.", inputs: "Segments", outputs: "Cached segments" },
    ],
    edges: [
      { from: "player", to: "stitcher", label: "playlist" },
      { from: "origin", to: "stitcher", label: "SCTE-35" },
      { from: "stitcher", to: "ads", label: "break" },
      { from: "ads", to: "transcode", label: "VAST" },
      { from: "transcode", to: "cdn" },
      { from: "cdn", to: "player", label: "segments" },
    ],
  },
  {
    id: "vast",
    title: "VAST and HLS workflow",
    summary: "How a player turns an ad tag into a playing ad: follow wrappers, pick a rendition, fire trackers.",
    mine: "I added VAST 4 ad tags to the Sabio OTT API, and vast-hls-mcp validates and unwraps this whole chain.",
    nodes: [
      { id: "tag", label: "Ad tag request", x: 0, y: 100, kind: "client", role: "The player or stitcher calls the ad tag URL with context macros.", inputs: "Ad tag URL", outputs: "HTTP request" },
      { id: "wrapper", label: "Wrapper VAST", x: 240, y: 0, kind: "external", role: "A reseller answers with a pointer to the next ad server instead of the ad itself.", inputs: "Request", outputs: "VASTAdTagURI, extra trackers" },
      { id: "inline", label: "Inline VAST", x: 240, y: 200, kind: "external", role: "The final ad server returns the creative: media files, duration and trackers.", inputs: "Request", outputs: "MediaFiles, Impression, TrackingEvents" },
      { id: "pick", label: "Rendition choice", x: 500, y: 100, kind: "service", role: "Picks an MP4 or HLS media file that the device can play.", inputs: "MediaFiles", outputs: "Chosen rendition" },
      { id: "play", label: "Playback", x: 740, y: 100, kind: "client", role: "Plays the ad inside the stream or the player.", inputs: "Rendition", outputs: "Quartile events" },
      { id: "track", label: "Tracking", x: 740, y: 240, kind: "data", role: "Impression and quartile beacons count delivery, which is what gets billed.", inputs: "Events", outputs: "Beacon calls" },
    ],
    edges: [
      { from: "tag", to: "wrapper" },
      { from: "wrapper", to: "inline", label: "unwrap" },
      { from: "inline", to: "pick" },
      { from: "pick", to: "play" },
      { from: "play", to: "track", label: "beacons" },
    ],
  },
  {
    id: "openrtb",
    title: "OpenRTB request lifecycle",
    summary: "A real-time auction: an impression is offered, bidders respond in milliseconds, the winner's ad is served.",
    mine: "I've worked on Sabio's ad platform, which uses OpenRTB 2.6; this diagram is a reference, not a system I built.",
    nodes: [
      { id: "pub", label: "Publisher / SSP", x: 0, y: 110, kind: "client", role: "Has an ad slot to sell and starts the auction.", inputs: "Ad opportunity", outputs: "Bid request" },
      { id: "req", label: "Bid request", x: 230, y: 0, kind: "data", role: "JSON describing the impression: imp, video, device, app or site, user, regs.", inputs: "Slot context", outputs: "Sent to bidders" },
      { id: "dsp", label: "DSP bidders", x: 470, y: 110, kind: "external", role: "Each bidder evaluates the request and decides whether and how much to bid.", inputs: "Bid request", outputs: "Bid response" },
      { id: "auction", label: "Auction", x: 230, y: 220, kind: "service", role: "Ranks bids, applies floors, picks the winner.", inputs: "Bid responses", outputs: "Winning bid" },
      { id: "win", label: "Win notice", x: 470, y: 300, kind: "data", role: "nurl tells the winner it won; burl confirms a billable impression.", inputs: "Winner", outputs: "Notices" },
      { id: "serve", label: "Ad served", x: 0, y: 300, kind: "client", role: "The winning ad markup, often VAST for video, is rendered.", inputs: "adm", outputs: "Impression" },
    ],
    edges: [
      { from: "pub", to: "req" },
      { from: "req", to: "dsp" },
      { from: "dsp", to: "auction", label: "bids" },
      { from: "auction", to: "win" },
      { from: "auction", to: "serve", label: "adm" },
    ],
  },
  {
    id: "mcp",
    title: "MCP architecture",
    summary: "How an AI assistant uses vast-hls-mcp: the model picks a tool, the server does deterministic work, the model explains.",
    mine: "I designed and built this server: five tools, an SSRF-safe fetcher and its own SCTE-35 decoder.",
    nodes: [
      { id: "user", label: "Engineer", x: 0, y: 100, kind: "client", role: "Asks in plain language, for example why an ad tag isn't filling.", inputs: "Question", outputs: "Prompt" },
      { id: "client", label: "AI client", x: 220, y: 100, kind: "ai", role: "Claude, Cursor or another MCP client. Chooses which tool to call and explains the result.", inputs: "Prompt, tool results", outputs: "Tool calls, answer" },
      { id: "server", label: "MCP server", x: 460, y: 100, kind: "service", role: "Exposes five read-only tools over stdio and returns structured JSON.", inputs: "Tool call", outputs: "Structured result" },
      { id: "parsers", label: "Parsers", x: 700, y: 20, kind: "service", role: "VAST, HLS, ad-break and SCTE-35 logic. Deterministic and covered by tests.", inputs: "Documents", outputs: "Findings" },
      { id: "fetch", label: "Safe fetcher", x: 700, y: 190, kind: "service", role: "Fetches URLs with SSRF protection, redirect checks, size and time limits.", inputs: "URL", outputs: "Document text" },
    ],
    edges: [
      { from: "user", to: "client" },
      { from: "client", to: "server", label: "tool call" },
      { from: "server", to: "parsers" },
      { from: "server", to: "fetch" },
    ],
  },
  {
    id: "agent",
    title: "AI agent tool loop",
    summary: "An agent investigating an ad delivery issue: plan, call a tool, observe, repeat, then report.",
    mine: "This is the design for the AdTech AI Operations Agent concept. It is not built yet.",
    nodes: [
      { id: "goal", label: "Goal", x: 0, y: 110, kind: "client", role: "For example: fill rate dropped on CTV since 10:00.", inputs: "Incident", outputs: "Task" },
      { id: "llm", label: "Model", x: 230, y: 110, kind: "ai", role: "Plans the next step and decides which tool to call.", inputs: "Task, observations", outputs: "Tool call or answer" },
      { id: "tools", label: "Read-only tools", x: 470, y: 20, kind: "service", role: "Log search, metrics, VAST and HLS checks. Nothing that changes production.", inputs: "Tool call", outputs: "Observation" },
      { id: "obs", label: "Observations", x: 470, y: 200, kind: "data", role: "Evidence collected so far, fed back into the next step.", inputs: "Tool results", outputs: "Context" },
      { id: "report", label: "Report", x: 700, y: 110, kind: "client", role: "Root cause with evidence and a proposed fix for an engineer to approve.", inputs: "Final reasoning", outputs: "Summary" },
    ],
    edges: [
      { from: "goal", to: "llm" },
      { from: "llm", to: "tools", label: "call" },
      { from: "tools", to: "obs" },
      { from: "obs", to: "llm", label: "observe" },
      { from: "llm", to: "report" },
    ],
  },
];
