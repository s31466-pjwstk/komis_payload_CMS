import Link from 'next/link'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'

type Props = {
  page: number
  totalPages: number
  basePath: string
  params?: Record<string, string | undefined>
}

const box = 'flex size-10 items-center justify-center rounded-md border text-sm font-medium'

export function Pagination({ page, totalPages, basePath, params = {} }: Props) {
  if (totalPages <= 1) return null

  const href = (p: number) => {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(params)) if (v && k !== 'page') q.set(k, v)
    if (p > 1) q.set('page', String(p))
    const s = q.toString()
    return s ? `${basePath}?${s}` : basePath
  }

  return (
    <nav aria-label="Paginacja" className="mt-10 flex flex-wrap justify-center gap-2">
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          aria-label="Poprzednia strona"
          className={`${box} border-gray-300 bg-white hover:bg-gray-50`}
        >
          <ChevronLeftIcon className="size-4" />
        </Link>
      ) : (
        <span className={`${box} border-gray-200 text-gray-300`}>
          <ChevronLeftIcon className="size-4" />
        </span>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`${box} ${p === page ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white hover:bg-gray-50'}`}
        >
          {p}
        </Link>
      ))}
      {page < totalPages ? (
        <Link
          href={href(page + 1)}
          aria-label="Następna strona"
          className={`${box} border-gray-300 bg-white hover:bg-gray-50`}
        >
          <ChevronRightIcon className="size-4" />
        </Link>
      ) : (
        <span className={`${box} border-gray-200 text-gray-300`}>
          <ChevronRightIcon className="size-4" />
        </span>
      )}
    </nav>
  )
}
