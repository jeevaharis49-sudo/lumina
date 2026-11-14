'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { contact } from '@/lib/site-data'
import { ease } from './reveal'
import { useSite } from './site-provider'

const letters = 'MONU CLICKS'.split('')

export function Footer() {
  const { scrollTo } = useSite()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-20%', '0%'])

  const items = [
    { icon: Phone, label: 'Call us', value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: 'Studio', value: contact.location, href: 'https://maps.google.com/?q=Dindigul,Tamil+Nadu' },
  ]

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden border-t border-border">
      <motion.div aria-hidden="true" className="absolute inset-0 -z-10 opacity-20" style={{ y: imgY }}>
        <Image src="/images/outdoor-temple.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      </motion.div>

      <div className="px-5 pt-24 md:px-10 md:pt-32">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Get in touch</p>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {items.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="bg-background">
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex h-full flex-col justify-between gap-10 p-8 transition-colors hover:bg-card"
              >
                <span className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {label}
                  <Icon className="h-4 w-4 text-primary transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" />
                </span>
                <span className="relative font-serif text-2xl md:text-3xl break-all">
                  {value}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 text-xs uppercase tracking-[0.25em] text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Monu Clicks. All rights reserved.</p>
          <button
            type="button"
            onClick={() => scrollTo('#top')}
            className="group flex items-center gap-3 hover:text-foreground"
          >
            Back to top
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      <p
        aria-label="Monu Clicks"
        className="mt-6 flex justify-center whitespace-pre px-2 font-serif text-[17vw] leading-[0.8] tracking-tight"
      >
        {letters.map((l, i) => (
          <span key={i} aria-hidden="true" className="inline-block overflow-hidden">
            <motion.span
              className={`inline-block ${i > 4 ? 'italic text-primary' : ''}`}
              initial={{ y: '100%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: i * 0.04 }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </p>
    </footer>
  )
}
