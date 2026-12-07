import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { nav, navActions } from '../content'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { ButtonLink } from './Button'
import { Container } from './Container'
import { Logo } from './Logo'
import { useFocusTrap } from './useFocusTrap'

function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [threshold])
  return scrolled
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cx(
    'relative rounded-[6px] py-2 text-[15px] tracking-[-0.01em] text-foam/95 transition-colors hov:text-foam',
    'after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-foam after:transition-transform after:duration-(--duration-base)',
    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hov:after:scale-x-100',
  )

export function Nav() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const drawer = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const member = useStore((s) => s.member)
  useFocusTrap(drawer, open, close)
  useEffect(() => close(), [pathname, close])

  return (
    <header className="on-sea fixed inset-x-0 top-0 z-50">
      <div className={cx('transition-[background-color,box-shadow,backdrop-filter] duration-(--duration-base)', scrolled ? 'bg-abyss/82 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl' : 'bg-transparent')}>
        <Container wide className={cx('flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] transition-[height] duration-(--duration-base)', scrolled ? 'h-[76px]' : 'h-[96px] lg:h-[112px]')}>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={linkClass}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="justify-self-start lg:justify-self-center">
            <Logo />
          </div>
          <div className="flex items-center justify-end gap-3">
            <div className="hidden lg:block">
              <ButtonLink to={navActions.portal.to} variant="outline" size="sm">
                {member ? 'My portal' : navActions.portal.label}
              </ButtonLink>
            </div>
            <div className="hidden sm:block">
              <ButtonLink to={navActions.join.to} variant="glass" size="sm">
                {navActions.join.label}
              </ButtonLink>
            </div>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-[10px] border border-white/30 text-foam hov:bg-white/10 lg:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={drawer}
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-abyss text-foam lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Container className="flex h-[96px] shrink-0 items-center justify-between">
              <Logo onClick={close} />
              <button type="button" aria-label="Close menu" onClick={close} className="grid size-11 place-items-center rounded-[10px] border border-white/30 hov:bg-white/10">
                <X aria-hidden className="size-5" />
              </button>
            </Container>
            <Container className="flex flex-1 flex-col pt-6 pb-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {[...nav, { label: 'Marina', to: '/marina' }, { label: 'Contact', to: '/contact' }].map((n, i) => (
                  <motion.div key={n.to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                    <NavLink to={n.to} className={({ isActive }) => cx('flex h-14 items-center border-b border-white/10 text-[26px] tracking-[-0.03em]', isActive ? 'text-foam' : 'text-mist')}>
                      {n.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <ButtonLink to={navActions.join.to} variant="solid" size="lg">
                  {navActions.join.label}
                </ButtonLink>
                <ButtonLink to={navActions.portal.to} variant="outline" size="lg">
                  {member ? 'My portal' : navActions.portal.label}
                </ButtonLink>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
