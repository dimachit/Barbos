import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'
import { uploadDir } from '../lib/uploads'

/** Stills: reference frames, behind-the-scenes, headshots, logos. */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images' },
  admin: { group: 'Portfolio' },
  access: {
    read: () => true,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  fields: [
    { name: 'alt', type: 'text', required: true, admin: { description: 'Describe the image for screen readers and Google.' } },
    { name: 'caption', type: 'text' },
  ],
  upload: {
    staticDir: uploadDir('media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 640 },
      { name: 'card', width: 1280 },
      { name: 'hero', width: 2400 },
    ],
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
}
