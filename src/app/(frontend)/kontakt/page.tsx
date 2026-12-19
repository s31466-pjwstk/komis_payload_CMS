import { ContactForm } from '@/components/ContactForm'
import { ClockIcon, MailIcon, PhoneIcon, SmileIcon, SwapIcon } from '@/components/icons'
import { site } from '@/data/site'
import { getGeneralData } from '../queries/actions'

const benefits = [
  { Icon: SmileIcon, title: 'Pomocny zespół', text: 'Chętnie odpowiemy na Twoje pytania!' },
  { Icon: ClockIcon, title: 'Szybka odpowiedź', text: 'Dostaniesz ją w ciągu 1 dnia roboczego' },
  { Icon: SwapIcon, title: 'Bez zobowiązań', text: 'Dopiero podpisanie umowy rozpoczyna współpracę' },
]

export default async function ContactPage() {
  const data = await getGeneralData()

  return (
    <div className="container-page grid gap-12 py-10 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-medium md:text-5xl">Skontaktuj się z nami</h1>
        <p className="mt-3 text-gray-500">Napisz do nas wiadomość, a odezwiemy się do Ciebie.</p>

        <ul className="mt-6 space-y-5">
          {benefits.map(({ Icon, title, text }) => (
            <li key={title} className="grid grid-cols-[1.5rem_1fr] gap-x-3">
              <Icon className="mt-1 size-5 text-brand" />
              <div>
                <p className="text-lg font-medium">{title}</p>
                <p className="mt-1 text-sm text-gray-500">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-3xl font-medium">Bezpośredni kontakt</h2>
        <ul className="mt-5 space-y-3 text-[15px]">
          <li className="flex items-center gap-3">
            <MailIcon className="size-5 text-brand" />
            <a href={`mailto:${data.email}`}>{data.email}</a>
          </li>
          <li className="flex items-center gap-3">
            <PhoneIcon className="size-5 text-brand" />
            <a href={`tel:${data.phone}`}>{data.phone}</a>
          </li>
        </ul>
      </div>
      <ContactForm />
    </div>
  )
}
