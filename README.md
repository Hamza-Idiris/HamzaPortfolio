# Hamza Idiris Portfolio (stage 11)
Done: home, about, skills, experience, certificates, journal, contact and project pages; admin for projects, articles and messages; sitemap and robots; contact links (email, GitHub) and a GitHub repositories page.
Not yet: tests of the database rules and sign-in, which need a real Supabase project.

1. `npm install` (Node 20.9+)
2. Create a Supabase project. In SQL Editor run `supabase/migrations/0001_projects.sql`, then `supabase/seed.sql`.
3. Copy `.env.example` to `.env.local` and fill both values.
4. `npm run dev` (production: `npm run build && npm start`)

## Create your admin account
1. Run `0002_admin.sql`, then `0003_messages.sql`, `0004_content.sql`, `0005_settings.sql` `0006_storage.sql` `0007_media_fields.sql` and `0008_post_cover.sql`, from `supabase/migrations` in the SQL Editor.
2. In Supabase Authentication, turn off new user sign-ups, then add a user with your email and a strong password.
3. Run: `insert into public.admins select id from auth.users where email = 'YOUR_EMAIL';`
4. Sign in at `/login`.

## Contact details
Your email, GitHub username and LinkedIn link are edited in the admin panel under "Contact settings" (run `0005_settings.sql` first). The env values are only a fallback.

## Portrait and CV
After signing in, open "Profile and contact settings" and upload your portrait and CV. The portrait appears in the home page hero and the CV powers the "Download CV" button.

## Images in articles
In Admin, Articles: choose a cover image in the article form. To put an image inside the text, save the article, use "Add an image inside an article", then paste the line it gives you as its own paragraph. Only images uploaded this way are shown inside articles.

## Tests and checks
`npm test` runs the automated tests (file-type checks, article image rules, form validation). `npm run lint` runs ESLint and `npm run typecheck` runs TypeScript. These do not test the database rules (RLS) or sign-in: check those on your own Supabase project using the steps above.
