export const PROJECT_CATEGORIES = [
  { label: 'Wedding', value: 'wedding' },
  { label: 'Brand film', value: 'brand' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Music video', value: 'music-video' },
  { label: 'Event', value: 'event' },
  { label: 'Photo set', value: 'photo' },
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]['value']

export const categoryLabel = (value?: string | null): string =>
  PROJECT_CATEGORIES.find((c) => c.value === value)?.label ?? ''
