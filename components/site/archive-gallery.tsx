'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { photos, type Category } from '@/lib/site-data'
import { LineReveal, SectionLabel, ease, easeOut } from './reveal'

const filters: ('All' | Category)[] = ['All', 'Wedding', 'Rituals', 'Engagement', 'Reception', 'Outdoor']

export function ArchiveGallery() {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const [active, setActive] = useState<number | null>(null)

  const list = useMemo(() => (filter === 'All' ? photos : photos.filter((p) => p.category === filter)), [filter])

  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + list.length) % list.length)),
    [list.length],
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, step])

  const current = active !== null ? list[active] : null

  return (
    <section id="gallery" className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="gallery-title">
      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <SectionLabel index="03">The archive</SectionLabel>
          <h2 id="gallery-title" className="mt-6 font-serif text-5xl leading-none md:text-8xl">
            <LineReveal>Captured</LineReveal>
            <LineReveal delay={0.08}>
              <span className="italic text-primary">moments</span>
            </LineReveal>
          </h2>
        </div>

        <div role="tablist" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              type="button"
              onClick={() => setFilter(f)}
              className="relative rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors"
            >
              {filter === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className={`relative ${filter === f ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                {f}
              </span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.src}
              layout
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, ease: easeOut, delay: (i % 3) * 0.08 }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                data-cursor="View"
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-sm text-left"
              >
                <span className="sr-only">Open {p.title}</span>
                <div className={`relative ${p.orientation === 'landscape' ? 'aspect-[3/2]' : 'aspect-[3/4]'}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-all duration-[1.2s] ease-out group-hover:scale-110 group-hover:brightness-75"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-end justify-between p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-serif text-2xl">{p.title}</span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-primary">{p.category}</span>
                </div>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[80] flex flex-col bg-background/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between px-5 py-5 md:px-10">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <span className="text-primary">{String((active ?? 0) + 1).padStart(2, '0')}</span> /{' '}
                {String(list.length).padStart(2, '0')}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                autoFocus
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"
              >
                <X className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-5 md:px-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.src}
                  className="relative h-[70svh] w-full"
                  initial={{ clipPath: 'inset(10% 10% 10% 10%)', opacity: 0 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  exit={{ clipPath: 'inset(10% 10% 10% 10%)', opacity: 0 }}
                  transition={{ duration: 0.7, ease }}
                >
                  <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/60 transition-colors hover:bg-primary hover:text-primary-foreground md:left-8"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Previous photo</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/60 transition-colors hover:bg-primary hover:text-primary-foreground md:right-8"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Next photo</span>
              </button>
            </div>

            <div className="px-5 py-6 text-center md:px-10">
              <p className="font-serif text-3xl">{current.title}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-primary">{current.category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
