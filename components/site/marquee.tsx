'use client'

import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'

const words = ['Weddings', 'Engagements', 'Receptions', 'Outdoor Shoots', 'Traditional', 'Candid', 'Cinematic Films']

export function Marquee() {
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { stiffness: 200, damping: 50 })
  const skew = useTransform(smooth, [-2000, 0, 2000], [-8, 0, 8], { clamp: true })

  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={`px-6 font-serif text-6xl md:px-10 md:text-8xl ${i % 2 ? 'italic text-outline' : ''}`}>
            {w}
          </span>
          <span aria-hidden="true" className="h-3 w-3 rotate-45 bg-primary" />
        </span>
      ))}
    </div>
  )

  return (
    <section aria-label="Services" className="overflow-hidden border-y border-border py-10 md:py-14">
      <motion.div style={{ skewX: skew }} className="flex w-max animate-marquee">
        {row}
        <div aria-hidden="true" className="flex">
          {row}
        </div>
      </motion.div>
    </section>
  )
}
