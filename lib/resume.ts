import { existsSync } from "node:fs";
import { join } from "node:path";

/** True when the resume PDF has been added to public/. Checked at build time. */
export const hasResume = () => existsSync(join(process.cwd(), "public", "HiteshPadhara_Resume.pdf"));
