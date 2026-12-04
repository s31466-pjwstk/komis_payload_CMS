'use client'

import { useState } from 'react'

const field = 'mt-1 w-full rounded-md border border-gray-300 px-3 py-2'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO (Wojtek): POST do /api/messages w Payload
    setSent(true)
  }

  if (sent) return <p className="rounded-lg bg-green-50 p-6 font-semibold">Dziękujemy! Wiadomość została wysłana.</p>

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm font-semibold">
        Twoje imię
        <input name="senderName" required className={field} />
      </label>
      <label className="block text-sm font-semibold">
        Twój email
        <input name="email" type="email" required className={field} />
      </label>
      <label className="block text-sm font-semibold">
        Twój telefon <span className="font-normal text-gray-500">(opcjonalnie)</span>
        <input name="phone" type="tel" className={field} />
      </label>
      <label className="block text-sm font-semibold">
        Twoja wiadomość
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button className="w-full rounded-md bg-ink py-3 font-semibold text-white">Wyślij wiadomość →</button>
    </form>
  )
}
