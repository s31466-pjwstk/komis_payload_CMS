import Link from 'next/link'
import { BriefcaseIcon, ClockIcon, MapPinIcon } from '@/components/icons'
import { jobs } from '@/data/mock'
import { getJobOffers } from '../queries/actions'

export default async function CareerPage() {
  const jobs = await getJobOffers()

  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-medium md:text-5xl">Kariera</h1>
      <p className="mt-2 text-lg">Oferty pracy ({jobs.length})</p>

      <div className="mt-8 space-y-6">
        {jobs.map((j) => (
          <div
            key={j.id}
            className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="text-xl font-medium md:text-2xl">{j.title}</h2>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <ClockIcon className="size-4" />
                  Wymiar pracy: <span>{j.workload}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPinIcon className="size-4" />
                  Tryb pracy: <span>{j.workMode}</span>
                </li>
                <li className="flex items-center gap-2">
                  <BriefcaseIcon className="size-4" />
                  Rodzaj umowy: <span>{j.contractType}</span>
                </li>
              </ul>
            </div>
            <Link
              href={`/kariera/${j.id}`}
              className="shrink-0 rounded-md bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white hover:opacity-90"
            >
              Zobacz szczegóły
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
