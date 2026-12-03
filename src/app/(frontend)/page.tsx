import Link from 'next/link'
import { CarCard } from '@/components/CarCard'
import { vehicles } from '@/data/mock'

export default function Home() {
  return (
    <>
      <section className="bg-blue-50 py-20 text-center">
        <h1 className="text-5xl font-extrabold">Znajdź swoje następne auto</h1>
        <p className="mt-4 text-gray-600">Sprawdzone samochody używane w uczciwych cenach.</p>
        <Link href="/samochody" className="mt-8 inline-block rounded-md bg-brand px-8 py-3 font-semibold text-white">
          Zobacz samochody
        </Link>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-3xl font-extrabold">Polecane</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </section>
    </>
  )
}
