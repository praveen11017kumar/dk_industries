import type { ElementType } from 'react'

import { cx } from '../lib/cx'

export type Phrase = { sans?: string; serif?: string }

/**
 * The house headline: a grotesque set tight, with an italic serif phrase
 * dropped in. `tone="sea"` adds the moonlit sheen used on the water.
 */
export function Headline({ phrase, as: Tag = 'h2', tone = 'sand', className, id }: { phrase: Phrase; as?: ElementType; tone?: 'sand' | 'sea'; className?: string; id?: string }) {
  return (
    <Tag id={id} className={cx('font-sans font-medium tracking-[-0.035em]', tone === 'sea' ? 'text-foam' : 'text-ink', className)}>
      {phrase.sans && <span className={tone === 'sea' ? 'text-sheen' : undefined}>{phrase.sans}</span>}
      {phrase.sans && phrase.serif && ' '}
      {phrase.serif && (
        <span className={cx('font-serif font-normal italic tracking-[-0.02em]', tone === 'sea' ? 'text-sheen-serif' : 'text-sea')}>{phrase.serif}</span>
      )}
    </Tag>
  )
}
