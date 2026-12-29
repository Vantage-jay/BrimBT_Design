'use client'

/* ============================================================
   BrimBT Design — Contact Page
   File: src/app/contact/page.tsx
   ============================================================ */

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Mail, Phone, MapPin, Clock, MessageSquare,
  CheckCircle2, AlertCircle, ChevronDown,
} from 'lucide-react'
import clsx from 'clsx'

// ── 1. DATA ────────────────────────────────────────────────

const CONTACT_CHANNELS = [
  {
    icon:     Mail,
    label:    'Email',
    value:    'hello@brimbtdesign.com',
    sub:      'Response within 24 hours',
    href:     'mailto:hello@brimbtdesign.com',
  },
  {
    icon:     Phone,
    label:    'Phone',
    value:    '+1 (212) 555-0100',
    sub:      'Mon–Fri, 9am–6pm EST',
    href:     'tel:+12125550100',
  },
  {
    icon:     MessageSquare,
    label:    'Live Chat',
    value:    'Available on site',
    sub:      'Mon–Fri, 9am–8pm EST',
    href:     '#chat',
  },
]

const OFFICES = [
  { city: 'New York (HQ)', address: '123 Fifth Avenue, New York, NY 10001', phone: '+1 (212) 555-0100' },
  { city: 'London',         address: '78 New Bond Street, London W1S 1RZ', phone: '+44 20 7946 0300'  },
]

const SUBJECTS = [
  'Order Enquiry',
  'Returns & Exchanges',
  'Product Question',
  'Wholesale Enquiry',
  'Press & Media',
  'Affiliate Programme',
  'Careers',
  'Other',
]

// ── 2. HELPERS ─────────────────────────────────────────────

function Reveal({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string
}) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}>
      {children}
    </motion.div>
  )
}

interface FieldProps {
  label:        string
  error?:       string
  children:     React.ReactNode
  required?:    boolean
}

function Field({ label, error, children, required }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] tracking-[0.2em] uppercase text-brand-text-secondary font-medium">
        {label}{required && <span className="text-brand-accent ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1.5 text-[10px] text-red-500">
          <AlertCircle size={10} /> {error}
        </p>
      )}
    </div>
  )
}

// ── 3. CONTACT FORM ────────────────────────────────────────

interface FormData {
  firstName: string
  lastName:  string
  email:     string
  phone:     string
  subject:   string
  orderNum:  string
  message:   string
}

