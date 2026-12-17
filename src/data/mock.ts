import type { Article, BodyType, JobOffer, Review, Vehicle } from '@/types'

const equipment = [
  {
    group: 'Komfort i wnętrze',
    items: [
      'Klimatyzacja automatyczna',
      'Podgrzewane fotele przednie',
      'Wielofunkcyjna kierownica',
      'Tempomat',
      'Elektryczne szyby',
      'Czujnik deszczu',
    ],
  },
  {
    group: 'Multimedia i bezpieczeństwo',
    items: [
      'Ekran dotykowy',
      'Apple CarPlay / Android Auto',
      'Bluetooth',
      'ABS i ESP',
      'Poduszki powietrzne',
      'Czujniki parkowania',
    ],
  },
]

type CarInput = Pick<
  Vehicle,
  | 'id'
  | 'slug'
  | 'brand'
  | 'model'
  | 'year'
  | 'price'
  | 'mileage'
  | 'fuelType'
  | 'transmission'
  | 'bodyType'
  | 'image'
> &
  Partial<Vehicle>

const car = (c: CarInput): Vehicle => ({
  status: 'available',
  seats: 5,
  color: 'Srebrny',
  version: 'Style',
  engineVersion: '2.0 TDI',
  engineCapacity: 1968,
  enginePower: 150,
  equipment,
  ...c,
})

export const vehicles: Vehicle[] = [
  car({
    id: '1',
    slug: 'skoda-octavia-2020',
    brand: 'Skoda',
    model: 'Octavia',
    year: 2020,
    price: 69900,
    mileage: 142000,
    fuelType: 'Diesel',
    transmission: 'Manualna',
    bodyType: 'Kombi',
    image: '/cars/skoda2020.jpg',
  }),
  car({
    id: '2',
    slug: 'toyota-corolla-2021',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2021,
    price: 83900,
    mileage: 76000,
    fuelType: 'Hybryda',
    transmission: 'Automatyczna',
    bodyType: 'Hatchback',
    color: 'Biały',
    version: 'Comfort',
    engineVersion: '1.8 Hybrid',
    engineCapacity: 1798,
    enginePower: 122,
    image: '/cars/toyota2021.jpg',
  }),
  car({
    id: '3',
    slug: 'volkswagen-tiguan-2020',
    brand: 'Volkswagen',
    model: 'Tiguan',
    year: 2020,
    price: 99900,
    mileage: 118000,
    fuelType: 'Diesel',
    transmission: 'Automatyczna',
    bodyType: 'SUV',
    color: 'Granatowy',
    image: '/cars/tiguan2021.jpg',
  }),
  car({
    id: '4',
    slug: 'bmw-seria-3-2019',
    brand: 'BMW',
    model: 'Seria 3',
    year: 2019,
    price: 109900,
    mileage: 96000,
    fuelType: 'Diesel',
    transmission: 'Automatyczna',
    bodyType: 'Sedan',
    color: 'Szary',
    version: 'Sport Line',
    engineVersion: '320d',
    engineCapacity: 1995,
    image: '/cars/bmw3.jpg',
  }),
  car({
    id: '5',
    slug: 'bmw-seria-3-2018',
    brand: 'BMW',
    model: 'Seria 3',
    year: 2018,
    price: 97900,
    mileage: 134000,
    fuelType: 'Diesel',
    transmission: 'Automatyczna',
    bodyType: 'Sedan',
    color: 'Czarny',
    engineVersion: '320d',
    engineCapacity: 1995,
    image: '/cars/bmw3.jpg',
  }),
  car({
    id: '6',
    slug: 'audi-a5-2019',
    brand: 'Audi',
    model: 'A5',
    year: 2019,
    price: 124900,
    mileage: 88000,
    fuelType: 'Benzyna',
    transmission: 'Automatyczna',
    bodyType: 'Coupe',
    color: 'Czerwony',
    version: 'S line',
    engineVersion: '2.0 TFSI',
    engineCapacity: 1984,
    enginePower: 190,
    image: '/cars/audi2019.jpg',
  }),
  car({
    id: '7',
    slug: 'ford-tourneo-custom-2018',
    brand: 'Ford',
    model: 'Tourneo Custom',
    year: 2018,
    price: 89900,
    mileage: 165000,
    fuelType: 'Diesel',
    transmission: 'Manualna',
    bodyType: 'Van',
    color: 'Biały',
    seats: 9,
    engineVersion: '2.0 TDCi',
    engineCapacity: 1996,
    enginePower: 130,
    image: '/cars/tourneo2018.jpg',
  }),
  car({
    id: '8',
    slug: 'ford-focus-2021',
    brand: 'Ford',
    model: 'Focus',
    year: 2021,
    price: 61900,
    mileage: 59000,
    fuelType: 'Benzyna',
    transmission: 'Manualna',
    bodyType: 'Hatchback',
    color: 'Niebieski',
    version: 'Titanium',
    engineVersion: '1.0 EcoBoost',
    engineCapacity: 999,
    enginePower: 125,
    image: '/cars/ford2021.jpg',
  }),
]

export const bodyTypes: BodyType[] = ['SUV', 'Kombi', 'Sedan', 'Hatchback', 'Coupe', 'Van'].map(
  (name) => ({
    slug: name.toLowerCase(),
    name,
    image: '/cars/car.jpg', // docelowo coverImage z kolekcji BodyTypes
  }),
)

export const popularBrands = ['Toyota', 'Volkswagen', 'Skoda', 'BMW', 'Audi', 'Ford']

