import Link from 'next/link'
import { BrandModelSelects } from '@/components/BrandModelSelects'
import { CarCard } from '@/components/CarCard'
import { Select, inputClass } from '@/components/ui'
import { pluralOffers } from '@/lib/format'
import { fuelType as fuelOptions, transmission as transmissionOptions } from '@/lib/options'
import { getBodyTypes, getBrands, getModelsByBrand, getVehicles } from '../queries/actions'
import { Pagination } from '@/components/Pagination'

type Search = Record<string, string | undefined>

const label = 'block text-sm font-semibold'

function optionalNumber(value: string | undefined) {
  if (typeof value !== 'string' || !value.trim()) return undefined
  const number = Number(value)
  return Number.isFinite(number) ? number : undefined
}

export default async function CarsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams
  const [brands, bodyTypes] = await Promise.all([getBrands(), getBodyTypes()])
  const selectedBrand =
    brands.find((b) => b.name === sp.brand) ?? brands.find((b) => b.slug === sp.brand)
  const brand = selectedBrand?.name ?? ''
  const models = await getModelsByBrand(brand)
  const model = models.find((m) => m.name === sp.model)?.name ?? ''
  const bodyType = bodyTypes.find(({ name }) => name === sp.bodyType)?.name
  const fuelType = fuelOptions.find(({ value }) => value === sp.fuelType)?.value
  const transmission = transmissionOptions.find(({ value }) => value === sp.transmission)?.value

  const { docs: vehicles, page, totalPages } = await getVehicles(optionalNumber(sp.page), 9, {
    brand,
    model,
    bodyType,
    priceFrom: optionalNumber(sp.priceFrom),
    priceTo: optionalNumber(sp.priceTo),
    yearFrom: optionalNumber(sp.yearFrom),
    yearTo: optionalNumber(sp.yearTo),
    fuelType,
    transmission,
  })

  return (
    <form className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-medium md:text-5xl">Samochody na sprzedaż</h1>
          <p className="mt-2 text-lg">{pluralOffers(vehicles.length)}</p>
        </div>
        {/* <SortSelect defaultValue={sort} /> */}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[278px_1fr]">
        <aside className="h-fit space-y-4 rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium">Filtry</h2>
            <Link href="/samochody" className="text-sm font-medium text-brand">
              Wyczyść
            </Link>
          </div>

          <BrandModelSelects
            key={JSON.stringify([brand, model])}
            brands={brands}
            initialBrand={brand}
            initialModel={model}
            initialModels={models}
            showLabels
          />

          <label className={label}>
            Nadwozie
            <div className="mt-2">
              <Select name="bodyType" defaultValue={bodyType ?? ''}>
                <option value="">Wszystkie nadwozia</option>
                {bodyTypes.map(({ id, name }) => (
                  <option key={id} value={name}>
                    {name}
                  </option>
                ))}
              </Select>
            </div>
          </label>

          <fieldset>
            <legend className={label}>Cena (zł)</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <input name="priceFrom" type="number" min={0} placeholder="Od" aria-label="Cena od" defaultValue={sp.priceFrom} className={inputClass} />
              <input name="priceTo" type="number" min={0} placeholder="Do" aria-label="Cena do" defaultValue={sp.priceTo} className={inputClass} />
            </div>
          </fieldset>

          <fieldset>
            <legend className={label}>Rok produkcji</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <input name="yearFrom" type="number" placeholder="Od" aria-label="Rok od" defaultValue={sp.yearFrom} className={inputClass} />
              <input name="yearTo" type="number" placeholder="Do" aria-label="Rok do" defaultValue={sp.yearTo} className={inputClass} />
            </div>
          </fieldset>

          <label className={label}>
            Paliwo
            <div className="mt-2">
              <Select name="fuelType" defaultValue={fuelType ?? ''}>
                <option value="">Rodzaj paliwa</option>
                {fuelOptions.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </div>
          </label>

          <label className={label}>
            Skrzynia biegów
            <div className="mt-2">
              <Select name="transmission" defaultValue={transmission ?? ''}>
                <option value="">Rodzaj skrzyni</option>
                {transmissionOptions.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </div>
          </label>

          <button type="submit" className="h-10 w-full rounded-md bg-brand text-sm font-semibold text-white hover:opacity-90">
            Pokaż oferty
          </button>
        </aside>

        <section>
          {vehicles.length === 0 ? (
            <p className="rounded-lg border border-gray-200 p-8 text-center text-gray-500">Brak ofert spełniających kryteria.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {vehicles.map((c) => (
                <CarCard key={c.id} {...c} />
              ))}
            </div>
          )}
          <Pagination page={page || 1} totalPages={totalPages} basePath="/samochody" params={sp} />
        </section>
      </div>
    </form>
  )
}
