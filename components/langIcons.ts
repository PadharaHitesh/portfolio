import { siGo, siJavascript, siOpenjdk, siPhp, siPython, siTypescript } from "simple-icons";

// Language logos from Simple Icons (CC0). Java's own trademark logo is not in Simple
// Icons, so Java uses the OpenJDK mark in Java's brand orange. SQL has no logo; it
// uses a plain database glyph.
export type LangIcon = { path: string; color: string };

const DB_PATH =
  "M12 2C7.03 2 3 3.57 3 5.5v13C3 20.43 7.03 22 12 22s9-1.57 9-3.5v-13C21 3.57 16.97 2 12 2Zm0 2c4.42 0 7 1.36 7 1.5S16.42 7 12 7 5 5.64 5 5.5 7.58 4 12 4ZM5 8.24C6.7 8.98 9.2 9.5 12 9.5s5.3-.52 7-1.26V12c0 .14-2.58 1.5-7 1.5S5 12.14 5 12V8.24Zm0 6.5c1.7.74 4.2 1.26 7 1.26s5.3-.52 7-1.26v3.76c0 .14-2.58 1.5-7 1.5s-7-1.36-7-1.5v-3.76Z";

export const LANG_ICONS: Record<string, LangIcon> = {
  PHP: { path: siPhp.path, color: `#${siPhp.hex}` },
  Java: { path: siOpenjdk.path, color: "#ED8B00" },
  Go: { path: siGo.path, color: `#${siGo.hex}` },
  Python: { path: siPython.path, color: `#${siPython.hex}` },
  JavaScript: { path: siJavascript.path, color: `#${siJavascript.hex}` },
  TypeScript: { path: siTypescript.path, color: `#${siTypescript.hex}` },
  SQL: { path: DB_PATH, color: "#4479A1" },
};

/** White or near-black, whichever reads better on the brand colour (WCAG contrast). */
export function textOn(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const white = 1.05 / (L + 0.05);
  const dark = (L + 0.05) / (0.0073 + 0.05); // #121212
  return white >= dark ? "#ffffff" : "#121212";
}
