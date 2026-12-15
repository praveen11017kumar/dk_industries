import type { ReactNode } from 'react'
import { Navigate, useLocation, useParams } from 'react-router'

import { About } from './pages/About'
import { Application } from './pages/Application'
import { Article } from './pages/Article'
import { Contact } from './pages/Contact'
import { BusinessDetail } from './pages/BusinessDetail'
import { EventDetail } from './pages/EventDetail'
import { Events } from './pages/Events'
import { Home } from './pages/Home'
import { Marina } from './pages/Marina'
import { Membership } from './pages/Membership'
import { News } from './pages/News'
import { NotFound } from './pages/NotFound'
import { Portal } from './pages/Portal'
import { RaceEntry } from './pages/RaceEntry'
import { Racing } from './pages/Racing'
import { Styleguide } from './pages/Styleguide'

function LegacyNewsRedirect() {
  const { slug } = useParams()
  const { search, hash } = useLocation()

  return (
    <Navigate
      to={{ pathname: slug ? `/products/${slug}` : '/products', search, hash }}
      replace
    />
  )
}

export const routes: { path: string; element: ReactNode }[] = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/application', element: <Application /> },
  { path: '/business/:slug', element: <BusinessDetail /> },
  { path: '/membership', element: <Membership /> },
  { path: '/racing', element: <Racing /> },
  { path: '/racing/enter', element: <RaceEntry /> },
  { path: '/events', element: <Events /> },
  { path: '/events/:slug', element: <EventDetail /> },
  { path: '/products', element: <News /> },
  { path: '/products/:slug', element: <Article /> },
  { path: '/news', element: <LegacyNewsRedirect /> },
  { path: '/news/:slug', element: <LegacyNewsRedirect /> },
  { path: '/marina', element: <Marina /> },
  { path: '/portal', element: <Portal /> },
  { path: '/contact', element: <Contact /> },
  { path: '/styleguide', element: <Styleguide /> },
  { path: '*', element: <NotFound /> },
]
