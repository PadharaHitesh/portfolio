# Hitesh Padhara: portfolio

Personal portfolio for a senior backend and full stack engineer in ad tech, OTT and AI tooling.
It's a Next.js static site with light and dark themes, GSAP motion, interactive architecture
diagrams (React Flow) and a talking-avatar intro.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000, live reload (same as npm run watch)
npm run build        # static export to out/
npm start            # serve out/
npm run watch:build  # rebuild out/ whenever a file changes
npm run lint && npm run typecheck
```

## Deploy to Vercel

The site is a static export (`output: "export"` in `next.config.ts`), and Vercel detects it automatically.

**Option A, from GitHub (recommended):** push this folder to a GitHub repo. Then, on vercel.com, choose
**Add New → Project → Import** that repo and click **Deploy**. Every push to `main` deploys again.

**Option B, from the terminal:**

```bash
npx vercel          # first time: log in, link the project, get a preview URL
npx vercel --prod   # deploy to production
```

Site URL: canonical links, Open Graph tags, the sitemap and robots.txt use `NEXT_PUBLIC_SITE_URL` if it's set
(for example a custom domain). Otherwise they use Vercel's production domain automatically.

`vercel.json` adds security headers and a one-week cache for images, audio and video.

## Content

| What | Where |
|---|---|
| Name, headline, experience, about | `content/resume.ts` |
| Projects (live and concept) | `content/projects.ts` |
| Skills | `content/skills.ts` (logos in `components/skillIcons.ts`) |
| Architecture diagrams | `content/architectures.ts` |
| Story timeline, journal, ID card | `content/story.ts` |
| Intro captions | `content/intro.ts`, `public/audio/hitesh-intro.vtt` |
| Colours and layout | `app/globals.css` (theme tokens at the top) |

Optional files the build picks up automatically:
- `public/HiteshPadhara_Resume.pdf` shows the Download Resume buttons.
- `public/video/hitesh-intro.mp4` (and `hitesh-intro.jpg`) turns on the talking-avatar video and its play button. Without it, the hero shows the standing avatar only, with no audio.

Source images live in `assets-src/` (not committed).

## Agent skills

`.claude/skills/` holds `frontend-design` ([anthropics/skills](https://github.com/anthropics/skills)) and the GSAP skills
([greensock/gsap-skills](https://github.com/greensock/gsap-skills), MIT). Logos come from [Simple Icons](https://simpleicons.org) (CC0).
