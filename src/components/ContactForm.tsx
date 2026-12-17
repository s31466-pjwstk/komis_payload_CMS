'use client'

import { useState } from 'react'
import { ArrowRightIcon } from './icons'

const field =
  'mt-2 w-full rounded-md border border-gray-400 bg-white px-3 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    setStatus('sending')
    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderName: fd.get('senderName'),
          email: fd.get('email'),
          phone: fd.get('phone') || undefined,
          message: fd.get('message'),
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="rounded-lg bg-green-50 p-6 font-semibold">
        Dziękujemy! Wiadomość została wysłana. Odezwiemy się w ciągu 1 dnia roboczego.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block text-sm font-semibold">
        Twoje imię
        <input name="senderName" required autoComplete="name" className={`${field} h-[50px]`} />
      </label>
      <label className="block text-sm font-semibold">
        Twój email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={`${field} h-[50px]`}
        />
      </label>
      <label className="block text-sm font-semibold">
        Twój telefon
        <input name="phone" type="tel" autoComplete="tel" className={`${field} h-[50px]`} />
      </label>
      <label className="block text-sm font-semibold">
        Twoja wiadomość
        <textarea name="message" required rows={6} className={`${field} min-h-[170px] py-3`} />
      </label>
      {status === 'error' && (
        <p role="alert" className="text-sm font-semibold text-red-600">
          Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex h-[54px] w-full items-center justify-center gap-2 rounded-md bg-brand text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
      >
        {status === 'sending' ? 'Wysyłanie…' : 'Wyślij wiadomość'}
        <ArrowRightIcon className="size-4" />
      </button>
    </form>
  )
}
