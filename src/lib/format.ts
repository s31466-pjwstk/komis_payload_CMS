export const formatPrice = (n: number) => `${n.toLocaleString('pl-PL')} zł`
export const formatKm = (n: number) => `${n.toLocaleString('pl-PL')} km`

export function pluralOffers(n: number) {
  const m10 = n % 10
  const m100 = n % 100
  if (n === 1) return '1 oferta'
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return `${n} oferty`
  return `${n} ofert`
}
