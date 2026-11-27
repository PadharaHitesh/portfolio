import type { NextConfig } from "next";

// Static export: `next build` writes a plain site to out/ that runs from any static host.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
