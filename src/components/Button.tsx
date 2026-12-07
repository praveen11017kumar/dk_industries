import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'solid' | 'glass' | 'outline' | 'ink' | 'line' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-[8px] font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-(--duration-fast) ease-(--ease-out-soft) press:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50'

export const buttonVariants: Record<ButtonVariant, string> = {
  solid: 'bg-foam text-ink shadow-button hov:bg-mist press:bg-haze',
  glass: 'border border-white/12 bg-white/16 text-foam backdrop-blur-md hov:bg-white/26 press:bg-white/32',
  outline: 'border border-white/50 text-foam hov:border-white hov:bg-white/10 press:bg-white/18',
  ink: 'bg-navy text-foam shadow-button hov:bg-sea press:bg-abyss',
  line: 'border border-ink/25 text-ink hov:border-ink hov:bg-ink/5 press:bg-ink/10',
  ghost: 'px-0! text-current underline-offset-[6px] decoration-1 hov:underline',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[14px]',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-[15px]',
}

type Common = {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  icon?: ReactNode
  iconRight?: ReactNode
  className?: string
  children: ReactNode
  'data-force'?: string
}

export function buttonClass(variant: ButtonVariant = 'solid', size: ButtonSize = 'md', className?: string) {
  return cx(base, buttonVariants[variant], sizes[size], className)
}

function Inner({ loading, icon, iconRight, children }: Pick<Common, 'loading' | 'icon' | 'iconRight' | 'children'>) {
  return (
    <>
      {loading ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  )
}

export function Button({ variant, size, loading, icon, iconRight, className, children, disabled, type = 'button', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass(variant, size, className)}
      {...rest}
    >
      <Inner loading={loading} icon={icon} iconRight={iconRight}>
        {children}
      </Inner>
    </button>
  )
}

export function ButtonLink({ to, variant, size, icon, iconRight, className, children, ...rest }: Common & { to: string; onClick?: () => void }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)} {...rest}>
      <Inner icon={icon} iconRight={iconRight}>
        {children}
      </Inner>
    </Link>
  )
}
