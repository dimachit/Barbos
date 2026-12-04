import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Package', plural: 'Packages' },
  admin: { group: 'Site', useAsTitle: 'name', defaultColumns: ['name', 'startingPrice', 'order'] },
  defaultSort: 'order',
  access: { read: () => true, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'startingPrice', type: 'number', min: 0, admin: { description: 'USD. Shown as "from $X".' } },
        { name: 'turnaround', type: 'text', admin: { description: 'e.g. 4–6 weeks' } },
      ],
    },
    { name: 'description', type: 'textarea' },
    { name: 'includes', type: 'array', fields: [{ name: 'item', type: 'text', required: true }] },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
  ],
}
