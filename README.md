# Prayas App

A single Next.js 16 App Router application with TypeScript, Tailwind CSS v4, shadcn/ui, Zod and Prisma 7 for PostgreSQL.

## Local setup

Use Node.js 24 and npm.

```sh
npm ci
npx prisma generate
npm run dev
```

Open http://localhost:3000. The shell and production build work without a database.

For example notes, copy `.env.example` to `.env`, set DATABASE_URL to a local PostgreSQL database and run:

```sh
npx prisma migrate dev
npx prisma db seed
```

Restart the dev server and open **Dashboard → Example notes**. Volunteers can read. Secretaries and managers can also create notes. Mock sessions are disabled in production.

```sh
npm run lint
npm run typecheck
npm run build
```

## Folder map

- `src/app` — layouts, pages, API routes and manifest
- `src/features` — feature modules and the _example-notes reference
- `src/components` — navigation, shared views and UI primitives
- `src/lib` — authentication, database access and response helpers
- `prisma` — schema, migrations and synthetic seed
- `public/icons` — app icons
