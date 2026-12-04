import type { Project } from '@/payload-types'

import type { CardData } from '@/components/ProjectCard'

import { categoryLabel } from './categories'
import { asVideo, imageUrl } from './media'

export const toCard = (p: Project): CardData => ({
  slug: p.slug || String(p.id),
  title: p.title,
  category: p.category,
  categoryLabel: categoryLabel(p.category),
  year: p.year,
  client: p.client,
  cover: imageUrl(p.cover, 'card'),
  preview: asVideo(p.preview)?.url || null,
})
