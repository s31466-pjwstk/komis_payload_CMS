import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { jobs } from '@/data/mock'

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = jobs.find((j) => j.slug === slug)
  if (!job) notFound()

  const info = [['Dział', job.department], ['Tryb pracy', job.workMode], ['Rodzaj umowy', job.contractType], ['Wymiar pracy', job.workload]]

  return (
    <>
      <div className="bg-blue-50">
        <Breadcrumbs items={[{ label: 'Strona główna', href: '/' }, { label: 'Kariera', href: '/kariera' }, { label: job.department }]} />
        <h1 className="mx-auto max-w-7xl px-4 pb-16 pt-8 text-5xl font-extrabold">{job.title}</h1>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4 text-gray-700">
          {/* TODO: opis z CMS (richText) */}
          <p>Lubisz motoryzację i rozmowy z ludźmi? Na tym stanowisku pomożesz klientom znaleźć samochód dopasowany do ich potrzeb.</p>
        </div>
        <aside className="h-fit rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold">Informacje o ofercie</h2>
          <dl className="mt-4 space-y-4">
            {info.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-gray-500">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/kontakt" className="mt-6 block rounded-md bg-brand py-3 text-center text-sm font-semibold text-white">
            Skontaktuj się z nami
          </Link>
        </aside>
      </div>
    </>
  )
}
