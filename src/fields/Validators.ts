import type { FieldHook, Validate } from 'payload'

export class Validators {
  static trimString: FieldHook<any, string | null | undefined> = ({ value }) =>
    typeof value === 'string' ? value.trim() : value

  static normalizeVin: FieldHook<any, string | null | undefined> = ({ value }) =>
    typeof value === 'string' ? value.trim().toUpperCase().replace(/\s+/g, '') : value

  static slug: Validate<string | null | undefined> = (value) => {
    if (!value) return true
    if (/\s/.test(value)) return 'Slug nie może zawierać białych znaków.'
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
      return 'Użyj małych liter, cyfr i myślników (np. audi-a4-2020).'
    }
    return true
  }

  static year: Validate<number | null | undefined> = (value) => {
    if (value == null) return true
    const maxYear = new Date().getFullYear() + 1
    if (!Number.isInteger(value) || value < 1950 || value > maxYear) {
      return `Rok produkcji musi być liczbą całkowitą w zakresie 1950-${maxYear}.`
    }
    return true
  }

  static positiveNumber = (label: string): Validate<number | null | undefined> => (value) => {
    if (value == null) return true
    if (typeof value !== 'number' || Number.isNaN(value) || value <= 0) {
      return `${label} musi być większe od 0.`
    }
    return true
  }

  static nonNegativeNumber = (label: string): Validate<number | null | undefined> => (value) => {
    if (value == null) return true
    if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
      return `${label} nie może być ujemne.`
    }
    return true
  }

  static seats: Validate<number | null | undefined> = (value) => {
    if (value == null) return true
    if (!Number.isInteger(value) || value < 1 || value > 99) {
      return 'Liczba miejsc musi być liczbą całkowitą w zakresie 1-99.'
    }
    return true
  }

  static vin: Validate<string | null | undefined> = (value) => {
    if (!value) return true
    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(value)) {
      return 'Numer VIN musi mieć 17 znaków (bez I, O, Q oraz spacji).'
    }
    return true
  }

  static phone9: Validate<string | null | undefined> = (value) => {
    if (!value) return true
    const digitsOnly = value.replace(/\s+/g, '')
    if (!/^\d{9}$/.test(digitsOnly)) {
      return 'Numer telefonu musi składać się dokładnie z 9 cyfr.'
    }
    return true
  }

  static email: Validate<string | null | undefined> = (value) => {
    if (!value) return true
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return 'Podaj poprawny adres e-mail.'
    }
    return true
  }

  static notSelfRelated: Validate<unknown> = (value, { id, siblingData }) => {
    const currentId = id ?? (siblingData as { id?: string | number } | undefined)?.id
    if (!currentId || !value) return true

    const extractId = (item: unknown): string | number | undefined => {
      if (typeof item === 'string' || typeof item === 'number') return item
      if (typeof item === 'object' && item !== null && 'id' in item) {
        return (item as { id?: string | number }).id
      }
      return undefined
    }

    if (Array.isArray(value)) {
      const hasSelf = value.some((item) => String(extractId(item)) === String(currentId))
      return hasSelf ? 'Rekord nie może powiązać samego siebie.' : true
    }

    return String(extractId(value)) === String(currentId)
      ? 'Rekord nie może powiązać samego siebie.' : true
  }
}