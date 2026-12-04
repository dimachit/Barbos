import type { GlobalConfig } from 'payload'

import { loggedIn } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Site' },
  access: { read: () => true, update: loggedIn },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand',
          fields: [
            { name: 'studioName', type: 'text', required: true, defaultValue: 'Studio' },
            { name: 'logo', type: 'upload', relationTo: 'media' },
            { name: 'seoDescription', type: 'textarea', maxLength: 160 },
          ],
        },
        {
          label: 'Home page',
          fields: [
            { name: 'heroHeading', type: 'text', required: true, defaultValue: 'Stories, shot like cinema.' },
            { name: 'heroSubheading', type: 'textarea' },
            { name: 'showreel', type: 'upload', relationTo: 'videos', admin: { description: 'Plays muted behind the home page heading.' } },
            { name: 'ctaLabel', type: 'text', defaultValue: 'Book a call' },
          ],
        },
        {
          label: 'Contact',
          fields: [
            { name: 'email', type: 'email' },
            { name: 'phone', type: 'text' },
            { name: 'location', type: 'text' },
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    { name: 'url', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'About',
          fields: [
            { name: 'aboutHeading', type: 'text', defaultValue: 'Behind the camera' },
            { name: 'bio', type: 'richText' },
            { name: 'headshot', type: 'upload', relationTo: 'media' },
            { name: 'gear', type: 'array', fields: [{ name: 'item', type: 'text', required: true }] },
          ],
        },
      ],
    },
  ],
}
