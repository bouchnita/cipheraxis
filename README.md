# CipherAxis Security Website

Production-ready marketing site for authorized penetration testing and red team engagements. Built with Next.js App Router, Tailwind, Prisma, and secure form handling.

## Features
- Dark mode default with light mode toggle (`next-themes`)
- Responsive UI based on Stitch design exports (no CDN dependencies)
- Working contact + pricing estimator forms with server-side validation
- Prisma ORM with SQLite dev database and Postgres schema for production
- SMTP notifications with Nodemailer
- Basic rate limiting with optional Redis
- Basic Auth protected `/admin` view for leads and estimates
- SEO metadata, sitemap, robots, and 404

## Tech Stack
- Next.js (App Router) + TypeScript
- TailwindCSS (local config)
- `next-themes`, `react-hook-form`, `zod`
- Prisma ORM + SQLite/Postgres
- Nodemailer (SMTP)

## Getting Started

1) Install dependencies
```bash
npm install
```

2) Configure environment
```bash
cp .env.example .env
```

3) Initialize the database (SQLite dev)
```bash
npm run prisma:migrate
npm run prisma:generate
```

4) Run the dev server
```bash
npm run dev
```

Open http://localhost:3000

## Forms & Email
- Contact form POSTs to `/api/contact`
- Pricing estimator POSTs to `/api/estimate`
- Set `NOTIFY_EMAIL` to receive notifications
- Configure SMTP with `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

If SMTP is not configured, emails are skipped but form submissions are still stored.

## Admin Access
The `/admin` page is protected by HTTP Basic Auth.
Set:
```
ADMIN_USER=admin
ADMIN_PASS=change-me
```

## Production (Postgres)
Prisma uses SQLite by default for development. For production with Postgres:

1) Update `DATABASE_URL` to your Postgres connection string
2) Use the Postgres schema file when generating and migrating:
```bash
npx prisma generate --schema prisma/schema.postgres.prisma
npx prisma migrate deploy --schema prisma/schema.postgres.prisma
```

## Docker
### Build
```bash
docker build -t cipheraxis-security .
```

### Run (SQLite)
```bash
docker run --env-file .env -p 3000:3000 cipheraxis-security
```

### Docker Compose (with Postgres)
```bash
docker compose up --build
```

## Deployment Notes
- Update `NEXT_PUBLIC_SITE_URL` to your production domain
- Ensure SMTP is configured for notifications
- Run Prisma migrations before serving the app

## Commands
- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - lint

---
All security testing services are offered only with explicit written authorization and documented rules of engagement.
