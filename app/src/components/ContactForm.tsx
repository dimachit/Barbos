'use client'

import { useActionState } from 'react'

import { submitInquiry, type InquiryState } from '@/app/(frontend)/contact/actions'
import { PROJECT_CATEGORIES } from '@/lib/categories'

const initial: InquiryState = { ok: false, message: '' }

export function ContactForm() {
  const [state, action, pending] = useActionState(submitInquiry, initial)
  const err = state.errors || {}

  if (state.ok) {
    return (
      <div className="form glass done" role="status">
        <h2>Message received</h2>
        <p>{state.message}</p>
      </div>
    )
  }

  const field = (id: string, label: string, input: React.ReactNode) => (
    <div className={`field${err[id] ? ' invalid' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {input}
      {err[id] && (
        <span className="field-error" id={`${id}-err`}>
          {err[id]}
        </span>
      )}
    </div>
  )
  const aria = (id: string) => (err[id] ? { 'aria-invalid': true, 'aria-describedby': `${id}-err` } : {})

  return (
    <form action={action} className="form glass" noValidate>
      <div className="form-row">
        {field('name', 'Name *', <input id="name" name="name" autoComplete="name" required {...aria('name')} />)}
        {field('email', 'Email *', <input id="email" name="email" type="email" autoComplete="email" required {...aria('email')} />)}
      </div>
      <div className="form-row">
        {field('phone', 'Phone', <input id="phone" name="phone" type="tel" autoComplete="tel" />)}
        {field(
          'projectType',
          'Project type',
          <select id="projectType" name="projectType" defaultValue="" {...aria('projectType')}>
            <option value="">Choose one</option>
            {PROJECT_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
            <option value="other">Other</option>
          </select>,
        )}
      </div>
      <div className="form-row">
        {field('eventDate', 'Date', <input id="eventDate" name="eventDate" type="date" {...aria('eventDate')} />)}
        {field('location', 'Location', <input id="location" name="location" />)}
      </div>
      {field('budget', 'Budget', <input id="budget" name="budget" placeholder="e.g. $3,000–5,000" />)}
      {field('message', 'Tell us about it *', <textarea id="message" name="message" rows={5} required {...aria('message')} />)}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.message && (
        <p className="form-msg" role="alert">
          {state.message}
        </p>
      )}
      <button className="btn btn-red" type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send inquiry'}
      </button>
    </form>
  )
}
