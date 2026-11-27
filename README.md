# Hitesh Padhara: portfolio

A personal portfolio site built from my resume. It's a React + Vite site with GSAP motion and a showreel made with Remotion.

- **Cartoon developer:** a hand-drawn SVG character (`src/components/Character.tsx`) who types, blinks, nods and sips coffee, with floating HLS, SCTE-35 and VAST badges. Click him and he waves. GSAP animates him on the site, and Remotion animates the same SVG frame by frame in the showreel.
- **Hero:** a career timeline styled like a video scrubber. The playhead plays from 2016 to now, amber cue markers show each job change, and you can select a segment to see that role.
- **Page scrubber:** the top bar fills as you scroll, with a cue marker at each section.
- **Showreel:** a 15-second video written in React (`remotion/Showreel.tsx`). It plays live on the page through `@remotion/player`, and the same code renders it to MP4.
- **Colour system:** 60/30/10 in a cartoon sticker style (thick outlines, offset shadows), with `--color-dominant`, `--color-secondary` and `--color-accent`, text colours checked for WCAG AA contrast, and a separate `--illo-*` palette for illustrations (see `src/styles.css`).
- **Content:** in `src/data/resume.ts`. Keep it in sync with the master resume.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and build into dist/
npm run preview    # serve dist/
```

## Showreel

```bash
npm run studio     # open Remotion Studio to preview and edit the video
npm run render     # write out/showreel.mp4
```

If Remotion's bundled browser crashes on your Mac, render with your installed Chrome:

```bash
npx remotion render remotion/index.ts Showreel out/showreel.mp4 \
  --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

Remotion is free for individuals; see https://www.remotion.dev/license.

## Agent skills

The skills in `.claude/skills/` are installed for this project only. Claude Code picks them up when you start it in this folder.

| Skill | Source |
|---|---|
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, `gsap-plugins`, `gsap-performance`, `gsap-utils` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) (MIT) |
| `remotion-best-practices`, `remotion-create`, `remotion-markup`, `remotion-interactivity`, `remotion-render`, `remotion-studio` | [remotion-dev/skills](https://github.com/remotion-dev/skills) |
