import { Check, ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

const control =
  'w-full rounded-[10px] border bg-shell px-4 text-[15px] text-ink placeholder:text-faint transition-[border-color,box-shadow] duration-(--duration-fast) hov:border-ink-2/50 focus:border-sea focus:shadow-[0_0_0_3px_rgb(23_73_124_/_0.16)] focus:outline-none disabled:cursor-not-allowed disabled:bg-sand disabled:text-faint'

function controlClass(error?: string) {
  return cx(control, error ? 'border-danger' : 'border-line-strong')
}

type Wrap = { label: string; hint?: string; error?: string; optional?: boolean; className?: string; children: (ids: { id: string; describedBy?: string }) => ReactNode }

export function FieldWrap({ label, hint, error, optional, className, children }: Wrap) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errId = error ? `${id}-err` : undefined
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="flex items-baseline justify-between text-[14px] font-medium text-ink-2">
        {label}
        {optional && <span className="text-[13px] font-normal text-muted">Optional</span>}
      </label>
      {children({ id, describedBy })}
      {hint && !error && (
        <p id={hintId} className="text-[13px] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} role="alert" className="text-[13px] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

type Base = { label: string; hint?: string; error?: string; optional?: boolean; wrapClassName?: string; 'data-force'?: string }

export function Input({ label, hint, error, optional, wrapClassName, className, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldWrap label={label} hint={hint} error={error} optional={optional} className={wrapClassName}>
      {({ id, describedBy }) => <input id={id} aria-invalid={!!error || undefined} aria-describedby={describedBy} className={cx(controlClass(error), 'h-12', className)} {...rest} />}
    </FieldWrap>
  )
}

export function Textarea({ label, hint, error, optional, wrapClassName, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldWrap label={label} hint={hint} error={error} optional={optional} className={wrapClassName}>
      {({ id, describedBy }) => <textarea id={id} rows={5} aria-invalid={!!error || undefined} aria-describedby={describedBy} className={cx(controlClass(error), 'resize-y py-3 leading-relaxed', className)} {...rest} />}
    </FieldWrap>
  )
}

export function Select({ label, hint, error, optional, wrapClassName, className, options, placeholder, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly (string | { value: string; label: string })[]; placeholder?: string }) {
  return (
    <FieldWrap label={label} hint={hint} error={error} optional={optional} className={wrapClassName}>
      {({ id, describedBy }) => (
        <div className="relative">
          <select id={id} aria-invalid={!!error || undefined} aria-describedby={describedBy} className={cx(controlClass(error), 'h-12 appearance-none pr-11', className)} {...rest}>
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((o) => {
              const opt = typeof o === 'string' ? { value: o, label: o } : o
              return (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              )
            })}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
        </div>
      )}
    </FieldWrap>
  )
}

export function Checkbox({ label, error, className, ...rest }: { label: ReactNode; error?: string; className?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="group flex min-h-10 cursor-pointer items-start gap-3 text-[15px] leading-snug text-ink-2">
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            id={id}
            type="checkbox"
            aria-invalid={!!error || undefined}
            aria-describedby={error ? `${id}-err` : undefined}
            className={cx('peer size-5 cursor-pointer appearance-none rounded-[6px] border bg-shell transition-colors checked:border-navy checked:bg-navy disabled:cursor-not-allowed disabled:opacity-50', error ? 'border-danger' : 'border-line-strong')}
            {...rest}
          />
          <Check aria-hidden strokeWidth={3} className="pointer-events-none absolute size-3.5 text-foam opacity-0 peer-checked:opacity-100" />
        </span>
        <span className="pt-px">{label}</span>
      </label>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1 pl-8 text-[13px] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
