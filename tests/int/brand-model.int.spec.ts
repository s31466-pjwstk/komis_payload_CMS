import { act, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { GET } from '@/app/(frontend)/api/vehicle-models/route'
import Home from '@/app/(frontend)/page'
import CarsPage from '@/app/(frontend)/samochody/page'

const brands = [
  { id: 1, name: 'Alfa Romeo', slug: 'alfa-romeo' },
  { id: 2, name: 'Toyota', slug: 'toyota' },
]
const find = vi.fn(async ({ collection, where }) => {
  if (collection === 'brands') return { docs: brands }
  if (collection === 'body-types') {
    return { docs: [{ id: 8, name: 'Shooting Brake', slug: 'shooting-brake' }] }
  }
  if (collection === 'models') {
    const name = where['brand.name'].equals === 'Alfa Romeo' ? 'Giulia' : 'Corolla'
    return { docs: [{ id: 3, name }] }
  }
  return { docs: [] }
})
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: () => ({ find }) }))

const request = vi.fn((url: string, _init: RequestInit) =>
  GET(new Request(new URL(url, 'http://localhost'))),
)
const container = document.createElement('div')
let root: Root

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('fetch', request)
  root = createRoot(container)
})

afterEach(() => {
  act(() => root.unmount())
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

async function renderForm(page: ReactNode) {
  await act(async () => root.render(page))
  const form = container.querySelector('form')!
  const brand = form.querySelector<HTMLSelectElement>('select[name="brand"]')!
  const model = form.querySelector<HTMLSelectElement>('select[name="model"]')!
  return { form, brand, model }
}

async function select(field: HTMLSelectElement, value: string) {
  await act(async () => {
    field.value = value
    field.dispatchEvent(new Event('change', { bubbles: true }))
  })
}

describe('Vehicle search filters', () => {
  it('uses the body type names returned by Payload in the select and query', async () => {
    const searchParams = Promise.resolve({ bodyType: 'Shooting Brake' })
    const { form } = await renderForm(await CarsPage({ searchParams }))
    const field = form.querySelector<HTMLSelectElement>('select[name="bodyType"]')!
    expect(Array.from(field.options, (option) => option.value)).toEqual(['', 'Shooting Brake'])
    expect(new FormData(form).get('bodyType')).toBe('Shooting Brake')
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'vehicles',
        where: { and: [{ 'bodyType.name': { equals: 'Shooting Brake' } }] },
      }),
    )
  })

  it('fetches models for the selected brand and clears previous choices on the home page', async () => {
    const { brand, model, form } = await renderForm(await Home())
    expect(model.disabled).toBe(true)
    expect(request).not.toHaveBeenCalled()

    await select(brand, 'Alfa Romeo')
    expect(request.mock.calls[0][0]).toBe('/api/vehicle-models?brand=Alfa+Romeo')
    await select(model, 'Giulia')
    expect(Object.fromEntries(new FormData(form))).toMatchObject({
      brand: 'Alfa Romeo',
      model: 'Giulia',
    })

    await select(brand, 'Toyota')
    expect(model.value).toBe('')
    expect(Array.from(model.options, (option) => option.value)).toEqual(['', 'Corolla'])
    await select(brand, '')
    expect(model.disabled).toBe(true)
    expect(new FormData(form).has('model')).toBe(false)
    expect(request).toHaveBeenCalledTimes(2)
  })

  it('restores URL filters without a duplicate request and updates the list filters', async () => {
    const searchParams = Promise.resolve({ brand: 'alfa-romeo', model: 'Giulia' })
    const { brand, model } = await renderForm(await CarsPage({ searchParams }))
    expect(brand.value).toBe('Alfa Romeo')
    expect(model.value).toBe('Giulia')
    expect(request).not.toHaveBeenCalled()
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'vehicles',
        where: {
          and: [
            { 'model.brand.name': { equals: 'Alfa Romeo' } },
            { 'model.name': { equals: 'Giulia' } },
          ],
        },
      }),
    )
    await select(brand, 'Toyota')
    expect(model.value).toBe('')
    expect(model.options[1].value).toBe('Corolla')
  })

  it('ignores a late response from a previous brand', async () => {
    const { brand, model } = await renderForm(await Home())
    let finish!: (response: Response) => void
    request.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve
        }),
    )
    await select(brand, 'Alfa Romeo')
    expect(model.disabled).toBe(true)
    await select(brand, 'Toyota')
    expect(request.mock.calls[0][1].signal?.aborted).toBe(true)
    await act(async () => finish(Response.json([{ id: 3, name: 'Giulia' }])))
    expect(model.options[1].value).toBe('Corolla')
  })

  it('lets the user retry a failed request and handles a brand with no models', async () => {
    const { brand, model } = await renderForm(await Home())
    request.mockResolvedValueOnce(new Response(null, { status: 500 }))
    await select(brand, 'Toyota')
    expect(model.disabled).toBe(true)
    request.mockResolvedValueOnce(Response.json([]))
    const retry = container.querySelector<HTMLButtonElement>('button[type="button"]')!
    await act(async () => retry.click())
    expect(model.disabled).toBe(true)
    expect(model.options[0].text).toBe('Brak modeli')
  })

  it('drops a model from a different brand when restoring a search', async () => {
    const searchParams = Promise.resolve({ brand: 'Toyota', model: 'Giulia' })
    const { model } = await renderForm(await CarsPage({ searchParams }))
    expect(model.value).toBe('')
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'vehicles',
        where: { and: [{ 'model.brand.name': { equals: 'Toyota' } }] },
      }),
    )
  })
})
