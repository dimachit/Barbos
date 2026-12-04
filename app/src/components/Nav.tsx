import Link from 'next/link'

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
]

export function Nav({ studioName, ctaLabel }: { studioName: string; ctaLabel: string }) {
  return (
    <header className="nav-wrap">
      <nav className="nav glass blur" aria-label="Main">
        <Link href="/" className="brand">
          {studioName}
        </Link>
        <div className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
        <Link href="/contact" className="btn btn-red btn-sm">
          {ctaLabel}
        </Link>
      </nav>
    </header>
  )
}
