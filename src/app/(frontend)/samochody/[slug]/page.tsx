import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CheckIcon } from '@/components/icons'
import { formatKm, formatPrice } from '@/lib/format'
import { fuelTypes, transmissions } from '@/lib/vehicleOptions'
import { getGeneralData, getVehicle } from '../../queries/actions'

type Row = [string, string | number | null | undefined]

export default async function CarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const car = await getVehicle(slug)
  if (!car) notFound()

  const { phone } = await getGeneralData()
  const title = [car.brand, car.model].filter(Boolean).join(' ') || car.slug
  const features = car.features?.filter((group) => group.items?.length) ?? []

  const basic: Row[] = [
    ['Marka', car.brand],
    ['Model', car.model],
    ['Wersja', car.version],
    ['Rok produkcji', car.year],
    ['Przebieg', formatKm(car.mileage)],
    ['Nadwozie', car.bodyType],
    ['Kolor', car.color],
    ['Liczba miejsc', car.seats],
  ]
  const engine: Row[] = [
    ['Paliwo', fuelTypes[car.fuelType]],
    ['Wersja silnika', car.engineVersion],
    ['Pojemność', car.engineCapacity != null ? `${car.engineCapacity} cm³` : undefined],
    ['Moc', car.enginePower != null ? `${car.enginePower} KM` : undefined],
    ['Skrzynia biegów', transmissions[car.transmission]],
  ]

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Strona główna', href: '/' },
          { label: 'Samochody', href: '/samochody' },
          { label: title },
        ]}
      />

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[7fr_5fr]">
        {car.image && (
          <img
            src={car.image}
            alt={car.imageAlt || title}
            className="aspect-[16/9] w-full object-cover"
          />
        )}
        <div>
          <h1 className="text-4xl font-medium md:text-5xl">{title}</h1>
          <p className="mt-6 text-sm">Cena samochodu</p>
          <p className="mt-2 text-4xl font-medium">{formatPrice(car.price)}</p>
          {phone && (
            <a
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="mt-5 block rounded-md bg-brand py-3 text-center text-sm font-semibold text-white hover:opacity-90"
            >
              Zadzwoń
            </a>
          )}
        </div>
      </div>

      <section className="container-page">
        <h2 className="text-3xl font-medium">Wszystko o tym samochodzie</h2>
        {car.description && <p className="mt-5 whitespace-pre-line leading-7">{car.description}</p>}
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <SpecTable title="Podstawowe informacje" rows={basic} />
          <SpecTable title="Silnik i napęd" rows={engine} />
        </div>
      </section>

      {features.length > 0 && (
        <section className="container-page pb-16 pt-14">
          <h2 className="text-3xl font-medium">Wyposażenie</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {features.map((group) => (
              <div key={group.id ?? group.sectionName}>
                <h3 className="text-xl font-medium">{group.sectionName}</h3>
                <ul className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  {group.items?.map((item) => (
                    <li key={item.id ?? item.name} className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

function SpecTable({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div>
      <h3 className="text-xl font-medium">{title}</h3>
      <dl className="mt-4">
        {rows
          .filter(([, v]) => v != null && v !== '')
          .map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-gray-300 py-3 text-sm">
              <dt className="text-gray-500">{k}</dt>
              <dd className="text-right font-semibold">{v}</dd>
            </div>
          ))}
      </dl>
    </div>
  )
}
