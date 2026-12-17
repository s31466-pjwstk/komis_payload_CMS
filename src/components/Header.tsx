'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { CloseIcon, MenuIcon } from './icons'
import { Logo } from './Logo'

const links = [
  { href: '/samochody', label: 'Samochody' },
  { href: '/blog', label: 'Blog' },
  { href: '/kariera', label: 'Kariera' },
  { href: '/kontakt', label: 'Kontakt' },
]

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="container-page flex h-[74px] items-center justify-between">
        <Link href="/" aria-label="Auto Komis – strona główna">
          <Logo />
        </Link>
        <button
          type="button"
          className="rounded-md border border-gray-300 p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={open}
        >
          {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
        <nav className="hidden gap-4 md:flex" aria-label="Główne menu">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[15px] font-semibold hover:text-brand ${isActive(l.href) ? 'text-brand' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      {open && (
        <nav className="container-page flex flex-col gap-1 border-t border-gray-200 py-3 md:hidden" aria-label="Menu mobilne">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-md px-2 py-2 font-semibold ${isActive(l.href) ? 'text-brand' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
