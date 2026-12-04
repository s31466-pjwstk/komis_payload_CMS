import Link from 'next/link'
import { ArticleCard } from '@/components/ArticleCard'
import { articles } from '@/data/mock'

const categories = ['Zakup samochodu', 'Porównania', 'Eksploatacja']

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ kategoria?: string }> }) {
  const { kategoria } = await searchParams
  const list = kategoria ? articles.filter((a) => a.category === kategoria) : articles
  const chip = (active: boolean) =>
    `rounded-md border px-3 py-2 text-xs font-semibold ${active ? 'border-brand bg-brand text-white' : 'bg-white'}`

  return (
    <>
      <section className="bg-blue-50 py-12 text-center">
        <h1 className="text-5xl font-extrabold">
          Blog <span className="text-brand">motoryzacyjny</span>
        </h1>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/blog" className={chip(!kategoria)}>Wszystkie</Link>
          {categories.map((c) => (
            <Link key={c} href={`/blog?kategoria=${encodeURIComponent(c)}`} className={chip(kategoria === c)}>
              {c}
            </Link>
          ))}
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <ArticleCard key={a.id} a={a} />
        ))}
      </div>
    </>
  )
}
