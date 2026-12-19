import { photos } from '../photos'

type ImgProps = {
  name: keyof typeof photos | string
  alt: string
  sizes?: string
  eager?: boolean
  className?: string
}

/** Responsive WebP image with intrinsic size (no layout shift) and a blurred placeholder. */
export function Img({ name, alt, sizes = '100vw', eager = false, className }: ImgProps) {
  const p = photos[name]
  const srcSet = p.srcs.map(([w, s]) => `${s} ${w}w`).join(', ')
  return (
    <img
      className={className}
      src={p.srcs[0][1]}
      srcSet={srcSet}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      style={{ backgroundImage: `url(${p.blur})` }}
    />
  )
}
