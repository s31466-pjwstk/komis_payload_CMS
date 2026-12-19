import Image from 'next/image'
import type { Article } from '@/payload-types'

type Props = {
  image: Article['coverImage']
  className: string
  sizes: string
}

export function ArticleCover({ image, className, sizes }: Props) {
  if (typeof image !== 'object' || !image?.url) return null

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        fill
        src={image.url}
        alt={image.alt || ''}
        sizes={sizes}
        className="object-cover"
        unoptimized={!image.url.startsWith('/api/media/file/')}
      />
    </div>
  )
}
