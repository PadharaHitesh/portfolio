import { existsSync } from "node:fs";
import { join } from "node:path";

const pub = (...p: string[]) => join(process.cwd(), "public", ...p);

/** True when the talking-avatar video has been added. Checked at build time. */
export const hasTalkVideo = () => existsSync(pub("video", "hitesh-intro.mp4"));
/** True when a poster frame for the video exists. */
export const hasTalkPoster = () => existsSync(pub("video", "hitesh-intro.jpg"));
