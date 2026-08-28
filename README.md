# Synergy Maintenance Services

Commercial cleaning and facility maintenance website for Synergy Maintenance Services (Australia and New Zealand).

The site is a marketing and enquiry site: homepage, services, industries, about, contact, careers, and supporting resource routes.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion / GSAP / Lenis
- Docker (optional production image)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Checks

```bash
npm run lint
npm run typecheck
```

## Environment variables

No environment variables are required to run the site. Contact details live in `src/lib/site.ts`.

If you later add secrets, put them in a local `.env` file (ignored by Git) and list only placeholder names in `.env.example`.

## Deployment

- **Node:** run `npm run build` then `npm start` on any Node 22+ host.
- **Docker:** `docker compose build` then `docker compose up`. The image uses Next.js `standalone` output.

## Project structure

```
src/app/            Pages and routes
src/components/     Layout, sections, brand, UI
src/lib/            Site config and content
public/             Images, videos, brand assets
scripts/            Brand/artwork helpers
```
