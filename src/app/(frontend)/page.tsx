import Link from 'next/link'
import { BrandModelSelects } from '@/components/BrandModelSelects'
import { CarCard } from '@/components/CarCard'
import { SearchIcon, StarIcon } from '@/components/icons'
import { inputClass } from '@/components/ui'
import { getBodyTypes, getBrands, getReviews, getVehicles } from './queries/actions'

export default async function Home() {
  const [{ docs: latest }, reviews, bodyTypes, brands] = await Promise.all([
    getVehicles(1, 4),
    getReviews(),
    getBodyTypes(),
    getBrands(),
  ])
  const popularBrands = brands.filter(b => b.isPopular === true)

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
          <BrandModelSelects brands={brands} />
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
                {typeof b.coverImage === 'object' && b.coverImage?.url && (
                  <img src={b.coverImage.url} alt="" className="h-14 w-24 object-contain" />
                )}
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
            <CarCard key={c.id} {...c} />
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
                <figcaption className="mt-6 text-sm font-semibold">{r.authorName}</figcaption>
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
              key={b.id}
              href={`/samochody?brand=${encodeURIComponent(b.name)}`}
              className="rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold hover:border-brand"
            >
              {b.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
