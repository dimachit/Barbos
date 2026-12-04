import { getPayload } from 'payload'
import { cache } from 'react'

import config from '@/payload.config'

export const getPayloadClient = cache(async () => getPayload({ config: await config }))

export const getSettings = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 2 })
})
