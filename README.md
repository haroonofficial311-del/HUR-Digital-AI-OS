# HUR Digital Scripter

AI content creation and automation workspace. Next.js 14, TypeScript, Tailwind CSS.

## Status
- Stage 1 (foundation, design, dashboard, 14 working navigation routes): done
- Stage 2 (Supabase sign-in, database with row-level security, private storage bucket): code ready. Needs a Supabase project: run `supabase/migrations/0001_init.sql` and set the two `NEXT_PUBLIC_SUPABASE_*` variables.
- Stages 3 to 12: not started. Each module page states its stage and what it needs.

## Run
```
npm install
npm run dev
```
GitHub Actions (`.github/workflows/ci.yml`) runs typecheck, lint and build on every push.

## Rules
No fake data, no invented trends or analytics, no keys in the repo (see `.env.example`).
Paid services stay off unless explicitly approved.
