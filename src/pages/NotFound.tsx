import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { useTitle } from '../lib/useTitle'

export function NotFound() {
  useTitle('Page not found')
  return (
    <PageHero eyebrow="Error 404" title={{ sans: 'Off the', serif: 'chart' }} lead="This page has drifted out of the harbour. Try one of these instead.">
      <ButtonLink to="/" variant="solid" size="lg">
        Back to the club
      </ButtonLink>
      <ButtonLink to="/racing" variant="outline" size="lg">
        Racing
      </ButtonLink>
      <ButtonLink to="/contact" variant="outline" size="lg">
        Contact the harbour office
      </ButtonLink>
    </PageHero>
  )
}
