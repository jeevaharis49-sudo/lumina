'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 400, damping: 35, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 400, damping: 35, mass: 0.5 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    if (!fine.matches) return
    setEnabled(true)
    document.documentElement.classList.add('cursor-none-fine')

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor], a, button, select, input, textarea')
      setLabel(target?.dataset.cursor ?? null)
      setHovering(Boolean(target))
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('cursor-none-fine')
    }
  }, [x, y])

  if (!enabled) return null

  const size = label ? 96 : hovering ? 48 : 12

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: size,
        height: size,
        backgroundColor: label ? 'rgb(201 164 106)' : hovering ? 'rgba(239,231,217,0)' : 'rgb(239 231 217)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <span
        className="border-foreground absolute inset-0 rounded-full border"
        style={{ opacity: hovering && !label ? 1 : 0 }}
      />
      {label && (
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-background"
        >
          {label}
        </motion.span>
      )}
    </motion.div>
  )
}
