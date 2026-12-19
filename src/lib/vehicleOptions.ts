import { fuelType, transmission } from './options'

export const fuelTypes = Object.fromEntries(fuelType.map(({ value, label }) => [value, label]))

export const transmissions = Object.fromEntries(
  transmission.map(({ value, label }) => [value, label]),
)
