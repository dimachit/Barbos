import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { getPayloadClient } from '@/lib/payload'

/** Signed-in studio users can preview unpublished drafts. */
export async function GET(req: Request) {
  const path = new URL(req.url).searchParams.get('path') || '/'
  if (!path.startsWith('/') || path.startsWith('//')) return new Response('Bad path', { status: 400 })

  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return new Response('Sign in to the studio first.', { status: 401 })

  ;(await draftMode()).enable()
  redirect(path)
}
