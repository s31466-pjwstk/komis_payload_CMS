import type { SelectHTMLAttributes } from 'react'
import { ChevronDownIcon } from './icons'

export const inputClass =
  'h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-sm outline-none placeholder:text-gray-500 focus:border-brand focus:ring-1 focus:ring-brand'

export function Select({
  className = '',
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={`${inputClass} appearance-none pr-9 ${className}`}>
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-600" />
    </div>
  )
}
