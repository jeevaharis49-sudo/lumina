'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

export const ease = [0.76, 0, 0.24, 1] as const
export const easeOut = [0.22, 1, 0.36, 1] as const

export function LineReveal({
  children,
  className,
  delay = 0,
  animateNow,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  animateNow?: boolean
}) {
  const motionProps =
    animateNow === undefined
      ? { whileInView: { y: '0%' }, viewport: { once: true, margin: '-10% 0px' } }
      : { animate: { y: animateNow ? '0%' : '110%' } }

  return (
    <span className={cn('block overflow-hidden pb-[0.08em]', className)}>
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        transition={{ duration: 1.1, ease, delay }}
        {...motionProps}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function FadeUp({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  )
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  )
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}

export function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
      <span className="text-primary">{index}</span>
      <span className="h-px w-10 bg-border" />
      <span>{children}</span>
    </div>
  )
}
