// Runs one production build. Used by `npm run watch:build`, which re-runs this
// script whenever a file in app/, components/, content/, lib/ or public/ changes.
import { spawnSync } from "node:child_process";

const started = Date.now();
console.log(`\n[watch:build] rebuilding at ${new Date().toLocaleTimeString()}…`);
// node --watch sets WATCH_REPORT_DEPENDENCIES, which makes child processes send IPC
// messages that confuse Next.js build workers. Drop it for the build.
const env = { ...process.env };
delete env.WATCH_REPORT_DEPENDENCIES;
const r = spawnSync("npx", ["next", "build"], { stdio: "inherit", env });
console.log(r.status === 0 ? `[watch:build] done in ${((Date.now() - started) / 1000).toFixed(1)}s, out/ updated` : "[watch:build] build failed, fix the error and save again");
