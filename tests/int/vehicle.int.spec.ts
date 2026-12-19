import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { getVehicle } from '@/app/(frontend)/queries/actions'
import CarPage from '@/app/(frontend)/samochody/[slug]/page'

const find = vi.fn()
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({
  getPayload: () => ({ find, findGlobal: async () => ({ phone: '+48 000 111 222' }) }),
}))

const renderPage = async (slug: string) =>
  renderToStaticMarkup(await CarPage({ params: Promise.resolve({ slug }) }))

describe('Vehicle details', () => {
  it('looks up the exact slug and renders the associated vehicle and equipment', async () => {
    find.mockResolvedValueOnce({
      docs: [
        {
          slug: 'toyota-corolla',
          model: { name: 'Corolla', brand: { name: 'Toyota' } },
          bodyType: { name: 'Kombi' },
          images: { url: '/car.jpg', alt: 'Widok z boku' },
          year: 2020,
          mileage: 62000,
          price: 72000,
          fuelType: 'hybrid',
          transmission: 'automatic',
          description: 'Pierwszy właściciel',
          features: [
            { sectionName: 'Komfort', items: [{ name: 'Klimatyzacja' }] },
            { sectionName: 'Pusta sekcja', items: null },
          ],
        },
      ],
    })

    const html = await renderPage('toyota-corolla')
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'vehicles',
        where: { slug: { equals: 'toyota-corolla' } },
        limit: 1,
        depth: 2,
      }),
    )
    expect(html).toContain('Toyota Corolla')
    expect(html).toContain('Kombi')
    expect(html).toContain('src="/car.jpg"')
    expect(html).toContain('Hybryda')
    expect(html).toContain('Automatyczna')
    expect(html).toContain('Pierwszy właściciel')
    expect(html).toContain('Klimatyzacja')
    expect(html).not.toContain('Pusta sekcja')
    expect(html).toContain('tel:+48000111222')
  })

  it('returns null for an empty slug and renders a 404 for an unknown vehicle', async () => {
    expect(await getVehicle('')).toBeNull()
    find.mockResolvedValueOnce({ docs: [] })
    await expect(renderPage('unknown')).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    })
  })
})
