'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { contact } from '@/lib/site-data'
import { ease } from './reveal'
import { useSite } from './site-provider'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#packages', label: 'Packages' },
  { href: '#enquire', label: 'Enquire' },
]

export function Nav() {
  const { loaded, scrollTo } = useSite()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 200 && !open)
    setScrolled(y > 40)
  })

  const go = (href: string) => {
    setOpen(false)
    scrollTo(href)
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: '-100%' }}
        animate={{ y: loaded && !hidden ? '0%' : '-100%' }}
        transition={{ duration: 0.8, ease, delay: loaded && !scrolled ? 0.9 : 0 }}
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex items-center justify-between px-5 py-4 transition-colors duration-500 md:px-10 md:py-5 ${
            scrolled && !open ? 'bg-background/70 backdrop-blur-md' : ''
          }`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              go('#top')
            }}
            className="font-serif text-2xl tracking-tight"
          >
            Monu<span className="italic text-primary"> Clicks</span>
          </a>

          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="group relative block overflow-hidden text-xs uppercase tracking-[0.25em]"
                >
                  <span className="block transition-transform duration-500 group-hover:-translate-y-full">{l.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full text-primary transition-transform duration-500 group-hover:translate-y-0"
                  >
                    {l.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href={contact.phoneHref}
            className="hidden rounded-full border border-foreground/30 px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground md:block"
          >
            Book a date
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} className="block h-px w-7 bg-foreground" />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -3 : 0 }} className="block h-px w-7 bg-foreground" />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-card px-5 pb-10 pt-28"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.9, ease }}
          >
            <ul className="flex flex-col gap-2">
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.href)
                    }}
                    className="flex items-baseline gap-4 font-serif text-6xl"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.07 }}
                  >
                    <span className="font-sans text-xs text-primary">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="space-y-1 text-sm text-muted-foreground">
              <a href={contact.phoneHref} className="block text-foreground">
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className="block">
                {contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
