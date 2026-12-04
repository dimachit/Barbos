import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Inquiries } from './collections/Inquiries'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Users } from './collections/Users'
import { Videos } from './collections/Videos'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Checked at runtime only: the Docker build has no secrets, and shouldn't.
const isBuild = process.env.NEXT_PHASE === 'phase-production-build'
if (process.env.NODE_ENV === 'production' && !isBuild && (process.env.PAYLOAD_SECRET || '').length < 32) {
  throw new Error('PAYLOAD_SECRET must be set to a random string of at least 32 characters.')
}

const databaseUrl = process.env.DATABASE_URL || ''

// Local preview on a laptop uses a single SQLite file (DATABASE_URL=file:./local.db),
// so nothing else needs installing. The real server always runs PostgreSQL.
const db = databaseUrl.startsWith('file:')
  ? sqliteAdapter({ client: { url: databaseUrl } })
  : postgresAdapter({
      pool: { connectionString: databaseUrl },
      migrationDir: path.resolve(dirname, 'migrations'),
      // Production applies pending migrations on boot; dev pushes schema changes directly.
      prodMigrations: migrations,
    })

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Command Center' },
    theme: 'dark',
    importMap: { baseDir: path.resolve(dirname) },
  },
  routes: { admin: '/studio' },
  collections: [Projects, Videos, Media, Services, Inquiries, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db,
  upload: { limits: { fileSize: 4 * 1024 * 1024 * 1024 } },
  sharp,
})
