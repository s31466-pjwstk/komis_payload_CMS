import Link from 'next/link'
import { site } from '@/data/site'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './icons'
import { Logo } from './Logo'
import { getGeneralData } from '@/app/(frontend)/queries/actions'

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedinIcon,
} as const

export async function Footer() {
  const {email, socialMediaLink} = await getGeneralData()

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container-page flex flex-col gap-8 py-8 md:flex-row md:items-start md:justify-between">
        <Link href="/" aria-label="Auto Komis – strona główna">
          <Logo />
        </Link>
        <div className="w-full md:w-auto">
          <a
            href={`mailto:${email}`}
            className="block break-all border-b border-gray-300 pb-2 text-2xl font-medium leading-tight sm:text-4xl md:text-[44px]"
          >
            {email}
          </a>
          {socialMediaLink && 
          <ul className="mt-3 flex justify-between">
            {socialMediaLink.map(sml => {
              if (!sml.svgLogo)
                return null

              return <li key={sml.id}>
                <a href={sml.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand">

              <div
                className="[&>svg]:size-10"
                dangerouslySetInnerHTML={{ __html: sml.svgLogo as string }}
                />
              </a>
            </li>
            })}
          </ul>
        }
        </div>
      </div>
    </footer>
  )
}
