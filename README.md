# kushbatra.com — AI & platform engineering products

## Structure

Product site for Kush Batra — Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion.

- `src/data/profile.ts` — identity, contact details, career history, awards
- `src/data/products.ts` — the product catalogue; drives the home page, menus, product pages, contact form and sitemap
- `src/data/content.ts` — process, training programs, case studies, FAQs, **booking link**
- `src/data/blog.ts` — Insights posts (blocks: `## heading`, `- bullet`, `> quote`, plain paragraph)
- Pages: `/` · `/products` · `/products/<slug>` · `/case-studies` · `/training` · `/about` · `/blog` · `/contact`
- Old `/services`, `/offerings`, `/demos` and `/video-resume` URLs redirect (see `next.config.mjs`)

## Booking calls (Google Calendar)

1. In Google Calendar: **Create → Appointment schedule**, set a 30-min slot, availability and a Google Meet link.
2. Open the schedule → **Share** → copy the booking-page link.
3. In Vercel → Project → Settings → Environment Variables add `NEXT_PUBLIC_BOOKING_URL` = that link (or paste it into `BOOKING_URL` in `src/data/content.ts`) and redeploy.

Until it's set, "Book a call" buttons open a pre-filled Google Calendar invite addressed to er.kushbatra@gmail.com, so visitors can still send you an invite.

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Updating content

- **Products:** edit `src/data/products.ts`. Set `demoUrl` only while the demo works; without it the site shows "Request a demo".
- **Training / case studies / FAQs:** edit `src/data/content.ts`.
- **Write a post:** add an entry to `blogPosts` in `src/data/blog.ts`.
- **Contact details:** edit `profile` in `src/data/profile.ts`.

## Deployment

**Recommended: Vercel (free Hobby tier)**
1. Push this repo to GitHub.
2. Import the repo at https://vercel.com/new — zero config needed, it auto-detects Next.js.
3. Add the custom domain under Project → Settings → Domains.

**Recommended domain: `kushbatra.com`**
- Register via **Cloudflare Registrar** (sells at-cost, no markup, ~$10/yr with renewal at the same price — unlike many registrars that hike renewal pricing).
- Backups if taken: `kushbatra.dev`, `heykush.com`.
- Point the domain's DNS to Vercel per their custom-domain instructions (two CNAME/A records).

Note: Vercel's Hobby tier is for non-commercial use. A site that sells products should run on Vercel Pro.

## Forge demo sites (`/website/<slug>`)

Demo websites built by the Forge framework (the `websitebuilder` repo) are published at
`https://www.kushbatra.com/website/<slug>/` **without touching `main`**:

- Each demo is pushed to its own branch `website/<slug>`. Its static files live in `public/website/<slug>/` and its source in `websites/<slug>/`.
- Vercel builds the branch as a preview with a stable alias, `kushbatradotcom-git-website-<slug>-kush2522.vercel.app`.
- In production, `src/middleware.ts` proxies `/website/<slug>/*` to that alias and adds `X-Robots-Tag: noindex`.
- `next.config.mjs` rewrites map clean URLs (`/website/<slug>/about`) to their `index.html`.

One-time setup: Vercel → Project → Settings → Deployment Protection → enable **Protection Bypass for Automation**, then redeploy production. This lets the proxy reach protected previews. Removing a demo means deleting its branch.
