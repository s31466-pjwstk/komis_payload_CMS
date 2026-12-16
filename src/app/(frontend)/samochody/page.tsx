import Link from 'next/link'
import { CarCard } from '@/components/CarCard'
import { Pagination } from '@/components/Pagination'
import { SortSelect } from '@/components/SortSelect'
import { Select, inputClass } from '@/components/ui'
import { bodyTypes, vehicles } from '@/data/mock'
import { pluralOffers } from '@/lib/format'
import { paginate } from '@/lib/paginate'

type Search = Record<string, string | undefined>

const label = 'block text-sm font-semibold'

export default async function CarsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams

  const brands = [...new Set(vehicles.map((v) => v.brand))].sort()
  // po wybraniu marki (i kliknięciu "Pokaż oferty") lista modeli zawęża się do tej marki
  const models = [...new Set(vehicles.filter((v) => !sp.brand || v.brand === sp.brand).map((v) => v.model))].sort()

  let list = vehicles.filter(
    (v) =>
      (!sp.brand || v.brand === sp.brand) &&
      (!sp.model || v.model === sp.model) &&
      (!sp.bodyType || v.bodyType === sp.bodyType) &&
      (!sp.fuel || v.fuelType === sp.fuel) &&
      (!sp.transmission || v.transmission === sp.transmission) &&
      (!sp.priceFrom || v.price >= Number(sp.priceFrom)) &&
      (!sp.priceTo || v.price <= Number(sp.priceTo)) &&
      (!sp.yearFrom || v.year >= Number(sp.yearFrom)) &&
      (!sp.yearTo || v.year <= Number(sp.yearTo)),
  )

  const sort = sp.sort ?? 'newest'
  if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  else list = [...list].sort((a, b) => b.year - a.year)

  const { items, page, totalPages } = paginate(list, Number(sp.page) || 1)

  return (
    <form className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-medium md:text-5xl">Samochody na sprzedaż</h1>
          <p className="mt-2 text-lg">{pluralOffers(list.length)}</p>
        </div>
        <SortSelect defaultValue={sort} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[278px_1fr]">
        <aside className="h-fit space-y-4 rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium">Filtry</h2>
            <Link href="/samochody" className="text-sm font-medium text-brand">
              Wyczyść
            </Link>
          </div>

          <label className={label}>
            Marka
            <div className="mt-2">
              <Select name="brand" defaultValue={sp.brand ?? ''}>
                <option value="">Wszystkie marki</option>
                {brands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </Select>
            </div>
          </label>

          <label className={label}>
            Model
            <div className="mt-2">
              <Select name="model" defaultValue={sp.model ?? ''}>
                <option value="">Wszystkie modele</option>
                {models.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </Select>
            </div>
          </label>

          <label className={label}>
            Nadwozie
            <div className="mt-2">
              <Select name="bodyType" defaultValue={sp.bodyType ?? ''}>
                <option value="">Wszystkie nadwozia</option>
                {bodyTypes.map((b) => (
                  <option key={b.slug}>{b.name}</option>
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
              <Select name="fuel" defaultValue={sp.fuel ?? ''}>
                <option value="">Rodzaj paliwa</option>
                {['Benzyna', 'Diesel', 'Hybryda', 'Elektryczny', 'LPG'].map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </Select>
            </div>
          </label>

          <label className={label}>
            Skrzynia biegów
            <div className="mt-2">
              <Select name="transmission" defaultValue={sp.transmission ?? ''}>
                <option value="">Rodzaj skrzyni</option>
                <option>Manualna</option>
                <option>Automatyczna</option>
              </Select>
            </div>
          </label>

          <button type="submit" className="h-10 w-full rounded-md bg-brand text-sm font-semibold text-white hover:opacity-90">
            Pokaż oferty
          </button>
        </aside>

        <section>
          {items.length === 0 ? (
            <p className="rounded-lg border border-gray-200 p-8 text-center text-gray-500">Brak ofert spełniających kryteria.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          )}
          <Pagination page={page} totalPages={totalPages} basePath="/samochody" params={sp} />
        </section>
      </div>
    </form>
  )
}
