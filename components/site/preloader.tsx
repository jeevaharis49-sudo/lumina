'use client'

import { AnimatePresence, animate, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useSite } from './site-provider'

const ease = [0.76, 0, 0.24, 1] as const

export function Preloader() {
  const { loaded, setLoaded } = useSite()
  const [count, setCount] = useState(0)

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 2.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(() => setLoaded(true), 250),
    })
    return () => controls.stop()
  }, [setLoaded])

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-background p-6 md:p-10"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease }}
          aria-live="polite"
          aria-label="Loading"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span>Monu Clicks</span>
            <span>Dindigul — Tamil Nadu</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              className="font-serif text-4xl italic text-foreground md:text-6xl"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease, delay: 0.2 }}
            >
              Capturing timeless moments
            </motion.p>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-px flex-1 bg-border">
              <div className="h-px bg-primary transition-[width] duration-75" style={{ width: `${count}%` }} />
            </div>
            <span className="font-serif text-7xl leading-none tabular-nums text-foreground md:text-[10rem]">
              {count}
              <span className="text-primary">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
