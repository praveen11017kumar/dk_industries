import { Check } from 'lucide-react'

import type { Tier } from '../content'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { Badge } from './Badge'
import { ButtonLink } from './Button'

export function TierCard({ tier }: { tier: Tier }) {
  const f = tier.featured
  return (
    <article className={cx('flex flex-col rounded-[22px] p-8', f ? 'on-sea bg-sea text-foam shadow-float' : 'border border-line bg-shell text-ink')}>
      <div className="flex items-center justify-between">
        <h3 className="text-[24px] font-medium tracking-[-0.025em]">{tier.name}</h3>
        {f && <Badge tone="glass">Most chosen</Badge>}
      </div>
      <p className={cx('mt-3 text-[15px] leading-relaxed', f ? 'text-mist' : 'text-muted')}>{tier.summary}</p>
      <p className="mt-8 flex items-baseline gap-2">
        <span className="text-[44px] leading-none font-medium tracking-[-0.04em]">{money(tier.price)}</span>
        <span className={cx('text-[15px]', f ? 'text-mist' : 'text-muted')}>a year</span>
      </p>
      <p className={cx('mt-2 text-[14px]', f ? 'text-mist' : 'text-muted')}>Entrance fee {money(tier.entrance)}, paid once</p>
      <ul className="mt-8 flex flex-1 flex-col gap-3">
        {tier.perks.map((p) => (
          <li key={p} className="flex gap-3 text-[15px]">
            <Check aria-hidden strokeWidth={1.75} className={cx('mt-0.5 size-4 shrink-0', f ? 'text-brass' : 'text-sea')} />
            {p}
          </li>
        ))}
      </ul>
      <ButtonLink to={`/membership/apply?tier=${tier.id}`} variant={f ? 'solid' : 'ink'} size="lg" className="mt-10">
        Apply for {tier.name}
      </ButtonLink>
    </article>
  )
}
