import Link from 'next/link'
import type { Vehicle } from '@/types'
import { formatKm, formatPrice } from '@/lib/format'

const statusLabel = { available: 'Dostępny', reserved: 'Zarezerwowany', sold: 'Sprzedany' }
const statusColor = {
  available: 'bg-green-600',
  reserved: 'bg-amber-500',
  sold: 'bg-gray-600',
}

export function CarCard({ car }: { car: Vehicle }) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="relative">
        {/* zwykły <img> na czas makiet; na next/image przejdziecie przy integracji z mediami z CMS */}
        <img src={car.image} alt={`${car.brand} ${car.model}`} className="h-48 w-full object-cover" />
        <span className={`absolute left-2 top-2 rounded px-2 py-1 text-xs font-semibold text-white ${statusColor[car.status]}`}>
          {statusLabel[car.status]}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold">
          {car.brand} {car.model}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {car.year} · {formatKm(car.mileage)} · {car.fuelType}
        </p>
        <p className="mt-3 text-xl font-bold">{formatPrice(car.price)}</p>
        <Link
          href={`/samochody/${car.slug}`}
          className="mt-4 block rounded-md bg-brand py-2 text-center text-sm font-semibold text-white hover:opacity-90"
        >
          Zobacz ofertę
        </Link>
      </div>
    </article>
  )
}
