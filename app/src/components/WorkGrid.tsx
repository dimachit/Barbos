'use client'

import { useMemo, useState } from 'react'

import { ProjectCard, type CardData } from './ProjectCard'

export function WorkGrid({ projects, categories }: { projects: CardData[]; categories: { label: string; value: string }[] }) {
  const [active, setActive] = useState<string>('all')
  const present = categories.filter((c) => projects.some((p) => p.category === c.value))
  const shown = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active, projects],
  )

  return (
    <>
      {present.length > 1 && (
        <div className="filters" role="toolbar" aria-label="Filter projects">
          {[{ label: 'All', value: 'all' }, ...present].map((c) => (
            <button key={c.value} type="button" className="chip" aria-pressed={active === c.value} onClick={() => setActive(c.value)}>
              {c.label}
            </button>
          ))}
        </div>
      )}
      {shown.length ? (
        <div className="grid">
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} p={p} priority={i < 3} />
          ))}
        </div>
      ) : (
        <p className="empty glass">No projects published yet. Add one in the Command Center.</p>
      )}
    </>
  )
}
