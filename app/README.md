# app

Next.js + Payload CMS. See the repository root README for setup and deployment.

- `src/collections`, `src/globals`: Command Center content types
- `src/access`: who can read and write what
- `src/app/(frontend)`: public site
- `src/app/(payload)`: Command Center at `/studio`
- `src/components`: glass UI, video player, motion
- `src/migrations`: database migrations, applied automatically in production
- `src/seed.ts`: sample content + first admin
