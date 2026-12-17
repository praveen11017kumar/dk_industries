import { images } from '../content'
import { cx } from '../lib/cx'

/** The textured open-water backdrop shared by every page header. */
export function Seascape({ className, vignette = true }: { className?: string; vignette?: boolean }) {
  return (
    <div aria-hidden className={cx('absolute inset-0 overflow-hidden bg-sea', className)}>
      <img src={images.quarry} alt="" className="absolute inset-0 size-full animate-swell object-cover [filter:saturate(0.95)_contrast(0.7)_brightness(1.02)_blur(0.8px)]" />
      <div className="absolute inset-0 bg-sea/20 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,rgb(157_0_19/0.15)_0%,rgb(103_0_15/0.35)_60%,rgb(49_0_8/0.7)_100%)]" />
      {vignette && <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-abyss/45 to-transparent" />}
    </div>
  )
}
