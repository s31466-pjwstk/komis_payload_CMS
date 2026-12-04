import Link from 'next/link'

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="mx-auto max-w-7xl px-4 py-4 text-sm text-gray-500">
      {items.map((it, i) => (
        <span key={i}>
          {it.href ? <Link href={it.href}>{it.label}</Link> : <span className="text-ink">{it.label}</span>}
          {i < items.length - 1 && ' › '}
        </span>
      ))}
    </nav>
  )
}
