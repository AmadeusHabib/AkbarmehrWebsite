# Mohammadreza Akbarmehr Portfolio

A database-backed personal portfolio for composer, researcher, and music educator Mohammadreza Akbarmehr. Built with Next.js App Router, TypeScript, Tailwind CSS, Prisma, SQLite for local development, and a PostgreSQL production schema for Vercel.

## Public structure

- Home
- About
- Portfolio (compositions plus concise teaching, publications/notation, and awards)
- Contact
- Protected admin at `/admin`

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template:

   ```bash
   cp .env.example .env
   ```

3. Set a real admin email, a long unique password, and a 32+ character `AUTH_SECRET`.

4. Generate Prisma Client and create the local SQLite database:

   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. Seed the default biography, works, teaching abilities, and experience:

   ```bash
   npm run db:seed
   ```

6. Start the site:

   ```bash
   npm run dev
   ```

Open `http://localhost:3000`. Admin login is at `http://localhost:3000/admin/login`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Local: `file:./dev.db`. Production: PostgreSQL connection URL. |
| `ADMIN_EMAIL` | Admin login email. |
| `ADMIN_PASSWORD` | Admin login password; use a long unique value. |
| `AUTH_SECRET` | HMAC session signing secret, at least 32 random characters. |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used by metadata. |

Generate a secret with `openssl rand -base64 32`.

## Database structure

- `prisma/schema.prisma` is the SQLite development schema.
- `prisma/schema.postgresql.prisma` contains the equivalent PostgreSQL production schema.
- `npm run build:vercel` pushes the PostgreSQL schema, generates Prisma Client from it, then builds Next.js.

For a mature production workflow, replace `prisma db push` in `build:vercel` with reviewed PostgreSQL migrations and `prisma migrate deploy`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Build Mohammadreza Akbarmehr portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Do not commit `.env` or a local database; both are ignored.

## Deploy to Vercel

1. Create a managed PostgreSQL database (for example Neon, Supabase, or another Vercel Marketplace provider).
2. Import the GitHub repository into Vercel.
3. Add `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL` in Project Settings → Environment Variables.
4. Keep the build command from `vercel.json`: `npm run build:vercel`.
5. Deploy. The first build creates the PostgreSQL tables through `prisma db push`.
6. Seed production once from a trusted machine using the production schema:

   ```bash
   DATABASE_URL="your-postgresql-url" npx prisma generate --schema prisma/schema.postgresql.prisma
   DATABASE_URL="your-postgresql-url" npx tsx prisma/seed.ts
   ```

   The seed is idempotent for site content and portfolio items.

## Content management

The admin can update public copy and contact details; create, edit, feature, publish, and delete portfolio items; manage teaching entries, awards, and publications/notation work; and read, mark, or delete saved contact messages.

## Current limitations and next steps

- Contact submissions are saved to the database but do not send email. Add Resend or Nodemailer in `submitContact` when ready.
- Portfolio media uses URL fields. A future release can add Vercel Blob or Cloudinary uploads.
- Admin access supports one environment-configured owner account. Add a user table and password reset flow if multiple editors are needed.
- The first Vercel setup uses `db push` for simplicity. Production teams should move to reviewed PostgreSQL migrations.
