import type { ReactNode } from 'react'

import { About } from './pages/About'
import { Apply } from './pages/Apply'
import { Article } from './pages/Article'
import { Contact } from './pages/Contact'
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

export const routes: { path: string; element: ReactNode }[] = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/membership', element: <Membership /> },
  { path: '/membership/apply', element: <Apply /> },
  { path: '/racing', element: <Racing /> },
  { path: '/racing/enter', element: <RaceEntry /> },
  { path: '/events', element: <Events /> },
  { path: '/events/:slug', element: <EventDetail /> },
  { path: '/news', element: <News /> },
  { path: '/news/:slug', element: <Article /> },
  { path: '/marina', element: <Marina /> },
  { path: '/portal', element: <Portal /> },
  { path: '/contact', element: <Contact /> },
  { path: '/styleguide', element: <Styleguide /> },
  { path: '*', element: <NotFound /> },
]
