import Link from 'next/link'
import { CarCard } from '@/components/CarCard'
import { SearchIcon, StarIcon } from '@/components/icons'
import { Select, inputClass } from '@/components/ui'
import { bodyTypes, popularBrands, reviews, vehicles } from '@/data/mock'

export default function Home() {
  const brands = [...new Set(vehicles.map((v) => v.brand))].sort()
  const models = [...new Set(vehicles.map((v) => v.model))].sort()
  const latest = [...vehicles].sort((a, b) => b.year - a.year).slice(0, 4)

  return (
    <>
      <section className="bg-brand text-white">
        <div className="container-page grid items-center gap-8 pb-20 pt-12 md:grid-cols-2 md:pb-24 lg:pt-16">
          <h1 className="text-4xl font-medium leading-tight sm:text-5xl lg:text-[64px] lg:leading-[1.15]">
            Znajdź samochód
            <br />
            dla siebie
          </h1>
          <img src="/cars/hero.png" alt="" className="mx-auto w-full max-w-[492px]" />
        </div>
      </section>

      {/* Wyszukiwarka */}
      <div className="container-page relative -mt-9">
        <form
          action="/samochody"
          className="grid gap-3 rounded-lg bg-white p-4 text-ink shadow-lg sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:p-6"
        >
          <Select name="brand" aria-label="Marka" defaultValue="">
            <option value="">Marka</option>
            {brands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </Select>
          <Select name="model" aria-label="Model" defaultValue="">
            <option value="">Model</option>
            {models.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </Select>
          <input
            name="priceTo"
            type="number"
            min={0}
            placeholder="Cena do"
            aria-label="Cena do"
            className={inputClass}
          />
          <button
            type="submit"
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-brand px-8 text-sm font-semibold text-white hover:opacity-90 sm:col-span-2 lg:col-span-1"
          >
            <SearchIcon className="size-5" />
            Zobacz szczegóły
          </button>
        </form>

        {/* Typy nadwozia */}
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {bodyTypes.map((b) => (
            <li key={b.slug}>
              <Link
                href={`/samochody?bodyType=${encodeURIComponent(b.name)}`}
                className="flex h-[110px] flex-col items-center justify-center gap-1 rounded-lg border border-gray-300 bg-white text-sm hover:border-brand"
              >
                <img src={b.image} alt="" className="h-14 w-24 object-contain" />
                {b.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Najnowsze ogłoszenia */}
      <section className="container-page py-14">
        <h2 className="text-3xl font-medium">Najnowsze ogłoszenia</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </div>
      </section>

      {/* Opinie */}
      <section className="bg-black py-10 text-white">
        <div className="container-page">
          <h2 className="text-3xl font-medium">Opinie klientów</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure
                key={r.id}
                className="flex flex-col rounded-lg border border-white/30 bg-[#1e2029] p-4"
              >
                <div
                  className="flex gap-1 text-blue-500"
                  role="img"
                  aria-label={`Ocena: ${r.rating} na 5`}
                >
                  {Array.from({ length: r.rating }, (_, i) => (
                    <StarIcon key={i} className="size-5" />
                  ))}
                </div>
                <blockquote className="mt-3 text-sm leading-snug">„{r.content}”</blockquote>
                <figcaption className="mt-6 text-sm font-semibold">{r.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Popularne marki */}
      <section className="container-page py-12">
        <h2 className="text-3xl font-medium">Popularne marki</h2>
        <div className="mt-6 flex flex-wrap gap-4">
          {popularBrands.map((b) => (
            <Link
              key={b}
              href={`/samochody?brand=${encodeURIComponent(b)}`}
              className="rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold hover:border-brand"
            >
              {b}
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
