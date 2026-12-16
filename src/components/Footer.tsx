import Link from 'next/link'
import { site } from '@/data/site'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './icons'
import { Logo } from './Logo'

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedinIcon,
} as const

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container-page flex flex-col gap-8 py-8 md:flex-row md:items-start md:justify-between">
        <Link href="/" aria-label="Auto Komis – strona główna">
          <Logo />
        </Link>
        <div className="w-full md:w-[460px]">
          <a
            href={`mailto:${site.email}`}
            className="block break-all border-b border-gray-300 pb-2 text-2xl font-medium leading-tight sm:text-4xl md:text-[44px]"
          >
            {site.email}
          </a>
          <ul className="mt-3 flex justify-between">
            {site.social.map((s) => {
              const Icon = socialIcons[s.label as keyof typeof socialIcons]
              return (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:text-brand">
                    <Icon className="size-9" strokeWidth={1.5} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </footer>
  )
}
