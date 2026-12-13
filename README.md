# Sonoscan Hospital Website

Website for Sonoscan Hospital, Malda. It shows the departments, services, doctors, gallery and patient stories, and lets a visitor book an appointment or a diagnostic test, and apply for a job.

## Stack

- TanStack Router (file based routes in `src/routes`)
- TanStack Query
- React 19 and TypeScript
- Tailwind CSS with shadcn/ui
- Zod for form validation

## Features

Each page is a folder in `src/features/` with `components/`, `context/`, `data/` and `index.tsx`:

- `home` — home page
- `about` — hospital profile
- `departments` — department list and detail page
- `services` — service list and detail page
- `doctors` — doctor list and search
- `appointment` — appointment request form
- `test-booking` — diagnostic test booking form
- `career` — job application form
- `gallery`, `faq`, `testimonials`, `contact`
- `search` — site search
- `terms`, `privacy`
- `errors` — 404 page

Page content lives in `public/data/*.json`. Shared data and lookup helpers are in `src/data/hospital.ts`.

## SEO

Page titles, descriptions and canonical links are in `src/lib/seo.ts`. The sitemap is `public/sitemap.xml` and is rebuilt by `npm run sitemap`.

## Run

```bash
npm install
npm run dev
```
