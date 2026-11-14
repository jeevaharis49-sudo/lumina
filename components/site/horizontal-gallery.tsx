'use client'

import Image from 'next/image'
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { photos, type Photo } from '@/lib/site-data'
import { LineReveal, SectionLabel } from './reveal'

const featured = [photos[2], photos[3], photos[4], photos[7], photos[8], photos[6]]

function Card({ photo, index, progress }: { photo: Photo; index: number; progress: MotionValue<number> }) {
  const innerX = useTransform(progress, [0, 1], ['-8%', '8%'])
  const landscape = photo.orientation === 'landscape'
  return (
    <figure
      className={`group relative shrink-0 ${landscape ? 'w-[80vw] md:w-[46vw]' : 'w-[62vw] md:w-[26vw]'} ${
        index % 2 ? 'md:mt-24' : ''
      }`}
    >
      <div
        data-cursor="Drag"
        className={`relative overflow-hidden rounded-sm ${landscape ? 'aspect-[3/2]' : 'aspect-[3/4]'}`}
      >
        <motion.div className="absolute -inset-x-[10%] inset-y-0" style={{ x: innerX }}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 46vw, 80vw"
            className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
          />
        </motion.div>
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-serif text-2xl md:text-3xl">{photo.title}</span>
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {String(index + 1).padStart(2, '0')} / {photo.category}
        </span>
      </figcaption>
    </figure>
  )
}

export function HorizontalGallery() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const x = useTransform(smooth, [0, 1], ['0%', '-78%'])
  const bar = useTransform(smooth, [0, 1], ['0%', '100%'])

  return (
    <section id="work" ref={ref} className="relative h-[400vh]" aria-label="Selected stories">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="mb-10 flex items-end justify-between px-5 md:px-10">
          <div>
            <SectionLabel index="01">Selected stories</SectionLabel>
            <h2 className="mt-6 font-serif text-5xl leading-none md:text-8xl">
              <LineReveal>
                Our best <span className="italic text-primary">work</span>
              </LineReveal>
            </h2>
          </div>
          <div className="hidden w-48 md:block">
            <div className="h-px w-full bg-border">
              <motion.div className="h-px bg-primary" style={{ width: bar }} />
            </div>
            <p className="mt-3 text-right text-xs uppercase tracking-[0.25em] text-muted-foreground">Keep scrolling</p>
          </div>
        </div>

        <motion.div style={{ x }} className="flex items-start gap-6 pl-5 md:gap-10 md:pl-10">
          {featured.map((p, i) => (
            <Card key={p.src} photo={p} index={i} progress={smooth} />
          ))}
          <div className="flex w-[60vw] shrink-0 items-center md:w-[30vw]">
            <p className="font-serif text-4xl leading-tight md:text-6xl">
              A glimpse of the <span className="italic text-primary">beautiful moments</span> we&apos;ve captured.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
