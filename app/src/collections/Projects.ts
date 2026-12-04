import type { CollectionConfig } from 'payload'

import { loggedIn, publishedOrLoggedIn } from '../access'
import { PROJECT_CATEGORIES } from '../lib/categories'
import { slugify } from '../lib/slugify'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    group: 'Portfolio',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'featured', '_status'],
    preview: (doc) => (doc?.slug ? `/next/preview?path=${encodeURIComponent(`/work/${doc.slug}`)}` : null),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: 'order',
  access: {
    read: publishedOrLoggedIn,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Web address. Made from the title if left empty.' },
      hooks: {
        beforeValidate: [
          ({ value, siblingData }) => slugify(String(value || siblingData?.title || '')),
        ],
      },
    },
    {
      type: 'row',
      fields: [
        { name: 'category', type: 'select', required: true, options: [...PROJECT_CATEGORIES] },
        { name: 'year', type: 'number', min: 1990, max: 2100 },
        { name: 'client', type: 'text' },
      ],
    },
    { name: 'summary', type: 'textarea', maxLength: 240, admin: { description: 'One or two lines for cards and Google.' } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Media',
          fields: [
            { name: 'film', type: 'upload', relationTo: 'videos', admin: { description: 'The main film. Leave empty for a photo-only project.' } },
            { name: 'preview', type: 'upload', relationTo: 'videos', admin: { description: 'Optional 3–6 s silent loop that plays on hover.' } },
            { name: 'cover', type: 'upload', relationTo: 'media', required: true },
            {
              name: 'gallery',
              type: 'array',
              labels: { singular: 'Still', plural: 'Stills' },
              fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
            },
          ],
        },
        {
          label: 'Story & credits',
          fields: [
            { name: 'story', type: 'richText' },
            { name: 'role', type: 'text', admin: { description: 'e.g. Director, DP, Editor' } },
            {
              name: 'credits',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'role', type: 'text', required: true },
                    { name: 'name', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', description: 'Show on the home page.' } },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar', description: 'Lower shows first.' } },
  ],
}
