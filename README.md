# 804 Tax & Accounting

Marketing site for [804 Tax & Accounting Inc.](https://804tax.ca) — personal tax, corporate T2, GST/HST, payroll, and bookkeeping in Toronto and the GTA.

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run test:calculators` | Tax calculator unit checks |

## Configuration

Business details, services, locations, articles, and tools live in `src/config/` and `src/content/`. Do not hardcode phone numbers, emails, or addresses in components.

Copy `.env.example` for optional Resend email and analytics IDs. The consultation form logs to the server when `RESEND_API_KEY` is unset.
