import type { Article, JobOffer, Vehicle } from '@/types'

const equipment = [
  { group: 'Komfort i wnętrze', items: ['Klimatyzacja automatyczna', 'Podgrzewane fotele przednie', 'Wielofunkcyjna kierownica'] },
  { group: 'Multimedia', items: ['Ekran dotykowy', 'Apple CarPlay / Android Auto', 'Bluetooth'] },
  { group: 'Bezpieczeństwo', items: ['ABS i ESP', 'Poduszki powietrzne', 'Czujniki parkowania'] },
  { group: 'Nadwozie i oświetlenie', items: ['Felgi aluminiowe', 'Relingi dachowe', 'Światła LED'] },
]

export const vehicles: Vehicle[] = [
  { id: '1', slug: 'skoda-octavia-2020', status: 'available', brand: 'Škoda', model: 'Octavia', version: 'Style', year: 2020, price: 69900, mileage: 142000, fuelType: 'Diesel', transmission: 'Manualna', bodyType: 'Kombi', enginePower: 150, engineCapacity: 1968, color: 'Srebrny metalik', seats: 5, image: '/cars/skoda2020.jpg', equipment },
  { id: '2', slug: 'toyota-corolla-2021', status: 'available', brand: 'Toyota', model: 'Corolla', year: 2021, price: 83900, mileage: 76000, fuelType: 'Hybryda', transmission: 'Automatyczna', bodyType: 'Kombi', enginePower: 122, engineCapacity: 1798, color: 'Biały', seats: 5, image: '/cars/toyota2021.jpg', equipment },
  { id: '3', slug: 'volkswagen-tiguan-2020', status: 'reserved', brand: 'Volkswagen', model: 'Tiguan', year: 2020, price: 99900, mileage: 118000, fuelType: 'Diesel', transmission: 'Automatyczna', bodyType: 'SUV', enginePower: 150, engineCapacity: 1968, color: 'Granatowy', seats: 5, image: '/cars/tiguan2021.jpg', equipment },
]

export const articles: Article[] = [
  {
    id: '1', slug: 'jak-sprawdzic-samochod-uzywany', category: 'Porównania', image: '/cars/tiguan.jpg',
    title: 'Jak sprawdzić samochód używany przed zakupem?',
    excerpt: 'Od pierwszych oględzin po jazdę próbną. Zobacz, na co zwrócić uwagę, żeby wybrać auto z głową.',
    content: [
      { heading: 'Zacznij od dobrego przygotowania', paragraphs: ['Zanim umówisz oględziny, określ, do czego potrzebujesz samochodu.', 'Poproś sprzedającego o numer VIN i historię serwisową.'] },
      { heading: 'Nie pomijaj jazdy próbnej', paragraphs: ['Jeśli to możliwe, rozpocznij od zimnego silnika.'] },
    ],
  },
]

export const jobs: JobOffer[] = [
  { id: '1', slug: 'doradca-sprzedazy', title: 'Doradca / Doradczyni ds. sprzedaży samochodów', department: 'Sprzedaż', workMode: 'Stacjonarnie', contractType: 'Umowa o pracę', workload: 'Pełny etat' },
]
