'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/samochody', label: 'Samochody' },
  { href: '/o-nas', label: 'O nas' },
  { href: '/blog', label: 'Blog' },
  { href: '/kariera', label: 'Kariera' },
  { href: '/kontakt', label: 'Kontakt' },
]

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-brand">AUTO</span> KOMIS
        </Link>
        <button
          className="rounded border px-3 py-1 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          ☰
        </button>
        <nav className="hidden gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-semibold ${pathname.startsWith(l.href) ? 'text-brand' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 border-t px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-semibold">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
