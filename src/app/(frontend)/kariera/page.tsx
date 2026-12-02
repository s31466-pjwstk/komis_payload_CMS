import Link from 'next/link'
import { jobs } from '@/data/mock'

export default function CareerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <h1 className="text-5xl font-extrabold">Kariera</h1>
      <h2 className="mt-8 text-xl font-bold">
        Oferty pracy <span className="text-gray-500">({jobs.length})</span>
      </h2>
      <div className="mt-6 space-y-4">
        {jobs.map((j) => (
          <div key={j.id} className="flex flex-col gap-4 rounded-lg border border-gray-300 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold">{j.title}</h3>
              <p className="mt-3 text-sm text-gray-500">
                {j.workload} · {j.workMode} · {j.contractType}
              </p>
            </div>
            <Link href={`/kariera/${j.slug}`} className="rounded-md bg-brand px-5 py-3 text-center text-sm font-semibold text-white">
              Zobacz szczegóły
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
