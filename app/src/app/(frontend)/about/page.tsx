import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'

import { Reveal } from '@/components/Reveal'
import { asMedia, imageUrl } from '@/lib/media'
import { getSettings } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'About' }

export default async function AboutPage() {
  const s = await getSettings()
  const headshot = imageUrl(s.headshot, 'card')

  return (
    <section className="band page-top">
      <div className="wrap about">
        <Reveal className="about-copy">
          <h1>{s.aboutHeading || 'About'}</h1>
          {s.bio ? (
            <div className="prose">
              <RichText data={s.bio} />
            </div>
          ) : (
            <p className="muted">Add a bio in Command Center → Site settings → About.</p>
          )}
          {!!s.gear?.length && (
            <div className="panel glass">
              <h2>Kit</h2>
              <ul className="gear">
                {s.gear.map((g) => (
                  <li key={g.id || g.item}>{g.item}</li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
        <Reveal delay={0.1} className="about-photo glass">
          {headshot ? <img src={headshot} alt={asMedia(s.headshot)?.alt || ''} /> : <div className="reel-fallback" />}
        </Reveal>
      </div>
    </section>
  )
}
