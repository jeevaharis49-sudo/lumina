'use client'

import Image from 'next/image'
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { LineReveal, ease } from './reveal'
import { useSite } from './site-provider'

export function Hero() {
  const { loaded, scrollTo } = useSite()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.35])
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const mx = useMotionValue(50)
  const my = useMotionValue(40)
  const smx = useSpring(mx, { stiffness: 60, damping: 20 })
  const smy = useSpring(my, { stiffness: 60, damping: 20 })
  const glow = useMotionTemplate`radial-gradient(600px circle at ${smx}% ${smy}%, rgb(201 164 106 / 0.18), transparent 60%)`
  const tiltX = useTransform(smy, [0, 100], [4, -4])
  const tiltY = useTransform(smx, [0, 100], [-4, 4])

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
      className="relative flex min-h-svh flex-col overflow-hidden px-5 pb-8 pt-28 md:px-10"
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(239 231 217) 1px, transparent 1px), linear-gradient(to bottom, rgb(239 231 217) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
        }}
      />

      <div className="relative flex flex-1 items-center justify-center">
        <motion.div
          className="absolute left-1/2 top-1/2 aspect-[3/4] w-[70vw] max-w-[440px] -translate-x-1/2 -translate-y-1/2 md:w-[30vw]"
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1200 }}
        >
          <motion.div
            className="arch relative h-full w-full overflow-hidden"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: loaded ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
            transition={{ duration: 1.6, ease, delay: 0.1 }}
          >
            <motion.div className="absolute inset-0" style={{ scale: imgScale, y: imgY }}>
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.4 }}
                animate={{ scale: loaded ? 1 : 1.4 }}
                transition={{ duration: 2.2, ease }}
              >
                <Image
                  src="/images/hero-bride.png"
                  alt="Tamil bride in a maroon Kanchipuram silk saree photographed by Monu Clicks"
                  fill
                  priority
                  sizes="(min-width: 768px) 30vw, 70vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            className="arch absolute -inset-3 -z-10 border border-primary/40"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.9 }}
            transition={{ duration: 1.4, ease, delay: 0.6 }}
          />
        </motion.div>

        <motion.h1
          style={{ y: titleY, opacity: fade }}
          className="pointer-events-none relative z-10 w-full font-serif text-[18vw] leading-[0.85] tracking-tight mix-blend-difference md:text-[12.5vw]"
        >
          <LineReveal animateNow={loaded} delay={0.35}>
            Capturing
          </LineReveal>
          <LineReveal animateNow={loaded} delay={0.45} className="text-right">
            <span className="italic">Timeless</span>
          </LineReveal>
          <LineReveal animateNow={loaded} delay={0.55}>
            Moments
          </LineReveal>
        </motion.h1>
      </div>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mt-6 grid grid-cols-2 items-end gap-6 text-xs uppercase tracking-[0.25em] text-muted-foreground md:grid-cols-3"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="max-w-[18rem] normal-case tracking-normal text-sm leading-relaxed text-foreground/80"
        >
          Professional photography for your special days — weddings, engagements & receptions.
        </motion.p>
        <motion.button
          type="button"
          onClick={() => scrollTo('#work')}
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="hidden items-center justify-center gap-3 justify-self-center md:flex"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border">
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </span>
          Scroll to explore
        </motion.button>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-right"
        >
          Est. Dindigul
          <br />
          <span className="text-primary">Tamil Nadu, IN</span>
        </motion.p>
      </motion.div>
    </section>
  )
}
