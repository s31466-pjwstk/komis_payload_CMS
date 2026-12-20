import type { Vehicle } from '@/payload-types'

export const fuelType = [
  'Benzyna',
  'Diesel',
  'Hybryda',
  'Elektryczny',
  'Benzyna + LPG',
] satisfies Vehicle['fuelType'][]

export const transmission = [
  'Manualna',
  'Automatyczna',
] satisfies Vehicle['transmission'][]