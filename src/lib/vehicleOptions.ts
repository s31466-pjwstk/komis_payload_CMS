import { fuelType, transmission } from './options'

export const fuelTypes = Object.fromEntries(fuelType.map((value) => [value, value]))

export const transmissions = Object.fromEntries(transmission.map((value) => [value, value]))