'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { contact, eventTypes, tiers, type EventType, type Tier } from '@/lib/site-data'
import { LineReveal, SectionLabel, ease } from './reveal'
import { useSite } from './site-provider'

type Form = {
  name: string
  phone: string
  email: string
  eventType: EventType | ''
  tier: Tier | 'Not sure yet' | ''
  date: string
  venue: string
  message: string
}

const empty: Form = { name: '', phone: '', email: '', eventType: '', tier: '', date: '', venue: '', message: '' }

const fieldClass =
  'peer w-full border-0 border-b border-border bg-transparent px-0 pb-3 pt-6 text-lg text-foreground outline-none transition-colors placeholder:text-transparent focus:border-primary focus:ring-0'

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="relative">
      {children}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-0 text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors peer-focus:text-primary"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function buildMessage(f: Form) {
  return [
    `Hello Monu Clicks, I'd like to enquire about a booking.`,
    ``,
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    `Event: ${f.eventType}`,
    f.tier && `Package: ${f.tier}`,
    f.date && `Date: ${f.date}`,
    f.venue && `Venue: ${f.venue}`,
    f.message && ``,
    f.message && `Message: ${f.message}`,
  ]
    .filter((l): l is string => typeof l === 'string')
    .join('\n')
}

export function Enquiry() {
  const { selection } = useSite()
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (selection) setForm((f) => ({ ...f, eventType: selection.eventType, tier: selection.tier }))
  }, [selection])

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const validate = () => {
    const next: typeof errors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name'
    if (!/^[+\d][\d\s-]{8,}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email'
    if (!form.eventType) next.eventType = 'Please choose an event'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(buildMessage(form))}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const sendEmail = () => {
    if (!validate()) return
    const subject = encodeURIComponent(`Booking enquiry — ${form.eventType} — ${form.name}`)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(buildMessage(form))}`
    setSent(true)
  }

  return (
    <section id="enquire" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="enquire-title">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="05">Enquire</SectionLabel>
          <h2 id="enquire-title" className="mt-6 font-serif text-5xl leading-none md:text-8xl">
            <LineReveal>Let&apos;s tell</LineReveal>
            <LineReveal delay={0.08}>
              your <span className="italic text-primary">story</span>
            </LineReveal>
          </h2>
          <p className="mt-8 max-w-md text-muted-foreground leading-relaxed">
            Share a few details about your celebration and we&apos;ll get back to you with availability and a
            personalised quote. Dates fill up fast during muhurtham season.
          </p>

          <dl className="mt-12 space-y-6 border-t border-border pt-8 text-sm">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Call / WhatsApp</dt>
              <dd className="mt-1">
                <a href={contact.phoneHref} className="font-serif text-2xl transition-colors hover:text-primary">
                  {contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${contact.email}`} className="font-serif text-2xl break-all transition-colors hover:text-primary">
                  {contact.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease }}
                className="flex h-full flex-col justify-center rounded-lg border border-border bg-card p-10"
                role="status"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Enquiry ready</p>
                <p className="mt-4 font-serif text-5xl leading-tight">
                  Thank you, {form.name.split(' ')[0]}. <span className="italic text-primary">We can&apos;t wait</span>{' '}
                  to hear more.
                </p>
                <p className="mt-6 text-muted-foreground">
                  Your message has been prepared — just hit send in WhatsApp or your email app. We usually reply within
                  a few hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setForm(empty)
                  }}
                  className="mt-10 self-start text-xs uppercase tracking-[0.25em] underline underline-offset-8 hover:text-primary"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={sendWhatsApp}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid gap-8 sm:grid-cols-2"
              >
                <Field id="name" label="Your name *" error={errors.name}>
                  <input
                    id="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={fieldClass}
                  />
                </Field>
                <Field id="phone" label="Phone *" error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="Phone"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={fieldClass}
                  />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="Email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={fieldClass}
                  />
                </Field>
                <Field id="date" label="Event date">
                  <input
                    id="date"
                    type="date"
                    value={form.date}
                    onChange={set('date')}
                    className={`${fieldClass} [color-scheme:dark]`}
                  />
                </Field>
                <Field id="eventType" label="Event *" error={errors.eventType}>
                  <select
                    id="eventType"
                    value={form.eventType}
                    onChange={set('eventType')}
                    aria-invalid={!!errors.eventType}
                    aria-describedby={errors.eventType ? 'eventType-error' : undefined}
                    className={`${fieldClass} appearance-none bg-background`}
                  >
                    <option value="">Select event</option>
                    {eventTypes.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="tier" label="Package">
                  <select
                    id="tier"
                    value={form.tier}
                    onChange={set('tier')}
                    className={`${fieldClass} appearance-none bg-background`}
                  >
                    <option value="">Select package</option>
                    {tiers.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field id="venue" label="Venue / City">
                    <input
                      id="venue"
                      value={form.venue}
                      onChange={set('venue')}
                      placeholder="Venue"
                      className={fieldClass}
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id="message" label="Tell us about your day">
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={set('message')}
                      placeholder="Message"
                      className={`${fieldClass} resize-none`}
                    />
                  </Field>
                </div>

                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row">
                  <button
                    type="submit"
                    className="group flex flex-1 items-center justify-between rounded-full bg-primary px-7 py-5 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-foreground"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={sendEmail}
                    className="flex items-center justify-center gap-3 rounded-full border border-border px-7 py-5 text-xs uppercase tracking-[0.2em] transition-colors hover:border-foreground"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send via Email
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
