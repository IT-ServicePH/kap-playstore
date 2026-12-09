# KAP Playstore
Next.js 14 + Supabase, deployed on Vercel.

1. Supabase: create project, run `supabase/schema.sql` THEN `supabase/seed.sql` in the SQL editor to fill the homepage.
2. Push this folder to a new GitHub repo.
3. Vercel: Import the repo, then add Environment Variables (Settings > Environment Variables):
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`. Deploy.
4. Admin CMS: `/admin`, sign in with `ADMIN_PASSWORD`. Changing the env var and redeploying signs everyone out.

Security: the service-role key and admin password stay server-side only; the public site uses the anon key under row-level security (published rows, read-only).
