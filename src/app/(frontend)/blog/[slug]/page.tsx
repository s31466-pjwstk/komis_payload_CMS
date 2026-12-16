import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/ArticleCard'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { TagIcon } from '@/components/icons'
import { articles } from '@/data/mock'

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = articles.find((x) => x.slug === slug)
  if (!a) notFound()

  const related = articles.filter((x) => x.id !== a.id).slice(0, 3)

  return (
    <>
      <Breadcrumbs items={[{ label: 'Strona główna', href: '/' }, { label: 'Blog', href: '/blog' }, { label: a.title }]} />

      <article className="mx-auto max-w-[832px] px-4 pb-14 pt-10">
        <h1 className="text-4xl font-medium leading-tight md:text-5xl">{a.title}</h1>
        <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
          <TagIcon className="size-4" />
          <span>Kategoria:</span>
          <span>{a.category}</span>
        </p>
        <img src={a.image} alt="" className="mt-5 aspect-[2/1] w-full rounded-xl object-cover" />
        {a.content.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl font-medium">{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-[15px] leading-7">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>

      <section className="border-t border-gray-200 py-10">
        <div className="container-page">
          <h2 className="text-center text-3xl font-medium">To też może Cię zainteresować</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => (
              <ArticleCard key={x.id} a={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
