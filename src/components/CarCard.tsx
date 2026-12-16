import Link from 'next/link'
import type { Vehicle } from '@/types'
import { formatKm, formatPrice } from '@/lib/format'

export function CarCard({ car }: { car: Vehicle }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      <Link href={`/samochody/${car.slug}`} tabIndex={-1} aria-hidden="true">
        <img src={car.image} alt="" className="aspect-[16/10] w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-medium">
          {car.brand} {car.model}
        </h3>
        <p className="mt-2 text-[13px]">
          {car.year} · {formatKm(car.mileage)} · {car.fuelType}
        </p>
        <p className="mt-3 font-semibold">{formatPrice(car.price)}</p>
        <Link
          href={`/samochody/${car.slug}`}
          className="mt-4 block rounded-md bg-brand py-2.5 text-center text-sm font-semibold text-white hover:opacity-90"
        >
          Zobacz ofertę
        </Link>
      </div>
    </article>
  )
}
