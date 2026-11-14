'use client'

import Image from 'next/image'
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

export function ExpandReveal() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const inset = useTransform(scrollYProgress, [0, 0.6], [30, 0])
  const radius = useTransform(scrollYProgress, [0, 0.6], [24, 0])
  const clip = useMotionTemplate`inset(${inset}% ${inset}% ${inset}% ${inset}% round ${radius}px)`
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1])
  const leftX = useTransform(scrollYProgress, [0, 0.6], ['0%', '-60%'])
  const rightX = useTransform(scrollYProgress, [0, 0.6], ['0%', '60%'])
  const captionOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1])
  const captionY = useTransform(scrollYProgress, [0.55, 0.8], [40, 0])

  return (
    <section ref={ref} className="relative h-[250vh]" aria-label="Featured story">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.div className="absolute inset-0" style={{ scale }}>
            <Image
              src="/images/couple-mandap.png"
              alt="Tamil wedding couple seated at a marigold decorated mandap in warm lamp light"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-background/30" />
        </motion.div>

        <div className="pointer-events-none relative z-10 flex w-full items-center justify-between px-5 font-serif text-[14vw] leading-none md:px-10 md:text-[9vw]">
          <motion.span style={{ x: leftX }}>Every</motion.span>
          <motion.span style={{ x: rightX }} className="italic text-primary">
            Frame
          </motion.span>
        </div>

        <motion.div
          style={{ opacity: captionOpacity, y: captionY }}
          className="absolute bottom-10 left-5 right-5 z-10 flex flex-col justify-between gap-4 md:left-10 md:right-10 md:flex-row md:items-end"
        >
          <p className="max-w-xl font-serif text-4xl leading-tight md:text-6xl">
            is a heirloom your <span className="italic">grandchildren</span> will hold.
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/80">Under the Mandap — Dindigul</p>
        </motion.div>
      </div>
    </section>
  )
}
