# Barbos: videographer site + Command Center

One self-hosted app: a cinematic public portfolio and a private Command Center
(`/studio`) where the studio manages work, packages, site text and client inquiries.

- `app/`: Next.js 16 + Payload CMS 3 + PostgreSQL
- `docker-compose.yml`: database, app, Cloudflare Tunnel for the home server
- `docs/blueprint.html`: the plan (stack, phases, what we need from the client)

## What works today (Phase 1 foundation)

| Area | Status |
| --- | --- |
| Public pages: Home (showreel hero), Work (filterable grid, hover previews), Project, Services, About, Contact | Done |
| Command Center at `/studio`: Projects (drafts, preview, versions), Videos, Images, Packages, Inquiries, Site settings, Users | Done |
| Contact form → Inquiry in the Command Center (validated server-side, honeypot, rate limit) | Done |
| Roles: admin / editor, no public sign-up, login lockout after 5 tries | Done |
| Glass design system, smooth scroll, reveal + tilt motion, reduced-motion respected | Done |
| Production image, auto DB migrations on boot, Cloudflare Tunnel | Done, not yet run on the real box |
| FFmpeg → HLS → Cloudflare R2 encoder, backups, email | Next |

## Quick preview on any computer (npm only)

Needs only Node.js 22 or newer (https://nodejs.org, LTS). No database to install:
the preview keeps everything in one file, `app/local.db`.

```bash
cd app
```

```bash
npm install
```

```bash
npm run local
```

Open http://localhost:3000. The Command Center is at http://localhost:3000/studio;
the first run prints its login once. To start over, delete `app/local.db`.

## Local development (PostgreSQL, same as the server)

Needs Node 22+, pnpm and PostgreSQL 16.

```bash
cd app
pnpm install
```

Create `app/.env`:

```
DATABASE_URL=postgres://barbos:barbos@localhost:5432/barbos
PAYLOAD_SECRET=<openssl rand -hex 32>
```

```bash
SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD='a-long-password' pnpm seed
```

```bash
pnpm dev
```

Site on http://localhost:3000, Command Center on http://localhost:3000/studio.
Seeded projects and packages are marked "(sample)".

Tests: `pnpm test:int` (access control) and `pnpm test:e2e` (site + admin).

After changing a collection: `pnpm generate:types`, then
`pnpm payload migrate:create <name>` and commit the migration.

## Deploying on the home server

1. Install Docker.
2. In Cloudflare: add the domain, then Zero Trust → Networks → Tunnels → create a
   tunnel, copy its token, and add a public hostname `yourdomain.com → http://app:3000`.
3. On the server:

```bash
git clone <repo> barbos && cd barbos
```

```bash
cp .env.example .env
```

Fill in `.env` (the file explains each value), then:

```bash
docker compose up -d --build
```

4. Open `https://yourdomain.com/studio` and create the first admin account
   (only possible while there are no users).

No ports are opened on the router; the tunnel connects outward.

Video note: Cloudflare's terms limit serving video through the tunnel on free
plans, so the encoder (next step) puts streams in Cloudflare R2. Until then,
keep uploaded clips short.
