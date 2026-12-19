import Link from 'next/link'
import { ArticleCard } from '@/components/ArticleCard'
import { Pagination } from '@/components/Pagination'
import { getArticles, getBlogCategory } from '../queries/actions'

type Search = { kategoria?: string; page?: string }

export default async function BlogPage({ searchParams }: { searchParams: Promise<Search> }) {
  const { kategoria, page: requestedPage } = await searchParams
  const categorySlug = typeof kategoria === 'string' ? kategoria : undefined
  const [categories, { docs: articles, page = 1, totalPages }] = await Promise.all([
    getBlogCategory(),
    getArticles(Number(requestedPage) || 1, { categorySlug }),
  ])

  const chip = (active: boolean) =>
    `rounded-md border px-4 py-2.5 text-sm font-semibold ${active ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white hover:border-brand'}`

  return (
    <div className="container-page py-12">
      <div className="text-center">
        <h1 className="text-4xl font-medium md:text-5xl">
          Blog <span className="text-brand">motoryzacyjny</span>
        </h1>
        <nav aria-label="Kategorie bloga" className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/blog"
            className={chip(!categorySlug)}
            aria-current={!categorySlug ? 'page' : undefined}
          >
            Wszystkie
          </Link>
          {categories.map(({ slug, name }) => (
            <Link
              key={slug}
              href={`/blog?kategoria=${encodeURIComponent(slug)}`}
              className={chip(categorySlug === slug)}
              aria-current={categorySlug === slug ? 'page' : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>

      {articles.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-center text-gray-500">
          {categorySlug ? 'Brak artykułów w tej kategorii.' : 'Brak artykułów.'}
        </p>
      )}
      <Pagination
        page={page}
        totalPages={totalPages}
        basePath="/blog"
        params={{ kategoria: categorySlug }}
      />
    </div>
  )
}
