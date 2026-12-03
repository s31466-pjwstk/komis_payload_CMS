import { ContactForm } from '@/components/ContactForm'

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold">Skontaktuj się z nami</h1>
        <p className="mt-3 text-gray-600">Napisz do nas wiadomość, a odezwiemy się do Ciebie.</p>
        <ul className="mt-6 space-y-4 text-sm">
          <li><b>Pomocny zespół</b><br />Chętnie odpowiemy na Twoje pytania!</li>
          <li><b>Szybka odpowiedź</b><br />Dostaniesz ją w ciągu 1 dnia roboczego.</li>
        </ul>
        <h2 className="mt-10 text-3xl font-extrabold">Bezpośredni kontakt</h2>
        <p className="mt-4">kontakt@autokomis.example</p>
        <p>+48 999 111 222</p>
      </div>
      <ContactForm />
    </div>
  )
}
