import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CarCard } from '@/components/CarCard'
import { vehicles } from '@/data/mock'
import { formatKm, formatPrice } from '@/lib/format'

export default async function CarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const car = vehicles.find((v) => v.slug === slug)
  if (!car) notFound()

  const basic: [string, string | number | undefined][] = [
    ['Marka', car.brand],
    ['Model', car.model],
    ['Wersja', car.version],
    ['Rok produkcji', car.year],
    ['Przebieg', formatKm(car.mileage)],
    ['Nadwozie', car.bodyType],
    ['Kolor', car.color],
    ['Liczba miejsc', car.seats],
  ]
  const engine: [string, string | number][] = [
    ['Paliwo', car.fuelType],
    ['Pojemność', `${car.engineCapacity} cm³`],
    ['Moc', `${car.enginePower} KM`],
    ['Skrzynia biegów', car.transmission],
  ]
  const others = vehicles.filter((v) => v.id !== car.id).slice(0, 3)

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Strona główna', href: '/' },
          { label: 'Samochody', href: '/samochody' },
          { label: `${car.brand} ${car.model}` },
        ]}
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[2fr_1fr]">
        <img src={car.image} alt={`${car.brand} ${car.model}`} className="w-full rounded-lg object-cover" />
        <div>
          <h1 className="text-4xl font-extrabold">
            {car.brand} {car.model}
          </h1>
          <div className="mt-4 rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">Cena samochodu</p>
            <p className="text-4xl font-extrabold">{formatPrice(car.price)}</p>
            <Link
              href={`/kontakt?car=${car.slug}`}
              className="mt-4 block rounded-md border border-gray-300 py-2 text-center text-sm font-semibold"
            >
              Zapytaj o samochód
            </Link>
          </div>
        </div>
      </div>

      <section className="mx-auto mt-14 max-w-7xl px-4">
        <h2 className="text-3xl font-extrabold">Wszystko o tym samochodzie</h2>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <SpecTable title="Podstawowe informacje" rows={basic} />
          <SpecTable title="Silnik i napęd" rows={engine} />
        </div>
      </section>

      {car.equipment && (
        <section className="mx-auto mt-14 max-w-7xl px-4">
          <h2 className="text-3xl font-extrabold">Wyposażenie</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {car.equipment.map((g) => (
              <div key={g.group}>
                <h3 className="font-bold">{g.group}</h3>
                <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  {g.items.map((i) => (
                    <li key={i}>
                      <span className="mr-2 text-brand">✓</span>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto my-14 max-w-7xl px-4">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-extrabold">Sprawdź również</h2>
          <Link href="/samochody" className="font-semibold text-brand">
            Wszystkie samochody
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </div>
      </section>
    </>
  )
}

function SpecTable({ title, rows }: { title: string; rows: [string, string | number | undefined][] }) {
  return (
    <div>
      <h3 className="mb-2 font-bold">{title}</h3>
      <dl>
        {rows
          .filter(([, v]) => v !== undefined)
          .map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-gray-100 py-2 text-sm">
              <dt className="text-gray-500">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
      </dl>
    </div>
  )
}
