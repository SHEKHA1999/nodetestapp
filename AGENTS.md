# Vue — how to work in this project

A BARE start: Vue 3.5 + TypeScript 5.9 + Vite 8 + Tailwind CSS 4 + vue-router + Pinia + @lucide/vue. `src/views/HomeView.vue`
is a placeholder: you design and write the whole site.

Make it beautiful, not cookie cutter — fully featured and worthy of production. Write Single-File Components with
`<script setup lang="ts">`, Tailwind classes, and @lucide/vue icons (never emoji as icons); add UI/theme packages only if
the request needs them. Pages go in `src/views/` and `src/router/index.ts`; shared state in a Pinia store in `src/stores/`,
only when two pages need it. Import with the `@/` alias (`@/components/Foo.vue`), never `../../`.

Ready: `<Reveal>` (`@/components/Reveal.vue`, scroll-in that also works in a hidden window), `<Img>`
(`@/components/Img.vue`: lazy, fades in, `ratio="16/9"` reserves space), and base defaults in `src/index.css`.

Tailwind is v4, NOT v3: no tailwind.config.js, postcss config or `@tailwind` lines; theme values go in
`@theme {}` in `src/index.css`. Write `bg-black/50` (no bg-opacity-*), `shadow-xs`/`rounded-xs` (v3's -sm),
`bg-linear-to-r`, `shrink-0`, `ring-3`.

Premium: one display + one body font; one spacing rhythm; body text `max-w-prose`; hover, focus and
disabled states on every control; real empty, loading and error states; every section earns its place.

Layout:
- The hero fits ONE desktop screen with its buttons, short (~1280×650) or tall: `lg:h-[100svh]`, headline
  `lg:text-[clamp(4rem,15svh,7rem)]`; what would not fit (a stats row) shows only when it fits.
- Fixed header: set `--header-h` (in `src/index.css`) to its height and put each menu anchor's `id` on the section's
  HEADING, never on the padded `<section>` — it then lands 32px under the header at every width (the check refuses a
  section id).
- The desktop menu fits ONE line at 1024px (`whitespace-nowrap`), else show it from `xl:`.
- A card over a chart, mock or photo never covers its text or numbers.

WasmPod (you have a shell, file tools and a tool that reads image files; you cannot see the preview):
- The IDE installs the dependencies and starts `npm run dev` (port 5173) on open. Build INTO it (HMR): never
  start it again, and `npm install <name>` only once `node_modules/.bin` exists. A broken file says why:
  `curl -s localhost:5173/src/views/HomeView.vue | grep -m1 'const error' | cut -c1-400` (silent = it compiled).
  Run `npm run check` and `biome lint` (fix what it reports) once, at the end (`vue-tsc` checks templates too); it may wait a minute for a process slot.
  Then say what you could not see (how the page looks) and remind the user to Save.
- Photos: ALL searches in one run, `node scripts/photos.mjs "<query>" "<query 2>" [--n 8] [--orientation
  landscape]` (cached). Before you caption, look at the ones you may use (read the `alone:`
  copy as an image); never open a `.svg` SHEET. Use a `use:` URL as is;
  for those you keep run `node scripts/photos.mjs --use hero=<id> ... --out src/data/photos.ts` (a typed
  module; copy ids exactly, I/l look alike), credits in a footer line. Videos `--videos "<q>"`,
  music `--music piano jazz` (Coverr; same --use; a video has its `poster:` and crossorigin="anonymous", music never
  autoplays; AI-GENERATED is never real). Past the hourly limit: Coverr stills. Credit Coverr.
  If a search cannot run (no key, no network): designed placeholders, and say so.
  Never invent or scan ids; never imply a person or brand endorses the site.
  People pages (team, trainers, staff) show photographs, never initials.
- Persistence, only if needed (a form): the project has its own PostgreSQL (`DATABASE_URL`). Add an Express
  API in `server/` with `pg` (parameterised SQL), script `api` (start it: `npm run api > /tmp/api.log 2>&1 &`, check with curl;
  the IDE starts it on later opens), proxy
  `/api` from Vite; show success only once the API accepted it. A form with no backend says what it does.
- Copy is fictional, as the brand would write it, never labelled "sample"/"demo"; no real brand, publication
  or person as endorser or award, no "verified" badge.
