import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import BlogPage from '@/app/(frontend)/blog/page'
import ArticlePage from '@/app/(frontend)/blog/[slug]/page'

const find = vi.fn()
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: () => ({ find }) }))

const category = { id: 1, name: 'Porady', slug: 'porady' }
const preview = {
  id: 2,
  slug: 'wybor-opon',
  title: 'Jak wybrać opony?',
  excerpt: 'Poradnik kierowcy',
  coverImage: { url: '/api/media/file/opony.jpg', alt: 'Opony letnie' },
}

async function listing(params: { page?: string; kategoria?: string }) {
  const page = await BlogPage({ searchParams: Promise.resolve(params) })
  return renderToStaticMarkup(page)
}

const detail = (slug: string) => ArticlePage({ params: Promise.resolve({ slug }) })

describe('Blog', () => {
  it('loads all published articles from page one when the category is cleared', async () => {
    find.mockResolvedValueOnce({ docs: [category] })
    find.mockResolvedValueOnce({ docs: [preview], page: 1, totalPages: 1 })
    const html = await listing({})
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'articles',
        page: 1,
        where: { status: { equals: 'published' } },
      }),
    )
    expect(html).toContain('Wszystkie')
    expect(html).toContain(preview.title)
  })

  it('filters published articles before pagination and keeps the category in page links', async () => {
    find.mockResolvedValueOnce({ docs: [category] })
    find.mockResolvedValueOnce({ docs: [preview], page: 2, totalPages: 3 })
    const html = await listing({ kategoria: 'porady', page: '2' })
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'articles',
        page: 2,
        where: { status: { equals: 'published' }, 'category.slug': { equals: 'porady' } },
      }),
    )
    expect(html).toContain('href="/blog?kategoria=porady&amp;page=3"')
    expect(html).toContain('href="/blog?kategoria=porady"')
    expect(html).toContain('href="/blog"')
    expect(html).toContain('href="/blog/wybor-opon"')
    expect(html).toContain(preview.excerpt)
    expect(html).toContain(preview.coverImage.alt)
  })

  it('renders an empty category without stale cards or pagination', async () => {
    find.mockResolvedValueOnce({ docs: [category] })
    find.mockResolvedValueOnce({ docs: [], page: 1, totalPages: 1 })
    const html = await listing({ kategoria: 'porady' })
    expect(html).toContain('Brak artykułów w tej kategorii.')
    expect(html).not.toContain('Paginacja')
  })

  it('renders Lexical content, the category link and only published recommendations', async () => {
    find.mockResolvedValueOnce({
      docs: [
        {
          ...preview,
          category,
          content: {
            root: {
              type: 'root',
              version: 1,
              children: [
                {
                  type: 'paragraph',
                  version: 1,
                  children: [{ type: 'text', format: 1, version: 1, text: 'Sprawdź bieżnik' }],
                },
              ],
            },
          },
          relatedArticles: [
            7,
            { ...preview, status: 'published' },
            { ...preview, id: 3, slug: 'szkic', status: 'draft' },
            { ...preview, id: 4, slug: 'cisnienie', status: 'published', coverImage: 9 },
          ],
        },
      ],
    })
    const html = renderToStaticMarkup(await detail(preview.slug))
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'articles',
        where: { slug: { equals: preview.slug }, status: { equals: 'published' } },
      }),
    )
    expect(html).toContain('<strong>Sprawdź bieżnik</strong>')
    expect(html).toContain('href="/blog?kategoria=porady"')
    expect(html).toContain('href="/blog/cisnienie"')
    expect(html).not.toContain('href="/blog/szkic"')
    expect(html).not.toContain('href="/blog/wybor-opon"')
  })

  it('returns a 404 for an unknown slug', async () => {
    find.mockResolvedValueOnce({ docs: [] })
    await expect(detail('missing')).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    })
  })
})
