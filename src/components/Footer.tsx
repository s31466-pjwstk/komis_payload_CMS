export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-2">
        <div>
          <p className="text-2xl font-extrabold">
            <span className="text-blue-500">AUTO</span> KOMIS
          </p>
          <p className="mt-6 text-sm text-gray-400">© 2026 Auto Komis. Wszelkie prawa zastrzeżone.</p>
        </div>
        <div className="md:border-l md:border-gray-600 md:pl-8">
          <p className="text-sm text-gray-400">Kontakt</p>
          <a href="/kontakt" className="text-xl font-bold">
            Skontaktuj się z nami
          </a>
        </div>
      </div>
    </footer>
  )
}
