import type { Vehicle } from '@/payload-types'

export const fuelType = [
  { label: 'Benzyna', value: 'petrol' },
  { label: 'Diesel', value: 'diesel' },
  { label: 'Hybryda', value: 'hybrid' },
  { label: 'Elektryczny', value: 'electric' },
  { label: 'Benzyna + LPG', value: 'lpg' },
] satisfies { label: string; value: Vehicle['fuelType'] }[]

export const transmission = [
  { label: 'Manualna', value: 'manual' },
  { label: 'Automatyczna', value: 'automatic' },
] satisfies { label: string; value: Vehicle['transmission'] }[]
