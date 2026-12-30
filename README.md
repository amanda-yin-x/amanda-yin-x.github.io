# Amanda Yin

Next.js 14 App Router with static HTML for GitHub Pages. Use Node 22 locally. The existing workflow deploys pushes to main.

## Local development

Run `npm ci` and then `npm run dev -- --hostname 127.0.0.1 --port 4317`. For Happiness, run `npm run guestbook` in another terminal. Open http://127.0.0.1:4317. The site and adapter must agree on the exact origin.

- `npm run lint`, `npm run typecheck` and `npm test` run ESLint, TypeScript and isolated tests for moderation, allowed origins and the guestbook relay.
- `npm run build` writes a static production export to `out/`. Run `npm start` to serve that export on the loopback interface. Set `PORT` to use another port.
- Production uses the hosted Happiness API. Set `GUESTBOOK_PUBLIC_URL` to an empty string during a build to close the form. `LOCAL_REVIEW=1` enables the separate local adapter. Never publish that local output.
- The export keeps flat HTML links and adds directory indexes for direct refreshes. Never put original art sources, editor configuration, service credentials or review data under `public/`.

## Editing

- `lib/introductions.ts` holds the Low and High introductions. The short version appears first. Keep private drafts outside this repository.
- `lib/links.ts` holds the text index and public contact destinations. `components/ink.tsx` holds the replaceable ink drawings.
- Edit the date and text in `app/now/page.tsx`. Add approved entries in `app/people/page.tsx`.
- Add essays, reviews, research notes or personal pieces to `lib/writing.ts`. Supply a unique permanent slug and set language to en, zh, zh-Hans or zh-Hant. Most entries use plain text. The formatted article Unscripted is in `components/unscripted.tsx`.
- `lib/fun-stuff.ts` and `lib/site.ts` hold the artwork and quotations. Keep existing IDs and URLs stable. `lib/data.ts` supplies the experience records. Past reveals five entries per click, and bookmarked entries open their own batch automatically.
- `app/misc/page.tsx` uses the illustrated links in `components/folders.tsx`. The Me collection uses the photos, titles, notes, places and years in `lib/photographs.ts`. Both galleries use `components/gallery.tsx` for keyboard, swipe and full-image navigation.
- Mythology keeps the /skills URL and Happiness keeps /good-things. The button beside 亦心 cycles through light, dark and pink. The theme controls are in `components/index.tsx` and `app/globals.css`. The social cards and rabbit are in `components/ink.tsx`. Shared hatching patterns and botanical motifs are in `components/pen.tsx`. The tea and cinema drawings are in `components/wonderland.tsx`. The Dormouse and Reading animation are in `components/dormouse.tsx` and `components/reading-nook.tsx`. These drawings use the shared replay control in `components/sketch.tsx`. The ruled paper artwork is `public/notebook-lines.svg`.
- The Home page layers an AI-assisted color study over the ink and watercolor using `public/art/lake-wash-mask.svg`. The hand, paper, birds and signature come from the original photograph. The art gallery uses the original only. `components/rabbit-painter.tsx` controls the brush strokes and replay.
- Self-hosted Lora Latin variable fonts come from @fontsource-variable/lora 6.0.1. See `public/fonts/OFL-Lora.txt`. CJK characters use the visitor’s system fonts.

## Live Happiness notes

GitHub Pages hosts the static site. The `happiness` Neon Function in the dedicated `amanda-yin-happiness` project accepts direct public submissions from the site. Visitors see the saved note immediately. The feed shows the latest 200 notes. The database retains older notes until removed. The function enforces text and name limits, rejects links and honeypot hits, blocks duplicate notes for a day and limits the whole guestbook to 12 posts per minute. No public moderation endpoint exists.

The browser tries the direct Neon address first. If the read fails or takes more than 3.5 seconds, it also tries the Cloudflare Worker at `https://notes.amandayin.fyi/notes`. The first valid response selects the route for that page. Submissions are sent once through the working route. There is no second database or cached copy of the notes. Local previews and custom endpoint overrides never fall back to production.

`guestbook/endpoints.json` holds the two public URLs. The Worker only forwards the guestbook path and keeps the original Origin for Neon's checks. To update it, use an authenticated Wrangler CLI from `guestbook/relay` and run `wrangler deploy`. Verify the backup with a GET and an OPTIONS request using the production site origin before publishing frontend changes. The Worker and Neon function deploy separately from GitHub Pages. To disable the backup, remove the `backup` prop in `app/good-things/page.tsx` and redeploy the site before detaching the Worker domain.

Use the project owner’s authenticated Neon CLI from the repository root. These commands affect the live guestbook. Use the ID of the specific note to remove.

```sh
npm run happiness -- list
npm run happiness -- remove ID
```

The live schema is in `guestbook/neon/schema.sql`. From `guestbook/neon`, install dependencies with `npm ci`. After editing the function or its shared validator, run `neon functions deploy happiness --project-id dry-wildflower-77134145 --src index.mjs`. Neon supplies DATABASE_URL in the function runtime. No database secrets belong in the GitHub Pages build. Website pushes deploy the frontend only.

## Local review queue

The Node adapter in `guestbook/server.mjs` runs separately on 127.0.0.1 port 4318. It saves the queue and a generated owner key under `~/.amanda-good-things/`. Keep this directory private. It is separate from the static site. The owner CLI reads that key directly.

Run these commands from the project with the adapter running. Replace ID with the identifier from the private list.

```sh
npm run guestbook -- list
npm run guestbook -- approve ID
npm run guestbook -- reject ID
npm run guestbook -- remove ID
```

After the server saves a submission, the sender immediately sees it under Notes. The tab stores an opaque receipt in sessionStorage to restore that preview across refreshes. Other visitors see the note and its optional name only after owner approval. Rejection deletes a pending note. Removal deletes an approved one. The local implementation is for one process and a small queue. It has length, type and link validation, a honeypot, per-address limits and a queue cap. A GET without a receipt only returns approved notes. Receipts never authorize moderation.
