# AKIELANCE — Beyond the Horizon.

Official digital identity of **AKIELANCE** and personal engineering portfolio of founder **Akash Patil**.

## Architecture & Tech Stack

- **Framework**: Next.js (App Router) with React & TypeScript
- **Styling**: Tailwind CSS v4 with a custom editorial design system (`src/app/globals.css`)
- **Motion**: Framer Motion with automatic `prefers-reduced-motion` support
- **Icons**: Lucide React
- **Deployment**: Vercel-compatible serverless/edge architecture

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts   # Validated contact endpoint (Resend integration)
│   ├── about/page.tsx         # Brand philosophy, vision, mission, etymology
│   ├── contact/page.tsx       # Direct channels & validated contact form
│   ├── founder/page.tsx       # Akash Patil portfolio, skills, resume download
│   ├── journal/               # Experiments & engineering notes (/journal & /journal/[slug])
│   ├── projects/              # Filterable showcase & case studies (/projects & /projects/[slug])
│   ├── icon.svg               # Custom AKIELANCE geometric favicon
│   ├── opengraph-image.tsx    # Dynamic Open Graph social card
│   ├── not-found.tsx          # Custom 404 page
│   ├── robots.ts & sitemap.ts # SEO indexing routes
│   └── page.tsx               # Home page
├── components/
│   ├── brand/                 # Custom AKIELANCE symbol & wordmark
│   ├── contact/               # Client contact form with validation & states
│   ├── journal/               # Filterable journal list
│   ├── layout/                # Responsive Navbar & Footer
│   ├── projects/              # Filterable project grid
│   ├── ui/                    # Reduced-motion reveal primitives
│   └── visuals/               # Original Horizon hero visual & project SVG diagrams
├── config/
│   └── site.ts                # Central brand, founder, navigation & link config
└── data/
    ├── projects.ts            # Central editable project catalog
    └── journal.ts             # Central editable journal entries
```

## Editing Content

- **Brand, Founder & Links**: Edit `src/config/site.ts` or set `NEXT_PUBLIC_*` environment variables.
- **Projects**: Edit `src/data/projects.ts` to add, update, or attach `liveUrl` and `githubUrl` links.
- **Journal / Experiments**: Edit `src/data/journal.ts`.
- **Resume PDF**: Replace `public/resume/Akash-Patil-Resume.pdf` with your latest resume PDF.

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL for metadata & sitemap |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Displayed contact email & `mailto:` fallback |
| `NEXT_PUBLIC_GITHUB_URL` | Recommended | Founder GitHub profile URL |
| `NEXT_PUBLIC_LINKEDIN_URL` | Recommended | Founder LinkedIn profile URL |
| `RESEND_API_KEY` | For Contact Form | API key from [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | For Contact Form | Destination inbox for contact form submissions |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address in Resend |

> **Note:** When `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is not set, `/api/contact` validates submissions and returns HTTP `503` with a clear configuration notice and `mailto:` fallback rather than faking delivery.

## Running Locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Verification

```bash
pnpm lint
pnpm build
pnpm start
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Configure the environment variables from `.env.example` in Project Settings.
4. Deploy.
