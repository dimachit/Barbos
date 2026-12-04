/**
 * Seeds a fresh database so the site has something to show.
 *   SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD='long-password' pnpm seed
 * Safe to re-run: skips anything that already exists. All projects and
 * packages it creates are titled as SAMPLE so nobody mistakes them for real work.
 */
import { getPayload } from 'payload'
import sharp from 'sharp'

import config from './payload.config'

const COVERS: Record<string, [string, string]> = {
  wedding: ['#5a2018', '#141018'],
  brand: ['#0f3e39', '#10131a'],
  commercial: ['#4a1d14', '#0e2a28'],
  'music-video': ['#3a1440', '#10131a'],
  event: ['#203040', '#120d1c'],
  photo: ['#2e2e36', '#0d0f14'],
}

const cover = (a: string, b: string) =>
  sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="l" cx=".75" cy=".3" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#g)"/><rect width="1600" height="1000" fill="url(#l)"/></svg>`,
    ),
  )
    .jpeg({ quality: 85 })
    .toBuffer()

const SAMPLES = [
  { title: 'Harbor Lights', category: 'brand', client: 'Sample client', year: 2026, featured: true },
  { title: 'Maya & Theo', category: 'wedding', client: 'Sample couple', year: 2026, featured: true },
  { title: 'Run Club', category: 'commercial', client: 'Sample brand', year: 2025, featured: true },
  { title: 'Night Shift', category: 'music-video', client: 'Sample artist', year: 2025, featured: true },
  { title: 'Founders Summit', category: 'event', client: 'Sample org', year: 2025, featured: false },
  { title: 'Desert Stills', category: 'photo', client: null, year: 2024, featured: true },
] as const

const PACKAGES = [
  { name: 'Wedding film (sample)', startingPrice: 3500, turnaround: '6–8 weeks', description: 'Full-day coverage with a cinematic highlight film.', includes: ['8 hours coverage', '5-minute highlight film', 'Full ceremony edit'] },
  { name: 'Brand film (sample)', startingPrice: 5000, turnaround: '3–4 weeks', description: 'A short film that tells who you are and why it matters.', includes: ['Creative concept', '1 shoot day', '90-second film + 3 social cuts'] },
  { name: 'Event recap (sample)', startingPrice: 1800, turnaround: '1–2 weeks', description: 'Fast-turnaround highlight of your event.', includes: ['Up to 6 hours', '2-minute recap', 'Next-day teaser'] },
]

async function run() {
  const payload = await getPayload({ config: await config })

  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  const users = await payload.count({ collection: 'users' })
  if (users.totalDocs === 0) {
    if (!email || !password || password.length < 12) {
      throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD (12+ chars) to create the first admin.')
    }
    await payload.create({ collection: 'users', data: { email, password, name: 'Admin', roles: ['admin'] } })
    payload.logger.info(`Created admin ${email}`)
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      studioName: 'Studio',
      heroHeading: 'Stories, shot like cinema.',
      heroSubheading: 'Weddings, brands and music, filmed with a feature-film eye. (Sample text: edit it in the Command Center.)',
      ctaLabel: 'Book a call',
      email: 'hello@example.com',
      location: 'Sample City, TX',
    },
  })

  if ((await payload.count({ collection: 'services' })).totalDocs === 0) {
    for (const [i, p] of PACKAGES.entries()) {
      await payload.create({ collection: 'services', data: { ...p, includes: p.includes.map((item) => ({ item })), order: i } })
    }
  }

  if ((await payload.count({ collection: 'projects' })).totalDocs === 0) {
    for (const [i, s] of SAMPLES.entries()) {
      const [a, b] = COVERS[s.category]
      const data = await cover(a, b)
      const img = await payload.create({
        collection: 'media',
        data: { alt: `${s.title} cover (sample placeholder)` },
        file: { data, mimetype: 'image/jpeg', name: `sample-${i}.jpg`, size: data.length },
      })
      await payload.create({
        collection: 'projects',
        data: {
          title: `${s.title} (sample)`,
          category: s.category,
          client: s.client,
          year: s.year,
          featured: s.featured,
          order: i * 10,
          summary: 'Placeholder project. Replace with real work in the Command Center.',
          cover: img.id,
          role: 'Director, DP, Editor',
          credits: [{ role: 'Director', name: 'Sample Name' }],
          _status: 'published',
        },
      })
    }
  }

  payload.logger.info('Seed complete.')
  process.exit(0)
}

// `payload run` exits once the module finishes evaluating, so await at top level.
try {
  await run()
} catch (err) {
  console.error(err)
  process.exit(1)
}
