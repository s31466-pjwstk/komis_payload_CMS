import Link from 'next/link'
import { CarCard } from '@/components/CarCard'
import { vehicles } from '@/data/mock'

type Search = Record<string, string | undefined>

const input = 'w-full rounded-md border border-gray-300 px-3 py-2'

export default async function CarsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams
  const brands = [...new Set(vehicles.map((v) => v.brand))]

  let list = vehicles.filter(
    (v) =>
      (!sp.brand || v.brand === sp.brand) &&
      (!sp.fuel || v.fuelType === sp.fuel) &&
      (!sp.transmission || v.transmission === sp.transmission) &&
      (!sp.priceFrom || v.price >= Number(sp.priceFrom)) &&
      (!sp.priceTo || v.price <= Number(sp.priceTo)) &&
      (!sp.yearFrom || v.year >= Number(sp.yearFrom)) &&
      (!sp.yearTo || v.year <= Number(sp.yearTo)),
  )

  if (sp.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sp.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (sp.sort === 'newest' || !sp.sort) list = [...list].sort((a, b) => b.year - a.year)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">Samochody na sprzedaż</h1>
      <p className="mt-2 text-lg">{list.length} ofert</p>

      <form className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit space-y-4 rounded-lg border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Filtry</h2>
            <Link href="/samochody" className="text-sm text-brand">
              Wyczyść
            </Link>
          </div>
          <label className="block text-sm font-semibold">
            Marka
            <select name="brand" defaultValue={sp.brand ?? ''} className={input}>
              <option value="">Wszystkie marki</option>
              {brands.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="text-sm font-semibold">Cena (zł)</legend>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <input name="priceFrom" type="number" placeholder="Od" defaultValue={sp.priceFrom} className={input} />
              <input name="priceTo" type="number" placeholder="Do" defaultValue={sp.priceTo} className={input} />
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Rok produkcji</legend>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <input name="yearFrom" type="number" placeholder="Od" defaultValue={sp.yearFrom} className={input} />
              <input name="yearTo" type="number" placeholder="Do" defaultValue={sp.yearTo} className={input} />
            </div>
          </fieldset>
          <label className="block text-sm font-semibold">
            Paliwo
            <select name="fuel" defaultValue={sp.fuel ?? ''} className={input}>
              <option value="">Dowolne</option>
              {['Benzyna', 'Diesel', 'Hybryda', 'Elektryczny', 'LPG'].map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Skrzynia biegów
            <select name="transmission" defaultValue={sp.transmission ?? ''} className={input}>
              <option value="">Dowolna</option>
              <option>Manualna</option>
              <option>Automatyczna</option>
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Sortuj
            <select name="sort" defaultValue={sp.sort ?? 'newest'} className={input}>
              <option value="newest">Najnowsze</option>
              <option value="price-asc">Cena rosnąco</option>
              <option value="price-desc">Cena malejąco</option>
            </select>
          </label>
          <button className="w-full rounded-md bg-brand py-3 font-semibold text-white">Pokaż oferty</button>
        </aside>

        <section>
          {list.length === 0 ? (
            <p className="text-gray-500">Brak ofert spełniających kryteria.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          )}
        </section>
      </form>
    </div>
  )
}
