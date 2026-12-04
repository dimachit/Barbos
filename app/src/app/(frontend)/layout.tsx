import type { Metadata } from 'next'
import { Inter, Syne } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Nav } from '@/components/Nav'
import { SmoothScroll } from '@/components/SmoothScroll'
import { getSettings } from '@/lib/payload'

import './styles.css'

const display = Syne({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' })
const body = Inter({ subsets: ['latin'], variable: '--font-body' })

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return {
    title: { default: s.studioName, template: `%s · ${s.studioName}` },
    description: s.seoDescription || undefined,
    metadataBase: process.env.NEXT_PUBLIC_SERVER_URL ? new URL(process.env.NEXT_PUBLIC_SERVER_URL) : undefined,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings()
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="glow" aria-hidden="true" />
        <SmoothScroll />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav studioName={s.studioName} ctaLabel={s.ctaLabel || 'Book a call'} />
        <main id="main">{children}</main>
        <Footer s={s} />
      </body>
    </html>
  )
}
