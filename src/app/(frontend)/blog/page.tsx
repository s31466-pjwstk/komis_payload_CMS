import Link from 'next/link'
import { ArticleCard } from '@/components/ArticleCard'
import { Pagination } from '@/components/Pagination'
import { articles } from '@/data/mock'
import { paginate } from '@/lib/paginate'

type Search = { kategoria?: string; page?: string }

export default async function BlogPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams
  const categories = [...new Set(articles.map((a) => a.category))]
  const filtered = sp.kategoria ? articles.filter((a) => a.category === sp.kategoria) : articles
  const { items, page, totalPages } = paginate(filtered, Number(sp.page) || 1)

  const chip = (active: boolean) =>
    `rounded-md border px-4 py-2.5 text-sm font-semibold ${active ? 'border-brand bg-brand text-white' : 'border-gray-300 bg-white hover:border-brand'}`

  return (
    <div className="container-page py-12">
      <div className="text-center">
        <h1 className="text-4xl font-medium md:text-5xl">
          Blog <span className="text-brand">motoryzacyjny</span>
        </h1>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/blog" className={chip(!sp.kategoria)}>
            Wszystkie
          </Link>
          {categories.map((c) => (
            <Link key={c} href={`/blog?kategoria=${encodeURIComponent(c)}`} className={chip(sp.kategoria === c)}>
              {c}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <ArticleCard key={a.id} a={a} />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} basePath="/blog" params={{ kategoria: sp.kategoria }} />
    </div>
  )
}
