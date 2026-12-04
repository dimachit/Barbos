import type { Metadata } from 'next'

import { ContactForm } from '@/components/ContactForm'
import { Reveal } from '@/components/Reveal'
import { getSettings } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Book' }

export default async function ContactPage() {
  const s = await getSettings()
  return (
    <section className="band page-top">
      <div className="wrap contact">
        <Reveal>
          <h1>Let&apos;s make something</h1>
          <p className="lede">Tell us the what, when and where. We reply within one business day.</p>
          <div className="contact-direct">
            {s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}
            {s.phone && <a href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</a>}
            {s.location && <span className="muted">{s.location}</span>}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
