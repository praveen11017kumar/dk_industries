import { Link } from 'react-router'

import type { Article } from '../content'
import { cx } from '../lib/cx'
import { longDate } from '../lib/format'
import { Photo } from './Photo'

export function ArticleCard({ article, large }: { article: Article; large?: boolean }) {
  return (
    <article className={cx('group relative flex flex-col', large && 'lg:col-span-2')}>
      <Photo name={article.image} alt="" zoom className={cx('rounded-[18px]', large ? 'aspect-[16/9]' : 'aspect-[4/3]')} />
      <p className="mt-5 text-[14px] text-muted">
        {article.category}, {longDate(article.date)}
      </p>
      <h3 className={cx('mt-1.5 leading-tight font-medium tracking-[-0.025em] text-ink', large ? 'text-[28px]' : 'text-[21px]')}>
        <Link to={`/products/${article.slug}`} className="stretched rounded-[4px] after:absolute after:inset-0 hov:text-sea">
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{article.excerpt}</p>
    </article>
  )
}
