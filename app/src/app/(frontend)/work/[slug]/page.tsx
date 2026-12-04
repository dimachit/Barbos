import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { Reveal } from '@/components/Reveal'
import { VideoPlayer } from '@/components/VideoPlayer'
import { categoryLabel } from '@/lib/categories'
import { asMedia, imageUrl, videoSource } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const getProject = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const { isEnabled: draft } = await draftMode()
  const res = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
    draft,
  })
  return res.docs[0] || null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug)
  if (!p) return {}
  const cover = imageUrl(p.cover, 'card')
  return { title: p.title, description: p.summary || undefined, openGraph: cover ? { images: [cover] } : undefined }
}

export default async function ProjectPage({ params }: Props) {
  const p = await getProject((await params).slug)
  if (!p) notFound()

  const film = videoSource(p.film)
  const cover = imageUrl(p.cover, 'hero')
  const meta = [categoryLabel(p.category), p.client, p.year, p.role].filter(Boolean)

  // Next project in the same order the Work page uses.
  const payload = await getPayloadClient()
  const next = await payload.find({
    collection: 'projects',
    where: { order: { greater_than: p.order ?? 0 } },
    sort: 'order',
    limit: 1,
    depth: 0,
  })

  return (
    <article className="band page-top">
      <div className="wrap">
        <Reveal>
          <p className="muted">{meta.join(' · ')}</p>
          <h1>{p.title}</h1>
          {p.summary && <p className="lede">{p.summary}</p>}
        </Reveal>

        <Reveal className="film glass">
          {film && (film.file || film.hls) ? (
            <VideoPlayer source={{ ...film, poster: film.poster || cover }} label={p.title} className="film-video" />
          ) : cover ? (
            <img src={cover} alt={asMedia(p.cover)?.alt || ''} />
          ) : null}
        </Reveal>

        {(p.story || p.credits?.length) && (
          <div className="story">
            {p.story && (
              <Reveal className="prose">
                <RichText data={p.story} />
              </Reveal>
            )}
            {!!p.credits?.length && (
              <Reveal className="panel glass credits">
                <h2>Credits</h2>
                <dl>
                  {p.credits.map((c) => (
                    <div key={c.id || `${c.role}-${c.name}`}>
                      <dt>{c.role}</dt>
                      <dd>{c.name}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>
        )}

        {!!p.gallery?.length && (
          <section aria-label="Stills" className="stills">
            {p.gallery.map((g, i) => {
              const m = asMedia(g.image)
              const src = imageUrl(g.image, 'card')
              return src ? (
                <Reveal key={g.id || i} delay={(i % 3) * 0.06}>
                  <img src={src} alt={m?.alt || ''} loading="lazy" decoding="async" />
                </Reveal>
              ) : null
            })}
          </section>
        )}

        <nav className="next-row" aria-label="More work">
          <Link href="/work" className="btn btn-glass">
            ← All work
          </Link>
          {next.docs[0]?.slug && (
            <Link href={`/work/${next.docs[0].slug}`} className="btn btn-glass">
              Next: {next.docs[0].title} →
            </Link>
          )}
        </nav>
      </div>
    </article>
  )
}