function ContactForm() {
  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '',
    phone: '', subject: '', orderNum: '', message: '',
  })
  const [errors,    setErrors]    = useState<Partial<Record<keyof FormData, string>>>({})
  const [loading,   setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [subjectOpen, setSubjectOpen] = useState(false)

  const set = (key: keyof FormData) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }))

  const validate = () => {
    const e: typeof errors = {}
    if (!form.firstName) e.firstName = 'First name is required'
    if (!form.lastName)  e.lastName  = 'Last name is required'
    if (!form.email)     e.email     = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject)   e.subject   = 'Please select a subject'
    if (!form.message || form.message.length < 10) e.message = 'Please enter at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1400))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 size={28} className="text-green-500" />
        </motion.div>
        <p className="eyebrow mb-3">Message Sent</p>
        <h3 className="font-display text-2xl font-light text-brand-black mb-4">
          We&apos;ll be in <em className="italic text-brand-accent">touch soon</em>
        </h3>
        <p className="text-[13px] text-brand-text-secondary max-w-sm mx-auto leading-relaxed mb-8">
          Thank you for reaching out. Our team typically responds within 24 hours on business days.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ firstName:'',lastName:'',email:'',phone:'',subject:'',orderNum:'',message:'' }) }}
          className="btn-primary"
        >
          Send Another Message
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-5">

      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="First Name" error={errors.firstName} required>
          <input
            value={form.firstName}
            onChange={(e) => set('firstName')(e.target.value)}
            placeholder="Jane"
            className={clsx(
              'bg-transparent border px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none transition-colors',
              errors.firstName ? 'border-red-400' : 'border-brand-accent/20 focus:border-brand-accent/60'
            )}
          />
        </Field>
        <Field label="Last Name" error={errors.lastName} required>
          <input
            value={form.lastName}
            onChange={(e) => set('lastName')(e.target.value)}
            placeholder="Doe"
            className={clsx(
              'bg-transparent border px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none transition-colors',
              errors.lastName ? 'border-red-400' : 'border-brand-accent/20 focus:border-brand-accent/60'
            )}
          />
        </Field>
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Email Address" error={errors.email} required>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set('email')(e.target.value)}
            placeholder="you@example.com"
            className={clsx(
              'bg-transparent border px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none transition-colors',
              errors.email ? 'border-red-400' : 'border-brand-accent/20 focus:border-brand-accent/60'
            )}
          />
        </Field>
        <Field label="Phone (optional)">
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => set('phone')(e.target.value)}
            placeholder="+1 000 000 0000"
            className="bg-transparent border border-brand-accent/20 focus:border-brand-accent/60 px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none transition-colors"
          />
        </Field>
      </div>

      {/* Subject dropdown */}
      <Field label="Subject" error={errors.subject} required>
        <div className="relative">
          <button
            type="button"
            onClick={() => setSubjectOpen((o) => !o)}
            className={clsx(
              'w-full bg-transparent border px-4 py-3 text-[13px] text-left flex items-center justify-between transition-colors',
              errors.subject ? 'border-red-400' : 'border-brand-accent/20 focus:border-brand-accent/60',
              form.subject ? 'text-brand-black' : 'text-brand-text-muted'
            )}
          >
            {form.subject || 'Select a subject'}
            <ChevronDown size={14} className={clsx('transition-transform', subjectOpen && 'rotate-180')} />
          </button>
          <AnimatePresence>
            {subjectOpen && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 right-0 top-full mt-1 bg-white border border-brand-accent/20 shadow-brand z-20"
              >
                {SUBJECTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => { set('subject')(s); setSubjectOpen(false) }}
                    className={clsx(
                      'block w-full text-left px-4 py-3 text-[13px] transition-colors',
                      form.subject === s
                        ? 'text-brand-accent bg-brand-accent-bg'
                        : 'text-brand-text-secondary hover:text-brand-black hover:bg-brand-surface'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Field>

      {/* Order number (optional) */}
      <Field label="Order Number (if applicable)">
        <input
          value={form.orderNum}
          onChange={(e) => set('orderNum')(e.target.value)}
          placeholder="BT-001234"
          className="bg-transparent border border-brand-accent/20 focus:border-brand-accent/60 px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none transition-colors"
        />
      </Field>

      {/* Message */}
      <Field label="Message" error={errors.message} required>
        <textarea
          value={form.message}
          onChange={(e) => set('message')(e.target.value)}
          placeholder="Tell us how we can help you..."
          rows={5}
          className={clsx(
            'bg-transparent border px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none transition-colors resize-none',
            errors.message ? 'border-red-400' : 'border-brand-accent/20 focus:border-brand-accent/60'
          )}
        />
        <p className="text-[10px] text-brand-text-muted self-end">{form.message.length} chars</p>
      </Field>

      <motion.button
        type="submit"
        whileTap={{ scale: 0.98 }}
        disabled={loading}
        className={clsx(
          'btn-primary w-full py-4 flex items-center justify-center gap-2',
          loading && 'opacity-70 cursor-wait'
        )}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          'Send Message'
        )}
      </motion.button>

      <p className="text-[11px] text-brand-text-muted text-center leading-relaxed">
        By submitting this form you agree to our{' '}
        <Link href="/privacy" className="text-brand-accent hover:underline">Privacy Policy</Link>.
      </p>
    </form>
  )
}

