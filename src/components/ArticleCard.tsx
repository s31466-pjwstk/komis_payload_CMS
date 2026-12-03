import Link from 'next/link'
import type { Article } from '@/types'

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/blog/${a.slug}`} className="block overflow-hidden rounded-lg border border-gray-200 bg-white">
      <img src={a.image} alt="" className="h-48 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-bold">{a.title}</h3>
        <p className="mt-2 text-sm text-gray-500">{a.excerpt}</p>
      </div>
    </Link>
  )
}
