'use client'

import Image from 'next/image'
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { FadeUp, LineReveal, ScrollWords, SectionLabel, ease } from './reveal'

function Counter({ to, suffix, label }: { to: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return (
    <div ref={ref} className="border-t border-border pt-6">
      <p className="font-serif text-6xl tabular-nums md:text-7xl">
        {value.toLocaleString('en-IN')}
        <span className="text-primary">{suffix}</span>
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
    </div>
  )
}

export function About() {
  const imgRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section id="about" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <SectionLabel index="02">About us</SectionLabel>
          <motion.div
            ref={imgRef}
            className="relative mt-10 aspect-[4/5] overflow-hidden rounded-sm"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1.4, ease }}
          >
            <motion.div className="absolute -inset-y-[12%] inset-x-0" style={{ y }}>
              <Image
                src="/images/photographer.png"
                alt="Monu Clicks photographer looking through a professional camera"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
          <p className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">Behind the lens</p>
        </div>

        <div className="flex flex-col justify-between md:col-span-6 md:col-start-7">
          <div>
            <h2 className="font-serif text-5xl leading-[0.95] md:text-7xl">
              <LineReveal>We don&apos;t just take</LineReveal>
              <LineReveal delay={0.08}>
                photos, we <span className="italic text-primary">preserve</span>
              </LineReveal>
              <LineReveal delay={0.16}>memories.</LineReveal>
            </h2>

            <ScrollWords
              className="mt-12 text-xl leading-relaxed md:text-2xl"
              text="Monu Clicks is a team of passionate photographers dedicated to capturing life's most precious moments. With years of experience in wedding, engagement, and event photography, we bring an artistic eye and attention to detail to every shoot."
            />

            <FadeUp className="mt-8 max-w-lg text-muted-foreground leading-relaxed">
              <p>
                Our approach combines candid storytelling with stunning portraiture, ensuring that every image tells a
                unique story — from the first turmeric smile to the final blessing.
              </p>
            </FadeUp>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-8">
            <Counter to={500} suffix="+" label="Happy Couples" />
            <Counter to={100} suffix="K+" label="Photos Captured" />
          </div>
        </div>
      </div>
    </section>
  )
}
