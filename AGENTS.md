# Prayas coding conventions

## Stack and checks
Use Next.js 16 App Router, TypeScript, Tailwind v4, shadcn/ui, Zod and Prisma 7 with PostgreSQL.
- Install with `npm ci` and generate the client with `npx prisma generate`.
- Run locally with `npm run dev`.
- Run `npm run lint`, `npm run typecheck` and `npm run build` before submitting.
- For approved schema changes use `npx prisma migrate dev`. Seed with `npx prisma db seed`.

## Boundaries
- Keep dependencies flowing from `src/app` → `src/features` → `src/components` → `src/lib`.
- Keep pages thin. Copy `src/features/_example-notes/` for schemas, queries, services and interactive UI.
- Access other features only via public queries.ts or explicitly exported entry points.
- Change `src/components/ui/`, `src/app/globals.css`, `src/lib/auth/` or `prisma/schema.prisma` only when explicitly tasked.
- Keep database calls inside request-time functions.

## API
- Every handler calls getCurrentSession() and enforces requireRole(). Check permissions again in services.
- Validate incoming data with Zod. Derive identity and role from the session.
- Use `src/lib/api-response.ts` for `{ data }` and `{ error: { code, message } }`. Keep internal errors private.

## Interface
- Reuse ui and shared components. Use semantic tokens only, without hardcoded hex values or ad hoc palettes.
- Default to Server Components. Reserve "use client" for interactive leaves.
- Stack cards below 768px and show tables from 768px. Use Drawer on mobile for modal content.
- Respect safe areas and bottom navigation. Use 44px minimum tap targets, text-base inputs and tabular-nums for metrics.
- Cover loading, empty and error states.

## Git and privacy
- Use feature branches and pull requests. Never push directly to main.
- Never commit .env, API keys or personal information about students or volunteers. Seed synthetic data only.
