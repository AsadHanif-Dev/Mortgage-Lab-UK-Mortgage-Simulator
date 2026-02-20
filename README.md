# UK Mortgage Affordability & Overpayment Simulator

Production-ready full‑stack web app built with Next.js, TypeScript, Prisma, PostgreSQL, Tailwind, Chart.js, and Zod.

## Architecture
- **Next.js (Pages Router)** for UI and API routes.
- **Node.js API routes** for calculations and history.
- **Prisma + PostgreSQL** for persistence.
- **Tailwind CSS** for UI styling.
- **Chart.js** for interactive charts.
- **Zod** for request validation.

## Folder Structure
- `prisma/` — Prisma schema and seed scripts
- `src/lib/` — mortgage logic and Prisma client
- `src/pages/` — pages and API routes
- `src/components/` — UI components and charts
- `src/styles/` — Tailwind global styles

## Database
Prisma schema defines:
- `User`
- `Calculation`
- `AffordabilityRule` (default salary multiplier)

Seed: `prisma/seed.ts` and `prisma/seed.sql`

## Setup
1. Copy env vars:
   - `cp .env.example .env`
2. Install deps:
   - `npm install`
3. Generate Prisma client:
   - `npm run prisma:generate`
4. Run migrations:
   - `npm run prisma:migrate`
5. Seed rules:
   - `npm run prisma:seed`
6. Start dev server:
   - `npm run dev`

## Tests
- `npm run test`

## Notes
- History endpoint currently returns latest 50 calculations (no auth).
- Use `POST /api/calculate` to calculate and persist.
- Use `GET /api/history` to fetch history.
