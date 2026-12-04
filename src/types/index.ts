export type Vehicle = {
  id: string
  slug: string
  status: 'available' | 'reserved' | 'sold'
  brand: string
  model: string
  version?: string
  year: number
  price: number
  mileage: number
  fuelType: 'Benzyna' | 'Diesel' | 'Hybryda' | 'Elektryczny' | 'LPG'
  transmission: 'Manualna' | 'Automatyczna'
  bodyType: string
  enginePower: number
  engineCapacity: number
  color: string
  seats?: number
  image: string
  equipment?: { group: string; items: string[] }[]
}

export type Article = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: { heading: string; paragraphs: string[] }[]
  category: string
  image: string
}

export type JobOffer = {
  id: string
  slug: string
  title: string
  department: string
  workMode: string
  contractType: string
  workload: string
}
