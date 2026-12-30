# Amanda Yin

Next.js 14 App Router with static HTML for GitHub Pages. Use Node 22 locally. The existing workflow deploys pushes to main.

## Local development

Run `npm ci` and then `npm run dev -- --hostname 127.0.0.1 --port 4317`. For Happiness, run `npm run guestbook` in another terminal. Open http://127.0.0.1:4317. The site and adapter must agree on the exact origin.

- `npm run lint`, `npm run typecheck` and `npm test` run ESLint, TypeScript and the isolated moderation test.
- `npm run build` writes a static production export to `out/`. Run `npm start` to serve that export on the loopback interface. Set `PORT` to use another port.
- Production defaults to a closed guestbook. `LOCAL_REVIEW=1` enables the local adapter for an isolated preview build only. Never publish that output.
- The export keeps flat HTML links and adds directory indexes for direct refreshes. Never put original art sources, editor configuration, service credentials or review data under `public/`.

## Editing

- `lib/introductions.ts` holds the Low and High introductions. The short version appears first. Keep private drafts outside this repository.
- `lib/links.ts` holds the text index and public contact destinations. `components/ink.tsx` holds the replaceable ink drawings.
- Edit the date and text in `app/now/page.tsx`. Add approved entries in `app/people/page.tsx`.
- Add essays, reviews, research notes or personal pieces to `lib/writing.ts`. Supply a unique permanent slug and set language to en, zh, zh-Hans or zh-Hant. Most entries use plain text. The formatted article Unscripted is in `components/unscripted.tsx`.
- `lib/fun-stuff.ts` and `lib/site.ts` hold the artwork and quotations. Keep existing IDs and URLs stable. `lib/data.ts` supplies the experience records. Past reveals five entries per click, and bookmarked entries open their own batch automatically.
- `app/misc/page.tsx` uses the illustrated links in `components/folders.tsx`. The Me collection uses the photos, titles, notes, places and years in `lib/photographs.ts`. Both galleries use `components/gallery.tsx` for keyboard, swipe and full-image navigation.
- Mythology keeps the /skills URL and Happiness keeps /good-things. The button beside 亦心 cycles through light, dark and pink. The theme controls are in `components/index.tsx` and `app/globals.css`. The social cards and rabbit are in `components/ink.tsx`. Shared hatching patterns and botanical motifs are in `components/pen.tsx`. The interactive tea and cinema drawings are in `components/wonderland.tsx`, with motion in its CSS module.
- The Home page layers an AI-assisted color study over the ink and watercolor using `public/art/lake-wash-mask.svg`. The hand, paper, birds and signature come from the original photograph. The art gallery uses the original only. `components/rabbit-painter.tsx` controls the brush strokes and replay.
- Self-hosted Lora Latin variable fonts come from @fontsource-variable/lora 6.0.1. See `public/fonts/OFL-Lora.txt`. CJK characters use the visitor’s system fonts.

## Moderation

The Node adapter in `guestbook/server.mjs` runs separately on 127.0.0.1 port 4318. It saves the queue and a generated owner key under `~/.amanda-good-things/`. Keep this directory private. It is separate from the static site. The owner CLI reads that key directly.

Run these commands from the project with the adapter running. Replace ID with the identifier from the private list.

```sh
npm run guestbook -- list
npm run guestbook -- approve ID
npm run guestbook -- reject ID
npm run guestbook -- remove ID
```

After the server saves a submission, the sender immediately sees it under Notes. The tab stores an opaque receipt in sessionStorage to restore that preview across refreshes. Other visitors see the note and its optional name only after owner approval. Rejection deletes a pending note. Removal deletes an approved one. The local implementation is for one process and a small queue. It has length, type and link validation, a honeypot, per-address limits and a queue cap. A GET without a receipt only returns approved notes. Receipts never authorize moderation.

For a future hosted service, support the same /notes API. Return the saved item, pending flag and receipt with HTTP 202. Accept X-Note-Receipt on GET and POST, never cache the response, and omit receipts from logs. Expose only the HTTPS /notes endpoint, configure the exact site origin, provide persistent storage, handle rate limits at the trusted ingress and keep /owner private. Set GUESTBOOK_PUBLIC_URL to the HTTPS notes URL at build time only after testing that service. Never include the owner key in an environment variable available to browser code.
