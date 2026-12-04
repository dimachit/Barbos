import type { Metadata } from 'next'
import Link from 'next/link'

import { Reveal } from '@/components/Reveal'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Services' }

export default async function ServicesPage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'services', limit: 50, sort: 'order' })

  return (
    <section className="band page-top">
      <div className="wrap">
        <Reveal>
          <h1>Services &amp; packages</h1>
          <p className="lede">Every project is quoted to fit. These are the usual starting points.</p>
        </Reveal>
        {docs.length ? (
          <div className="cols-3">
            {docs.map((x, i) => (
              <Reveal key={x.id} delay={i * 0.06} className="panel glass package">
                <h2>{x.name}</h2>
                {x.startingPrice != null && <p className="price">from ${x.startingPrice.toLocaleString('en-US')}</p>}
                {x.description && <p className="muted">{x.description}</p>}
                {!!x.includes?.length && (
                  <ul>
                    {x.includes.map((it) => (
                      <li key={it.id || it.item}>{it.item}</li>
                    ))}
                  </ul>
                )}
                {x.turnaround && <p className="small muted">Turnaround: {x.turnaround}</p>}
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="empty glass">Packages are coming soon.</p>
        )}
        <Reveal className="cta glass">
          <h2>Not sure which fits?</h2>
          <Link href="/contact" className="btn btn-red">
            Ask us
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
