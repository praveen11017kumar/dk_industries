import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ icon: Icon, title, body, action }: { icon: LucideIcon; title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-[20px] border border-dashed border-line-strong bg-shell/60 px-6 py-12 text-center">
      <span className="round grid size-12 place-items-center rounded-full bg-sea/10 text-sea">
        <Icon aria-hidden strokeWidth={1.5} className="size-6" />
      </span>
      <h3 className="mt-5 text-[18px] font-medium tracking-[-0.015em] text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