// ── 4. PAGE ────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-brand-accent/12 bg-brand-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
          <motion.p
            className="eyebrow mb-4"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          >
            Get in Touch
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(40px,6vw,80px)] font-light text-brand-black leading-[1.05]"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}
          >
            We&apos;re Here to <em className="italic text-brand-accent">Help</em>
          </motion.h1>
          <motion.p
            className="text-[15px] text-brand-text-secondary mt-5 max-w-lg leading-[1.9]"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          >
            Our team is available to assist with orders, returns, product questions, and anything else you need.
          </motion.p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="border-b border-brand-accent/12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CONTACT_CHANNELS.map((ch, i) => (
              <Reveal key={ch.label} delay={i * 0.1}>
                <a
                  href={ch.href}
                  className="border border-brand-accent/15 p-6 hover:border-brand-accent/40 transition-colors group flex items-start gap-5 shadow-brand"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-accent-bg border border-brand-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-accent/15 transition-colors">
                    <ch.icon size={16} className="text-brand-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted mb-1">{ch.label}</p>
                    <p className="text-[15px] text-brand-black font-medium mb-0.5 group-hover:text-brand-accent transition-colors">{ch.value}</p>
                    <p className="text-[12px] text-brand-text-muted">{ch.sub}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16">

          {/* Form */}
          <Reveal>
            <p className="eyebrow mb-4">Send a Message</p>
            <h2 className="font-display text-3xl font-light text-brand-black mb-8">
              How Can We <em className="italic text-brand-accent">Help?</em>
            </h2>
            <ContactForm />
          </Reveal>

          {/* Sidebar */}
          <div className="space-y-8">

            {/* Office locations */}
            <Reveal delay={0.1}>
              <div>
                <p className="eyebrow mb-5">Our Offices</p>
                <div className="space-y-5">
                  {OFFICES.map((office) => (
                    <div key={office.city} className="border border-brand-accent/15 p-5 shadow-brand">
                      <div className="flex items-start gap-3 mb-3">
                        <MapPin size={15} className="text-brand-accent mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-display text-[15px] text-brand-black mb-1">{office.city}</p>
                          <p className="text-[13px] text-brand-text-secondary leading-relaxed">{office.address}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pl-6">
                        <Phone size={12} className="text-brand-text-muted" />
                        <a href={`tel:${office.phone.replace(/[^+\d]/g, '')}`} className="text-[12px] text-brand-text-muted hover:text-brand-accent transition-colors">
                          {office.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Hours */}
            <Reveal delay={0.15}>
              <div className="border border-brand-accent/15 p-5 shadow-brand">
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={15} className="text-brand-accent" />
                  <p className="eyebrow">Customer Support Hours</p>
                </div>
                <div className="space-y-2">
                  {[
                    { days: 'Monday – Friday', hours: '9:00am – 8:00pm EST' },
                    { days: 'Saturday',         hours: '10:00am – 6:00pm EST' },
                    { days: 'Sunday',            hours: '12:00pm – 5:00pm EST' },
                  ].map(({ days, hours }) => (
                    <div key={days} className="flex justify-between text-[13px]">
                      <span className="text-brand-text-secondary">{days}</span>
                      <span className="text-brand-black">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Quick links */}
            <Reveal delay={0.2}>
              <div>
                <p className="eyebrow mb-4">Quick Help</p>
                <div className="space-y-2">
                  {[
                    { label: 'Track Your Order',     href: '/orders'  },
                    { label: 'Start a Return',        href: '/returns' },
                    { label: 'Sizing Guide',          href: '/sizing'  },
                    { label: 'Frequently Asked Questions', href: '/faq' },
                    { label: 'Shipping Information',  href: '/shipping' },
                  ].map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      className="flex items-center justify-between py-3 border-b border-brand-accent/10 group"
                    >
                      <span className="text-[13px] text-brand-text-secondary group-hover:text-brand-accent transition-colors">
                        {label}
                      </span>
                      <span className="text-brand-accent opacity-0 group-hover:opacity-100 transition-opacity text-sm">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
