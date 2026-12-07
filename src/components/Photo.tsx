import { images, type ImageKey } from '../content'
import { cx } from '../lib/cx'

/** Every photograph goes through here, so swapping `images` in content.ts re-skins the site. */
export function Photo({ name, alt, className, zoom, eager, sizes }: { name: ImageKey; alt: string; className?: string; zoom?: boolean; eager?: boolean; sizes?: string }) {
  return (
    <div className={cx('relative overflow-hidden bg-sand-2', className)}>
      <img
        src={images[name]}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        sizes={sizes}
        className={cx('absolute inset-0 size-full object-cover', zoom && 'transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover:scale-[1.04]')}
      />
    </div>
  )
}
