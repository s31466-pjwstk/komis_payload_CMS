import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { BriefcaseIcon, BuildingIcon, ClockIcon } from '@/components/icons'
import { jobs } from '@/data/mock'

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = jobs.find((j) => j.slug === slug)
  if (!job) notFound()

  const info = [
    { label: 'Dział', value: job.department, Icon: BriefcaseIcon },
    { label: 'Tryb pracy', value: job.workMode, Icon: BuildingIcon },
    { label: 'Rodzaj umowy', value: job.contractType, Icon: BriefcaseIcon },
    { label: 'Wymiar pracy', value: job.workload, Icon: ClockIcon },
  ]

  const sections = [
    { title: 'Twoje zadania', items: job.responsibilities },
    { title: 'Czego oczekujemy', items: job.requirements },
    { title: 'Mile widziane', items: job.niceToHave },
  ].filter((s) => s.items.length > 0)

  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Strona główna', href: '/' }, { label: 'Kariera', href: '/kariera' }, { label: job.department }]}
      />

      <div className="border-b border-gray-200">
        <h1 className="container-page max-w-[1248px] py-10 text-4xl font-medium leading-tight md:text-5xl">
          <span className="block max-w-2xl">{job.title}</span>
        </h1>
      </div>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-[15px] leading-6">{job.intro}</p>
          {sections.map((s) => (
            <section key={s.title} className="mt-6">
              <h2 className="text-2xl font-medium">{s.title}</h2>
              <ul className="mt-3 space-y-2 text-[15px] text-gray-600">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-gray-200 bg-white">
          <div className="p-6">
            <h2 className="text-xl font-medium">Informacje o ofercie</h2>
            <dl className="mt-6 space-y-5">
              {info.map(({ label, value, Icon }) => (
                <div key={label}>
                  <dt className="flex items-center gap-2 text-sm text-gray-500">
                    <Icon className="size-4" />
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="border-t border-gray-200 p-3">
            <Link
              href="/kontakt"
              className="block rounded-md bg-brand py-2.5 text-center text-sm font-semibold text-white hover:opacity-90"
            >
              Skontaktuj się z nami
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}
