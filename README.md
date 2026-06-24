# Mohammadreza Akbarmehr Portfolio

A database-backed personal portfolio for composer, researcher, and music educator Mohammadreza Akbarmehr. Built with Next.js App Router, TypeScript, Tailwind CSS, Prisma, and PostgreSQL. The project is prepared for GitHub-based Vercel deployment with Neon.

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

4. Set `DATABASE_URL` to a Neon PostgreSQL connection string. Local SQLite is no longer used.

5. Generate Prisma Client and apply the PostgreSQL migrations:

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

6. Seed the default biography, works, teaching abilities, and experience:

   ```bash
   npm run db:seed
   ```

7. Start the site:

   ```bash
   npm run dev
   ```

Open `http://localhost:3000`. Admin login is at `http://localhost:3000/admin/login`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon PostgreSQL connection URL. Keep it server-only. |
| `ADMIN_EMAIL` | Admin login email. |
| `ADMIN_PASSWORD` | Admin login password; use a long unique value. |
| `AUTH_SECRET` | HMAC session signing secret, at least 32 random characters. |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used by metadata. |

Generate a secret with `openssl rand -base64 32`.

## Database structure

- `prisma/schema.prisma` is the authoritative PostgreSQL schema.
- `prisma/migrations` contains the active PostgreSQL migration history.
- `prisma/migrations-sqlite` archives the former SQLite baseline and is not applied by Prisma.
- `npm run build:vercel` generates Prisma Client, applies pending migrations with `prisma migrate deploy`, and builds Next.js.

The required models are `SiteContent`, `PortfolioItem`, `TeachingItem`, `Award`, `PublicationItem`, and `ContactMessage`.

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

## Production Deployment with Vercel and Neon

1. Create a Neon PostgreSQL project and production branch.
2. Copy the Neon connection string. It must use `sslmode=require`.
3. Keep the connection string in a local ignored `.env` file. Never commit `.env`, `.env.local`, or any real credentials.
4. Generate Prisma Client, deploy migrations, and seed from a trusted machine:

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   npm run db:seed
   ```

   The seed is idempotent for site content and portfolio items and only creates teaching defaults when the table is empty.

5. Import [the GitHub repository](https://github.com/AmadeusHabib/AkbarmehrWebsite) into Vercel.
6. In Vercel Project Settings → Environment Variables, add:

   ```text
   DATABASE_URL
   ADMIN_EMAIL
   ADMIN_PASSWORD
   AUTH_SECRET
   NEXT_PUBLIC_SITE_URL
   ```

   Use a long unique admin password and generate `AUTH_SECRET` with `openssl rand -base64 48`. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS production domain. Do not prefix secrets with `NEXT_PUBLIC_`.

7. Keep the build command from `vercel.json`: `npm run build:vercel`.
8. Deploy from the `main` branch. Subsequent pushes to GitHub trigger new Vercel deployments automatically.

For preview deployments, use a separate Neon branch and a preview-scoped `DATABASE_URL` instead of sharing the production database.

## Content management

The admin can update public copy and contact details; create, edit, feature, publish, and delete portfolio items; manage teaching entries, awards, and publications/notation work; and read, mark, or delete saved contact messages.

## Current limitations and next steps

- Contact submissions are saved to the database but do not send email. Add Resend or Nodemailer in `submitContact` when ready.
- Portfolio media uses URL fields. A future release can add Vercel Blob or Cloudinary uploads.
- Admin access supports one environment-configured owner account. Add a user table and password reset flow if multiple editors are needed.
- PostgreSQL is required for both local integration testing and production; the former SQLite database is no longer used.
