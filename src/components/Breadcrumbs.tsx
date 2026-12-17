import Link from 'next/link'
import { Fragment } from 'react'
import { ChevronRightIcon } from './icons'

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div className="border-b border-gray-200">
      <nav aria-label="Breadcrumb" className="container-page flex flex-wrap items-center gap-x-3 gap-y-1 py-3.5 text-[15px] text-gray-500">
        {items.map((it, i) => (
          <Fragment key={i}>
            {i > 0 && <ChevronRightIcon className="size-3.5 shrink-0" />}
            {it.href ? (
              <Link href={it.href} className="hover:text-ink">
                {it.label}
              </Link>
            ) : (
              <span className="text-ink" aria-current="page">
                {it.label}
              </span>
            )}
          </Fragment>
        ))}
      </nav>
    </div>
  )
}
