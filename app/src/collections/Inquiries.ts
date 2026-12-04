import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'
import { PROJECT_CATEGORIES } from '../lib/categories'

/**
 * Leads from the contact form. Nobody can create these through the public API:
 * the site's server action validates the form and writes with overrideAccess.
 * This collection becomes the "Inquiry" column of the Phase 2 pipeline.
 */
export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    group: 'Clients',
    useAsTitle: 'name',
    defaultColumns: ['name', 'projectType', 'eventDate', 'status', 'createdAt'],
  },
  defaultSort: '-createdAt',
  access: { read: loggedIn, create: () => false, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Proposal sent', value: 'proposal' },
        { label: 'Booked', value: 'booked' },
        { label: 'Lost', value: 'lost' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
        { name: 'phone', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'projectType', type: 'select', options: [...PROJECT_CATEGORIES, { label: 'Other', value: 'other' }] },
        { name: 'eventDate', type: 'date' },
        { name: 'location', type: 'text' },
        { name: 'budget', type: 'text' },
      ],
    },
    { name: 'message', type: 'textarea', required: true },
    { name: 'notes', type: 'textarea', admin: { description: 'Private studio notes.' } },
  ],
}
