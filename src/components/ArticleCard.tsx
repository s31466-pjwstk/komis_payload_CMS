import Link from 'next/link'
import type { Article } from '@/types'

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link
      href={`/blog/${a.slug}`}
      className="block overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md"
    >
      <img src={a.image} alt="" className="aspect-[16/10] w-full object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-medium leading-snug">{a.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-gray-500">{a.excerpt}</p>
      </div>
    </Link>
  )
}
