# David's Portfolio Site

A minimal, responsive personal portfolio built with Next.js (App Router), TypeScript, and plain CSS.

## Run it locally

You need [Node.js](https://nodejs.org/) 18.18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To check a production build:

```bash
npm run build
npm start
```

## Make it yours

**All content is in one file:** `lib/data.ts`.

- `site` — name, role, intro, email, availability, and hero headline.
- `testimony` — your salvation testimony and favorite Bible verse. Edit freely in your own words.
- `projects` — titles, descriptions, tags, years, live links, optional source-code links, and an accent color (`sage`, `clay`, `sky`, `plum`).
- `socials` — GitHub, X, YouTube, TikTok, or any other profile links.

Styling lives in `app/globals.css` (colors are CSS variables at the top, including a dark-mode variant with a terracotta accent). Components are in `components/`.

Your hero photo is `public/portrait.png`. Replace that file to change the picture; it is cropped to fit the frame automatically (`object-fit: cover`).

## Design & interactions

- Editorial layout with a warm paper palette, serif display type, and a terracotta accent.
- Light/dark theme toggle (saved in local storage), live Yangon clock, scroll progress bar.
- Staggered hero title animation, scroll reveals, pointer-reactive portrait tilt, and a project card spotlight.
- Animated section marquee, active navigation indicator, and a full-screen mobile menu.
- All motion respects `prefers-reduced-motion`.

## Publishing to Netlify

This project is configured for Netlify: `netlify.toml` sets the build command (`npm run build`), publish directory (`.next`), and the official `@netlify/plugin-nextjs` runtime plugin.

1. Push the project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**, then select that repository.
3. Netlify will read `netlify.toml` automatically — no build settings to change.
4. Click **Deploy site**. Future pushes to the connected branch deploy automatically.

This repository is already linked to the Netlify project, so every push to `main` triggers a production deploy automatically.

You can also use Netlify Drop with a ZIP of the repo, but connecting Git is recommended for automatic updates.
