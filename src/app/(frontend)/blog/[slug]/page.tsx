import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/ArticleCard'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { articles } from '@/data/mock'

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = articles.find((x) => x.slug === slug)
  if (!a) notFound()

  return (
    <>
      <Breadcrumbs items={[{ label: 'Strona główna', href: '/' }, { label: 'Blog', href: '/blog' }, { label: a.title }]} />
      <article className="mx-auto max-w-3xl px-4 pb-14">
        <h1 className="text-4xl font-extrabold">{a.title}</h1>
        <p className="mt-4 text-gray-600">{a.excerpt}</p>
        <p className="mt-2 text-xs text-gray-500">Kategoria: {a.category}</p>
        <img src={a.image} alt="" className="mt-8 w-full rounded-lg object-cover" />
        {a.content.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="text-2xl font-bold">{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 leading-7 text-gray-700">{p}</p>
            ))}
          </section>
        ))}
      </article>
      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-extrabold">To też może Cię zainteresować</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((x) => (
              <ArticleCard key={x.id} a={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
