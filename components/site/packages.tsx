'use client'

import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { eventTypes, packages, type EventType, type Package } from '@/lib/site-data'
import { LineReveal, SectionLabel, easeOut } from './reveal'
import { useSite } from './site-provider'

function PackageCard({ pkg, eventType, index }: { pkg: Package; eventType: EventType; index: number }) {
  const { choosePackage } = useSite()
  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${mx}px ${my}px, rgb(201 164 106 / 0.16), transparent 70%)`
  const featured = pkg.tier === 'Gold'

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.7, ease: easeOut, delay: index * 0.1 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(e.clientX - r.left)
        my.set(e.clientY - r.top)
      }}
      onPointerLeave={() => {
        mx.set(-300)
        my.set(-300)
      }}
      className={`group relative flex flex-col overflow-hidden rounded-lg border p-8 md:p-10 ${
        featured ? 'border-primary/60 bg-card' : 'border-border bg-card/40'
      }`}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

      <div className="relative flex items-center justify-between">
        <h3 className="font-serif text-4xl">
          {pkg.tier}
          <span className="italic text-primary"> Package</span>
        </h3>
        {featured && (
          <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground">
            Most loved
          </span>
        )}
      </div>

      <p className="relative mt-8 flex items-baseline gap-1">
        <span className="font-serif text-3xl text-muted-foreground">₹</span>
        <span className="font-serif text-6xl tabular-nums md:text-7xl">{pkg.price}</span>
      </p>

      <div className="relative mt-8 h-px bg-border" />

      <div className="relative mt-8 space-y-6 text-sm">
        <div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">Crew & coverage</p>
          <ul className="space-y-2.5">
            {pkg.crew.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">Gifts & deliverables</p>
          <ul className="space-y-2.5 text-muted-foreground">
            {pkg.gifts.map((g) => (
              <li key={g} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-muted-foreground" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="min-h-10 flex-1" />
      <button
        type="button"
        onClick={() => choosePackage(eventType, pkg.tier)}
        className={`relative flex items-center justify-between overflow-hidden rounded-full px-6 py-4 text-xs uppercase tracking-[0.2em] transition-colors ${
          featured
            ? 'bg-primary text-primary-foreground hover:bg-foreground'
            : 'border border-border hover:border-primary hover:bg-primary hover:text-primary-foreground'
        }`}
      >
        Enquire for {pkg.tier}
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45"
          aria-hidden="true"
        />
      </button>
    </motion.article>
  )
}

export function Packages() {
  const [active, setActive] = useState<EventType>('Wedding')

  return (
    <section id="packages" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="packages-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-40 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[140px]"
      />
      <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
        <div>
          <SectionLabel index="04">Packages</SectionLabel>
          <h2 id="packages-title" className="mt-6 font-serif text-5xl leading-none md:text-8xl">
            <LineReveal>Choose your</LineReveal>
            <LineReveal delay={0.08}>
              <span className="italic text-primary">perfect</span> package
            </LineReveal>
          </h2>
        </div>
        <p className="max-w-sm text-muted-foreground leading-relaxed">
          Tailored for every celebration — pick your event and the coverage that fits your story. Every package can be
          customised.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Event type"
        className="relative mt-14 inline-flex flex-wrap gap-1 rounded-full border border-border p-1"
      >
        {eventTypes.map((e) => (
          <button
            key={e}
            role="tab"
            aria-selected={active === e}
            type="button"
            onClick={() => setActive(e)}
            className="relative rounded-full px-5 py-3 text-xs uppercase tracking-[0.15em]"
          >
            {active === e && (
              <motion.span
                layoutId="event-pill"
                className="absolute inset-0 rounded-full bg-foreground"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className={`relative ${active === e ? 'text-background' : 'text-muted-foreground'}`}>{e}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-12 grid gap-6 pb-6 lg:grid-cols-3" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div key={active} className="contents">
            {packages[active].map((pkg, i) => (
              <PackageCard key={`${active}-${pkg.tier}`} pkg={pkg} eventType={active} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
