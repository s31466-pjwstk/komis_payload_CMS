import Link from 'next/link'
import type { Vehicle } from '@/payload-types'
import { formatKm, formatPrice } from '@/lib/format'
import { fuelTypes } from '@/lib/vehicleOptions'

type CarCardProps = Pick<Vehicle, 'slug' | 'year' | 'fuelType' | 'mileage' | 'price'> & {
  image: string | null
  brand: string | null
  model: string | null
}

export function CarCard({ brand, fuelType, image, mileage, model, price, slug, year }: CarCardProps) {
  const href = `/samochody/${encodeURIComponent(slug)}`
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      {image && (
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <img src={image} alt="" className="aspect-[16/10] w-full object-cover" />
        </Link>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-medium">
          {[brand, model].filter(Boolean).join(' ') || slug}
        </h3>
        <p className="mt-2 text-[13px]">
          {year} · {formatKm(mileage)} · {fuelTypes[fuelType]}
        </p>
        <p className="mt-3 font-semibold">{formatPrice(price)}</p>
        <Link
          href={href}
          className="mt-4 block rounded-md bg-brand py-2.5 text-center text-sm font-semibold text-white hover:opacity-90"
        >
          Zobacz ofertę
        </Link>
      </div>
    </article>
  )
}
