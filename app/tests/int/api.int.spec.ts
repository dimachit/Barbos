import config from '@/payload.config'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

let payload: Payload

describe('Access control', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  it('anonymous visitors cannot create inquiries through the API', async () => {
    await expect(
      payload.create({
        collection: 'inquiries',
        overrideAccess: false,
        data: { name: 'Bot', email: 'bot@example.com', message: 'spam spam spam' },
      }),
    ).rejects.toThrow()
  })

  it('anonymous visitors cannot list inquiries or users', async () => {
    await expect(payload.find({ collection: 'inquiries', overrideAccess: false })).rejects.toThrow()
    await expect(payload.find({ collection: 'users', overrideAccess: false })).rejects.toThrow()
  })

  it('anonymous visitors only see published projects', async () => {
    const draft = await payload.create({
      collection: 'projects',
      draft: true,
      data: { title: 'Hidden draft test', category: 'brand', _status: 'draft' } as never,
    })
    try {
      const res = await payload.find({ collection: 'projects', overrideAccess: false, where: { id: { equals: draft.id } } })
      expect(res.totalDocs).toBe(0)
    } finally {
      await payload.delete({ collection: 'projects', id: draft.id })
    }
  })
})