export const reviews: Review[] = [
  {
    id: '1',
    author: 'Michał W.',
    rating: 5,
    content:
      'Profesjonalne podejście, uczciwe warunki i pomoc na każdym etapie. Zdecydowanie polecam Auto Komis!',
  },
  {
    id: '2',
    author: 'Anna K.',
    rating: 5,
    content:
      'Samochód dokładnie taki, jak w ogłoszeniu. Wszystkie formalności załatwione w jeden dzień.',
  },
  {
    id: '3',
    author: 'Tomasz P.',
    rating: 5,
    content:
      'Rzetelna informacja o historii auta i uczciwa wycena. Do komisu wrócę przy następnym zakupie.',
  },
]

const articleContent = [
  {
    heading: 'Zacznij od dobrego przygotowania',
    paragraphs: [
      'Zanim umówisz oględziny, określ, do czego potrzebujesz samochodu. Codzienne dojazdy po mieście, rodzinne wyjazdy i regularne trasy stawiają przed autem różne wymagania. Zapisz najważniejsze kryteria i porównuj egzemplarze według tej samej listy.',
      'Poproś sprzedającego o numer VIN i historię serwisową, a przed spotkaniem sprawdź je w ogólnodostępnych rejestrach.',
    ],
  },
  {
    heading: 'Nie pomijaj jazdy próbnej',
    paragraphs: [
      'Jeśli to możliwe, rozpocznij od zimnego silnika. Zwróć uwagę na dźwięki z zawieszenia, pracę skrzyni biegów i zachowanie hamulców.',
    ],
  },
]

const excerpt =
  'Od pierwszych oględzin po jazdę próbną. Zobacz, na co zwrócić uwagę, żeby wybrać auto z głową.'

const articleSeeds: [string, string, string][] = [
  ['jak-sprawdzic-samochod-uzywany', 'Jak sprawdzić samochód używany przed zakupem?', 'Porównania'],
  ['diesel-czy-benzyna', 'Diesel czy benzyna – co wybrać do miasta?', 'Zakup samochodu'],
  ['hybryda-czy-elektryk', 'Hybryda czy elektryk? Porównanie kosztów', 'Porównania'],
  [
    'przeglad-przed-zakupem',
    'Przegląd przed zakupem – jak zaoszczędzić na naprawach',
    'Zakup samochodu',
  ],
  ['jak-dbac-o-skrzynie-biegow', 'Jak dbać o skrzynię biegów, żeby służyła latami', 'Eksploatacja'],
  ['kiedy-wymieniac-opony', 'Kiedy wymieniać opony i na jakie zwrócić uwagę', 'Eksploatacja'],
  [
    'finansowanie-zakupu-auta',
    'Kredyt, leasing czy gotówka? Jak sfinansować auto',
    'Zakup samochodu',
  ],
  ['suv-czy-kombi', 'SUV czy kombi – które nadwozie sprawdzi się lepiej?', 'Porównania'],
]

export const articles: Article[] = articleSeeds.map(([slug, title, category], i) => ({
  id: String(i + 1),
  slug,
  title,
  category,
  excerpt,
  image: '/cars/tiguan.jpg',
  content: articleContent,
}))

const jobTexts = {
  responsibilities: [
    'Przygotowywanie ofert i aktualizowanie informacji o samochodach.',
    'Obsługa klientów w salonie i telefonicznie.',
    'Prezentacja pojazdów i organizacja jazd próbnych.',
    'Dbanie o porządek na placu i w salonie.',
  ],
  requirements: [
    'Doświadczenie w pracy z klientem.',
    'Prawo jazdy kategorii B.',
    'Komunikatywność i kultura osobista.',
    'Zaangażowanie i umiejętność pracy w zespole.',
  ],
  niceToHave: [
    'Znajomość rynku motoryzacyjnego.',
    'Doświadczenie w sprzedaży samochodów.',
    'Znajomość języka angielskiego.',
  ],
}

const intro =
  'Lubisz motoryzację i rozmowy z ludźmi? Na tym stanowisku pomożesz klientom znaleźć samochód dopasowany do ich potrzeb. Będziesz towarzyszyć im od pierwszego kontaktu, przez prezentację auta i jazdę próbną, aż po jego odbiór.'

const jobSeeds: [string, string, string, string, string, string][] = [
  [
    'doradca-sprzedazy',
    'Doradca / Doradczyni ds. sprzedaży samochodów',
    'Sprzedaż',
    'Stacjonarnie',
    'Umowa o pracę',
    'Pełny etat',
  ],
  [
    'mechanik-samochodowy',
    'Mechanik samochodowy',
    'Serwis',
    'Stacjonarnie',
    'Umowa o pracę',
    'Pełny etat',
  ],
  [
    'doradca-serwisowy',
    'Doradca serwisowy',
    'Serwis',
    'Stacjonarnie',
    'Umowa o pracę',
    'Pełny etat',
  ],
  [
    'specjalista-marketingu',
    'Specjalista / Specjalistka ds. marketingu',
    'Marketing',
    'Hybrydowo',
    'B2B',
    'Pełny etat',
  ],
  [
    'obsluga-klienta',
    'Specjalista / Specjalistka ds. obsługi klienta',
    'Obsługa klienta',
    'Zdalnie',
    'Umowa zlecenie',
    'Część etatu',
  ],
  [
    'przygotowanie-pojazdow',
    'Pracownik przygotowania pojazdów',
    'Sprzedaż',
    'Stacjonarnie',
    'Umowa zlecenie',
    'Część etatu',
  ],
]

export const jobs: JobOffer[] = jobSeeds.map(
  ([slug, title, department, workMode, contractType, workload], i) => ({
    id: String(i + 1),
    slug,
    title,
    department,
    workMode,
    contractType,
    workload,
    intro,
    ...jobTexts,
  }),
)
