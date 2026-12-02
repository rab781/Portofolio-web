# Mohammad Raihan Rabbani — AI Engineer Portfolio

Personal portfolio website built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS 4**, showcasing Computer Vision models, Data Engineering pipelines, and applied AI software projects.

## Stack

- **Framework:** Next.js 15 (App Router, SSR/SSG)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 (`Bricolage Grotesque`, `Inter`, `JetBrains Mono` via `next/font`)
- **Email Service:** Resend REST API (`/api/contact`)
- **Testing:** Jest 30 + React Testing Library

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation

```bash
git clone https://github.com/rab781/Portofolio-web.git
cd Portofolio-web
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | API key from [Resend](https://resend.com/api-keys) for contact form delivery |
| `RESEND_FROM_EMAIL` | Sender identity verified in Resend (e.g. `Portfolio Contact <onboarding@resend.dev>`) |
| `CONTACT_TO_EMAIL` | Destination email address receiving contact submissions |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for SEO, sitemap, and OpenGraph tags (read at build time) |

### Scripts

```bash
npm run dev        # Start local development server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler check
npm test           # Run Jest unit tests
npm run build      # Create production build
```

## Deployment

The site builds into a standalone Next.js server inside a Docker image and runs behind a Cloudflare Tunnel on a self-hosted machine.

```bash
cp .env.example .env   # then fill it in
docker compose build
docker compose up -d
```

`NEXT_PUBLIC_SITE_URL` is read at build time and the Resend variables at run time. Steps, checks, rollback and troubleshooting are in [`docs/DEPLOY.md`](docs/DEPLOY.md), which also holds the contents of `docker-compose.yml` because that file is not tracked in git.

## Project Structure

- `src/app/` — App Router pages, SEO (`sitemap.ts`, `robots.ts`), and `/api/contact` route handler
- `src/components/` — Modular UI sections (`HeroClient`, `About`, `Experience`, `Education`, `Certificates`, `Skills`, `Projects`, `Contact`)
- `src/data/` — Structured project case studies (`projects.ts`) and skills (`skills.ts`)
- `public/projects/optimized/` — Optimized WebP project visuals
- `docs/` — Audit notes, design references, project selection criteria, development roadmap, and deployment guide
