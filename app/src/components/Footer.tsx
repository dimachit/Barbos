import Link from 'next/link'

import type { SiteSetting } from '@/payload-types'

export function Footer({ s }: { s: SiteSetting }) {
  const year = new Date().getFullYear()
  return (
    <footer className="footer band">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{s.studioName}</p>
          {s.location && <p className="muted">{s.location}</p>}
        </div>
        <div className="footer-links">
          {s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}
          {s.phone && <a href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</a>}
          {(s.socials || []).map((x) => (
            <a key={x.id || x.url} href={x.url} rel="noopener noreferrer" target="_blank">
              {x.label}
            </a>
          ))}
        </div>
        <p className="muted small">
          © {year} {s.studioName} · <Link href="/studio">Studio login</Link>
        </p>
      </div>
    </footer>
  )
}
