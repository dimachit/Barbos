import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'
import { uploadDir } from '../lib/uploads'

/**
 * Video uploads. The uploaded file is the playback source for now.
 * Next step (Phase 1, video pipeline): an FFmpeg worker on the home server
 * encodes each upload to HLS (1080/720/480), pushes it to Cloudflare R2 and
 * fills in `hlsUrl` + `status`. The site already prefers `hlsUrl` when set.
 */
export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: {
    group: 'Portfolio',
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  upload: {
    staticDir: uploadDir('videos'),
    mimeTypes: ['video/mp4', 'video/quicktime', 'video/webm'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'poster', type: 'upload', relationTo: 'media', admin: { description: 'Still shown before playback.' } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'uploaded',
      options: [
        { label: 'Uploaded', value: 'uploaded' },
        { label: 'Encoding', value: 'encoding' },
        { label: 'Ready to stream', value: 'ready' },
        { label: 'Encoding failed', value: 'failed' },
      ],
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'hlsUrl',
      label: 'Stream URL (HLS)',
      type: 'text',
      admin: { position: 'sidebar', readOnly: true, description: 'Filled in by the encoder.' },
    },
    { name: 'durationSeconds', type: 'number', admin: { position: 'sidebar', readOnly: true } },
  ],
}
