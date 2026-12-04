import type { Metadata } from 'next'

import { Reveal } from '@/components/Reveal'
import { WorkGrid } from '@/components/WorkGrid'
import { toCard } from '@/lib/cards'
import { PROJECT_CATEGORIES } from '@/lib/categories'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Work' }

export default async function WorkPage() {
  const payload = await getPayloadClient()
  const projects = await payload.find({ collection: 'projects', limit: 200, depth: 1, sort: 'order' })

  return (
    <section className="band page-top">
      <div className="wrap">
        <Reveal>
          <h1>Work</h1>
        </Reveal>
        <WorkGrid projects={projects.docs.map(toCard)} categories={[...PROJECT_CATEGORIES]} />
      </div>
    </section>
  )
}
