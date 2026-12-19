import Link from 'next/link'
import type { Article } from '@/payload-types'
import { ArticleCover } from './ArticleCover'

type ArticlePreview = Pick<Article, 'slug' | 'title' | 'excerpt' | 'coverImage'>

export function ArticleCard({ article }: { article: ArticlePreview }) {
  return (
    <Link
      href={`/blog/${encodeURIComponent(article.slug)}`}
      className="block overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md"
    >
      <ArticleCover
        image={article.coverImage}
        className="aspect-[16/10]"
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 384px"
      />
      <div className="p-4">
        <h3 className="text-lg font-medium leading-snug">{article.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-gray-500">{article.excerpt}</p>
      </div>
    </Link>
  )
}
