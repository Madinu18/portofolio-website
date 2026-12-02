# Portfolio Website

Personal portfolio website for Muhammad Adi Nurhidayat, built with Next.js
(App Router), React, and Tailwind CSS. It includes a small file-based CMS for
managing projects and homepage content.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The admin panel is available at
http://localhost:3000/admin.

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # lint
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values.

| Variable | Required | Description |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Production | Password for the admin panel. |
| `ADMIN_SECRET` | Production | Secret used to sign the admin session cookie. |
| `CONTENT_DIR` | Optional | Directory for `projects.json` and `site.json`. Defaults to `src/content`. |

In development the fallback password is `admin123` and the fallback secret is a
development-only value. When `NODE_ENV=production`, the admin panel and all
write APIs refuse to run unless both `ADMIN_PASSWORD` and `ADMIN_SECRET` are
set.

## Content and storage

Content is stored in JSON files:

- `src/content/projects.json`
- `src/content/site.json`

The admin API validates every write, writes the file atomically, and calls
`revalidatePath` so the public pages update without a rebuild. Public pages use
ISR with a 60 second safety net for edits made outside the admin panel.

The file store needs a writable filesystem. Serverless platforms with a
read-only bundle (for example Vercel) cannot persist writes; deploy on a
persistent server or set `CONTENT_DIR` to a writable volume, then seed that
directory with the two JSON files.

## Security notes

- Every write to `/api/projects` and `/api/site` requires an authenticated admin
  session. `GET` endpoints remain public so the site can read content.
- Admin sessions are HTTP-only, `SameSite=Lax` cookies, marked `Secure` in
  production, and expire after 8 hours.
- Login attempts are limited to 5 per client IP per 15 minutes. The counter is
  in memory, so it is per server instance and resets on restart.
- Use long, random values for `ADMIN_PASSWORD` and `ADMIN_SECRET` in production.
