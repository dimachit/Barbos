'use server'

import { headers } from 'next/headers'

import { PROJECT_CATEGORIES } from '@/lib/categories'
import { getPayloadClient } from '@/lib/payload'

export type InquiryState = { ok: boolean; message: string; errors?: Record<string, string> }

const TYPES = new Set<string>([...PROJECT_CATEGORIES.map((c) => c.value), 'other'])
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Small in-memory limiter: one home server, one process, good enough to stop a bored bot.
const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

const limited = (ip: string) => {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? '').trim().slice(0, max)

export async function submitInquiry(_prev: InquiryState, fd: FormData): Promise<InquiryState> {
  // Honeypot: real people never see or fill this field.
  if (text(fd, 'website', 200)) return { ok: true, message: 'Thanks! We will be in touch shortly.' }

  const h = await headers()
  const ip = h.get('cf-connecting-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (limited(ip)) return { ok: false, message: 'Too many messages from this connection. Please try again later.' }

  const data = {
    name: text(fd, 'name', 120),
    email: text(fd, 'email', 200),
    phone: text(fd, 'phone', 40),
    projectType: text(fd, 'projectType', 40),
    eventDate: text(fd, 'eventDate', 10),
    location: text(fd, 'location', 160),
    budget: text(fd, 'budget', 60),
    message: text(fd, 'message', 4000),
  }

  const errors: Record<string, string> = {}
  if (!data.name) errors.name = 'Please tell us your name.'
  if (!EMAIL.test(data.email)) errors.email = 'Please enter a valid email.'
  if (data.message.length < 10) errors.message = 'A few more details, please.'
  if (data.projectType && !TYPES.has(data.projectType)) errors.projectType = 'Pick a project type.'
  if (data.eventDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.eventDate)) errors.eventDate = 'Use the date picker.'
  if (Object.keys(errors).length) return { ok: false, message: 'Please fix the highlighted fields.', errors }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'inquiries',
      overrideAccess: true,
      data: {
        ...data,
        projectType: (data.projectType || undefined) as never,
        eventDate: data.eventDate ? `${data.eventDate}T12:00:00.000Z` : undefined,
        status: 'new',
      },
    })
  } catch (err) {
    console.error('Inquiry save failed', err)
    return { ok: false, message: 'Something went wrong on our side. Please email us directly.' }
  }

  return { ok: true, message: 'Thanks! Your message is in. Expect a reply within one business day.' }
}
