'use client'

import { Select } from './ui'

export function SortSelect({ defaultValue }: { defaultValue: string }) {
  return (
    <Select
      name="sort"
      defaultValue={defaultValue}
      aria-label="Sortowanie"
      className="min-w-[240px]"
      onChange={(e) => e.currentTarget.form?.requestSubmit()}
    >
      <option value="newest">Sortuj: Najnowsze</option>
      <option value="price-asc">Sortuj: Cena rosnąco</option>
      <option value="price-desc">Sortuj: Cena malejąco</option>
    </Select>
  )
}
