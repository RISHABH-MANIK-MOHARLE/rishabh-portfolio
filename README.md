# Orisa Portfolio — Next.js + Sanity Template

A personal portfolio template with the UI/UX of the **Orisa "index-3"** design (DM Sans, neutral palette with orange accent, pill buttons with sliding text-swap, marquee tickers, sticky stacked cards) and the section structure of a modern one-page portfolio — fully editable through **Sanity Studio** embedded at `/studio`.

## Sections

| # | Section | What you edit in Sanity |
|---|---------|-------------------------|
| — | **Header + menu overlay** | Logo / name, availability badge (Site Settings) |
| — | **Hero** | Badge, name, role line, big heading (with accent-colored lines), intro, your photo, photo stat (animated counter), buttons, tags row |
| — | **Certificates strip** | Endlessly scrolling list of certificates (title · issuer · year), each can link to its credential |
| 01 | **Projects** | Cards with hover overlay (headline, description, tag pill), featured badge, live & source links |
| 02 | **How I Build** | Intro + numbered sticky-stacked step cards (icon, title, description) + scrolling tools ticker |
| 03 | **About** | Images, rich-text bio, highlight bullets, recommendation quote, optional stats strip |
| 04 | **What I work with (Skills)** | Category cards with icon + skill pills, spec-sheet note |
| 05 | **FAQ** | Numbered accordion (Q.01, Q.02 …), footnote |
| 06 | **Let's Connect** | Heading, intro, big email with copy-to-clipboard, button, status line, social link cards, optional background image |
| — | **Footer** | Giant name, contact info, quick links, live local-time clock, giant closing word |

Everything is data-driven from Sanity. A section with no published document is simply hidden — there is no demo/placeholder content — so publish each document you want visitors to see.

## Quick start (local)

```bash
npm install
cp .env.example .env.local   # fill in your Sanity values (see below)
npm run dev                  # http://localhost:3000 · Studio at /studio
```

## Environment variables

| Variable | Where | Example |
|----------|-------|---------|
| `NEXT_PUBLIC_SITE_URL` | Production only | `https://your-portfolio.vercel.app` |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Production **and** Preview | `ab12cd34` |
| `NEXT_PUBLIC_SANITY_DATASET` | Production **and** Preview | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Production **and** Preview | `2025-01-01` |

## 1. Create the Sanity project

1. Sign up / log in at [sanity.io](https://www.sanity.io/), then go to [sanity.io/manage](https://www.sanity.io/manage).
2. **Create project** → give it a name (e.g. "My Portfolio").
3. Copy the **Project ID** (e.g. `ab12cd34`) → `NEXT_PUBLIC_SANITY_PROJECT_ID`.
4. The default dataset is `production` → `NEXT_PUBLIC_SANITY_DATASET` (create/choose another in the project settings if you prefer).
5. For `NEXT_PUBLIC_SANITY_API_VERSION`, any recent date works (e.g. the day you created the project). Sanity snapshots the API at that date.

Your dataset can stay **public** (no read token needed — this template only reads published content).

## 2. Allow your site in Sanity CORS (important!)

The embedded Studio talks to the Sanity API **from the browser**, so the site's origins must be allowed:

1. In [sanity.io/manage](https://www.sanity.io/manage) → your project → **API** → **CORS origins**.
2. Add `http://localhost:3000` (for local development).
3. Add your production URL, e.g. `https://your-portfolio.vercel.app`.
4. Allow credentials is not required.

If you skip this, the studio at `/studio` loads but cannot connect.

## 3. Log into the Studio

Open `http://localhost:3000/studio` (or `https://your-domain.vercel.app/studio`) and click **Login** with the same account you created the project with. You'll see nine documents — one per section:

**Site Settings** (name, logo, availability badge, email, location, timezone for the footer clock, social links, giant footer word, footer note) · **Hero** · **Certificates** · **Projects** · **How I Build** · **About** · **Skills** · **FAQ** · **Let's Connect**

Each is a singleton — the studio only shows one of each, and the site queries `*[_type == "<type>"][0]`. Remember to hit **Publish** — drafts never appear on the site (published content only).

Fill in each of the nine documents with your own content and click **Publish**. Sections you leave unpublished (or entirely empty, like Certificates with no items) are hidden on the site until you publish them.

## 4. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset is detected (**Next.js**) — leave build settings as-is.
4. Add the four environment variables from the table above:
   - `NEXT_PUBLIC_SITE_URL` — **Production** only, no trailing slash.
   - The three `SANITY` variables — **Production and Preview**.
5. Deploy.

After the first deploy, don't forget the **CORS** entry for your Vercel domain (step 2). Content changes publish instantly to the Studio; the site revalidates every **60 seconds** (ISR), so allow up to a minute for changes to appear.

## How it's built

- **Next.js 15 App Router** — the whole page is a React Server Component; data is fetched server-side with GROQ (`src/lib/queries.ts`) and passed down. `revalidate = 60` keeps content fresh without rebuilds.
- **Sanity v3 embedded Studio** (`/studio`, `next-sanity`) configured in `sanity.config.ts` with a custom structure listing the singletons.
- **Zero jQuery / Bootstrap** — the Orisa look is rebuilt with modern CSS (design tokens at the top of `src/app/globals.css`), IntersectionObserver reveals, CSS marquees and sticky stacked cards instead of the original's GSAP/jQuery stack.
- **Bulletproof data layer** (`src/lib/sanity.fetch.ts`) — if Sanity isn't configured, the API is unreachable, or a document isn't published, the fetch returns nothing and that section is hidden (no placeholder content). `next build` can never fail because of Sanity.

```
├── sanity.config.ts        # Studio config + singleton structure
├── sanity.cli.ts            # CLI config (project/dataset from your env)
├── sanity/schemas/          # the 9 section schemas + shared objects
├── src/
│   ├── app/
│   │   ├── page.tsx         # fetches all sections, renders the page
│   │   ├── layout.tsx       # DM Sans via next/font
│   │   ├── globals.css      # the full design system (tokens on top)
│   │   │   ├── studio/[[...tool]]/page.tsx
│   │   ├── sitemap.ts / robots.ts
│   ├── components/          # one component per section + ui/
│   └── lib/                 # sanity client, queries, types
└── public/                  # static assets (add your own files here if needed)
```

## Customizing

- **Colors & fonts** — edit the tokens at the top of `src/app/globals.css` (`--theme-primary`, `--neutral-*`, font sizes). The accent color is used everywhere via `var(--theme-primary)`.
- **Images** — empty image fields render nothing (no placeholder artwork); upload real photos in the Studio.
- **Nav links** — the section anchors (`#projects`, `#about`, …) are defined in `Header.tsx` and `Footer.tsx`; edit if you rename sections.
- **Icons** — skill/step icons and social icons are inline SVGs in `src/components/ui/icons.tsx`.

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Studio loads but won't connect | Add your domain (and `http://localhost:3000`) to **CORS origins** in sanity.io/manage. |
| Site shows demo content although you edited the Studio | Click **Publish** on the document (drafts don't show), then wait up to 60s for ISR. |
| `next build` seems slow with a new project ID | Normal on the first build — the Sanity client retries unreachable API hosts, then renders empty sections. |
| Wrong content after switching projects | `NEXT_PUBLIC_*` variables are baked in at build time — **redeploy** after changing them. |
| Studio 404s locally | You're on a different port/path — the studio lives at `/studio` with `basePath: '/studio'`. |

---

Design language inspired by the Orisa React template ("index-3" demo); section structure modeled after modern one-page developer portfolios. Built with Next.js, Sanity, and plain modern CSS.
