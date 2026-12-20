import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/ArticleCard'
import { ArticleCover } from '@/components/ArticleCover'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { TagIcon } from '@/components/icons'
import type { Article } from '@/payload-types'
import { getArticle } from '../../queries/actions'

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()

  const category = typeof article.category === 'object' ? article.category : null
  const related = (article.relatedArticles ?? []).filter(
    (item): item is Article =>
      typeof item === 'object' && item?.status === 'Opublikowany' && item.id !== article.id,
  )

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Strona główna', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: article.title },
        ]}
      />

      <article className="mx-auto max-w-[832px] px-4 pb-14 pt-10">
        <h1 className="text-4xl font-medium leading-tight md:text-5xl">{article.title}</h1>
        {category && (
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <TagIcon className="size-4" />
            <span>Kategoria:</span>
            <Link
              href={`/blog?kategoria=${encodeURIComponent(category.slug)}`}
              className="hover:underline"
            >
              {category.name}
            </Link>
          </p>
        )}
        <ArticleCover
          image={article.coverImage}
          className="mt-5 aspect-[2/1] rounded-xl"
          sizes="(max-width: 832px) 100vw, 800px"
        />
        <RichText
          data={article.content}
          className="mt-10 space-y-4 text-[15px] leading-7 [&_a]:text-brand [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-medium [&_h3]:text-xl [&_h3]:font-medium [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
        />
      </article>

      {related.length > 0 && (
        <section className="border-t border-gray-200 py-10">
          <div className="container-page">
            <h2 className="text-center text-3xl font-medium">To też może Cię zainteresować</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
