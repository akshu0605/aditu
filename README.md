# A Little Universe for Motiu

A small, static storybook website made for Aditi and Akshit. The project uses React, TypeScript, and Vite. Photos and fonts are stored locally; the site has no backend, login, analytics, or external API calls.

## Run locally

1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local address Vite prints.

## Build

Run `npm run build`. The ready-to-publish site is written to `dist/`. To preview that build locally, run `npm run preview`.

## Photos

All 48 photos supplied in the ZIP are in `public/images/` as optimized WebP files. The source photo list is `src/photos.ts`; add or remove entries there when changing the album. Replace an image by placing its new WebP file in `public/images/` and updating the corresponding `/images/filename.webp` path in `src/photos.ts`.

The supplied images did not contain readable capture dates. The album therefore has no dates or event captions, and the photos are not assigned to the November, January, or Goa chapters. Add a date or move a photo into a chapter only when you know which memory it belongs to.

## Deploy to Vercel

Import this project folder into Vercel, or run `npx vercel` from this folder. Vercel uses `npm run build` and publishes `dist/`; `vercel.json` also routes direct links back to the app. No account keys or environment variables are needed by this project.

## Accessibility and motion

The story is readable without animation. The layout adapts for phones, the image viewer supports Escape and arrow keys, and reduced-motion preferences are respected.
