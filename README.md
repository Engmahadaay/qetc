# QETC Student Service (Student Recruitment & Application Management)

Modern, responsive student application platform built with:

- React (Vite)
- Tailwind CSS
- Supabase (Auth, Database, Storage)

## Pages

- Home
- About
- Programs (+ program details)
- Universities (+ university details)
- Contact
- Apply Now (multi-step form)
- Dashboard (track application status)

## Getting started

```bash
npm install
npm run dev
```

## Supabase setup (recommended)

1. Create a Supabase project.
2. Copy `.env.example` to `.env` and set:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SUPABASE_STORAGE_BUCKET` (example: `documents`)
3. In Supabase SQL editor, run `supabase/schema.sql`.
4. Create a Storage bucket (default expected: `documents`).

If Supabase env vars aren’t set, the app runs in **demo mode** (local auth + local applications storage) so you can still use the UI.

## Notes

- The admin panel is separate and not included in this website.
- The “programs/universities catalog” is currently seeded from `src/data/catalog.ts` for fast UI iteration.
