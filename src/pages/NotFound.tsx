import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { useTitle } from '../lib/useTitle'

export function NotFound() {
  useTitle('Page not found')
  return (
    <PageHero eyebrow="Error 404" title={{ sans: 'Page not', serif: 'found' }} lead="We couldn’t find the page you’re looking for. Explore our products or contact us for help.">
      <ButtonLink to="/" variant="solid" size="lg">
        Back to home
      </ButtonLink>
      <ButtonLink to="/products" variant="outline" size="lg">
        Explore products
      </ButtonLink>
    </PageHero>
  )
}
