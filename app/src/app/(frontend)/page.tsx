import Link from 'next/link'

import { Reveal } from '@/components/Reveal'
import { VideoPlayer } from '@/components/VideoPlayer'
import { WorkGrid } from '@/components/WorkGrid'
import { toCard } from '@/lib/cards'
import { PROJECT_CATEGORIES } from '@/lib/categories'
import { videoSource } from '@/lib/media'
import { getPayloadClient, getSettings } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [s, payload] = await Promise.all([getSettings(), getPayloadClient()])
  const [featured, services] = await Promise.all([
    payload.find({ collection: 'projects', where: { featured: { equals: true } }, limit: 6, depth: 1, sort: 'order' }),
    payload.find({ collection: 'services', limit: 3, sort: 'order' }),
  ])
  const reel = videoSource(s.showreel)

  return (
    <>
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          {reel?.file || reel?.hls ? <VideoPlayer source={reel} ambient className="hero-video" /> : <div className="reel-fallback" />}
          <div className="hero-shade" />
        </div>
        <div className="hero-copy wrap">
          <Reveal>
            <h1>{s.heroHeading}</h1>
          </Reveal>
          {s.heroSubheading && (
            <Reveal delay={0.1}>
              <p className="lede">{s.heroSubheading}</p>
            </Reveal>
          )}
          <Reveal delay={0.2} className="hero-ctas">
            <Link href="/work" className="btn btn-red">
              See the work
            </Link>
            <Link href="/contact" className="btn btn-glass">
              {s.ctaLabel || 'Book a call'}
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal className="section-head">
            <h2>Selected work</h2>
            <Link href="/work" className="link-arrow">
              All projects →
            </Link>
          </Reveal>
          <WorkGrid projects={featured.docs.map(toCard)} categories={[...PROJECT_CATEGORIES]} />
        </div>
      </section>

      {services.docs.length > 0 && (
        <section className="band">
          <div className="wrap">
            <Reveal className="section-head">
              <h2>Ways to work together</h2>
              <Link href="/services" className="link-arrow">
                All packages →
              </Link>
            </Reveal>
            <div className="cols-3">
              {services.docs.map((x, i) => (
                <Reveal key={x.id} delay={i * 0.08} className="panel glass">
                  <h3>{x.name}</h3>
                  {x.startingPrice != null && <p className="price">from ${x.startingPrice.toLocaleString('en-US')}</p>}
                  {x.description && <p className="muted">{x.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <Reveal className="wrap cta glass">
          <h2>Got a date, a brand or a story?</h2>
          <Link href="/contact" className="btn btn-red">
            {s.ctaLabel || 'Book a call'}
          </Link>
        </Reveal>
      </section>
    </>
  )
}
