'use client'

import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { EventType, Tier } from '@/lib/site-data'

type Selection = { eventType: EventType; tier: Tier } | null

type SiteContextValue = {
  loaded: boolean
  setLoaded: (value: boolean) => void
  scrollTo: (target: string) => void
  selection: Selection
  choosePackage: (eventType: EventType, tier: Tier) => void
}

const SiteContext = createContext<SiteContextValue | null>(null)

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used within SiteProvider')
  return ctx
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false)
  const [selection, setSelection] = useState<Selection>(null)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 })
    lenisRef.current = lenis
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!loaded) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [loaded])

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target) as HTMLElement | null
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.6, offset: 0 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const choosePackage = useCallback(
    (eventType: EventType, tier: Tier) => {
      setSelection({ eventType, tier })
      scrollTo('#enquire')
    },
    [scrollTo],
  )

  return (
    <SiteContext.Provider value={{ loaded, setLoaded, scrollTo, selection, choosePackage }}>
      {children}
    </SiteContext.Provider>
  )
}
