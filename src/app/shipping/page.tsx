'use client'

/* ============================================================
   BrimBT Design — Shipping Information Page
   File: src/app/shipping/page.tsx
   ============================================================ */

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Truck, Globe, Clock, Package, AlertCircle, CheckCircle2 } from 'lucide-react'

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

const DOMESTIC_RATES = [
  { method: 'Standard Shipping',  time: '5–7 business days', cost: 'Free over $150, $9.99 otherwise', icon: Truck   },
  { method: 'Express Shipping',   time: '2–3 business days', cost: '$14.99',                           icon: Clock   },
  { method: 'Next-Day Delivery',  time: 'Next business day', cost: '$29.99 (order by 12pm EST)',       icon: Package },
]

const INTERNATIONAL_ZONES = [
  { zone: 'Canada & Mexico',   time: '5–10 business days', cost: '$14.99' },
  { zone: 'Europe',            time: '7–12 business days', cost: '$19.99' },
  { zone: 'UK',                time: '5–8 business days',  cost: '$16.99' },
  { zone: 'Australia & NZ',    time: '10–15 business days',cost: '$24.99' },
  { zone: 'Middle East',       time: '8–14 business days', cost: '$21.99' },
  { zone: 'Africa',            time: '10–18 business days',cost: '$24.99' },
  { zone: 'Rest of World',     time: '10–20 business days',cost: '$27.99' },
]

export default function ShippingPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-12">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-10 text-[11px] text-brand-text-muted">
        <Link href="/" className="hover:text-brand-black transition-colors">Home</Link>
        <span className="opacity-40">/</span>
        <span className="text-brand-accent">Shipping</span>
      </nav>

      {/* Header */}
      <Reveal className="mb-14">
        <div className="flex items-center gap-3 mb-4">
          <Truck size={22} className="text-brand-accent" />
          <p className="eyebrow">Delivery Information</p>
        </div>
        <h1 className="font-display text-[clamp(36px,5vw,64px)] font-light text-brand-black leading-none mb-5">
          Shipping <em className="italic text-brand-accent">Guide</em>
        </h1>
        <p className="text-[14px] text-brand-text-secondary max-w-xl leading-[1.9]">
          We ship to over 50 countries worldwide. All orders are carefully packaged and dispatched within 1–2 business days of placement.
        </p>
      </Reveal>

      {/* Free shipping banner */}
      <Reveal className="mb-14">
        <div className="bg-brand-accent-bg border border-brand-accent/25 px-7 py-5 flex items-center gap-4">
          <CheckCircle2 size={20} className="text-brand-accent flex-shrink-0" />
          <p className="text-[14px] text-brand-text-secondary">
            <span className="text-brand-black font-medium">Free standard shipping</span> on all US orders over $150. No code needed — discount applied automatically at checkout.
          </p>
        </div>
      </Reveal>

      {/* Domestic */}
      <Reveal className="mb-16">
        <p className="eyebrow mb-6">United States</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DOMESTIC_RATES.map((rate, i) => (
            <Reveal key={rate.method} delay={i * 0.08}>
              <div className="border border-brand-accent/15 p-6 shadow-brand hover:border-brand-accent/35 transition-colors">
                <rate.icon size={22} className="text-brand-accent mb-4" />
                <p className="font-display text-lg text-brand-black mb-2">{rate.method}</p>
                <p className="text-[13px] text-brand-text-secondary mb-1">{rate.time}</p>
                <p className="text-[13px] text-brand-accent font-medium">{rate.cost}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      {/* International */}
      <Reveal className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <Globe size={18} className="text-brand-accent" />
          <p className="eyebrow">International Shipping</p>
        </div>
        <p className="text-[14px] text-brand-text-secondary mb-8 max-w-lg leading-relaxed">
          We ship to 50+ countries. International orders may be subject to customs duties and import taxes, which are the responsibility of the recipient.
        </p>
        <div className="bg-brand-white border border-brand-accent/15 shadow-brand overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-brand-accent/[0.04] border-b border-brand-accent/15">
                {['Region', 'Estimated Time', 'Cost'].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-brand-text-muted font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INTERNATIONAL_ZONES.map((zone, i) => (
                <tr key={zone.zone} className={`border-b border-brand-accent/8 ${i % 2 === 0 ? '' : 'bg-brand-surface'}`}>
                  <td className="px-6 py-4 text-[13px] text-brand-black font-medium">{zone.zone}</td>
                  <td className="px-6 py-4 text-[13px] text-brand-text-secondary">{zone.time}</td>
                  <td className="px-6 py-4 text-[13px] text-brand-accent">{zone.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      {/* Important notes */}
      <Reveal className="mb-16">
        <p className="eyebrow mb-6">Important Notes</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              icon:  AlertCircle,
              color: 'text-orange-500',
              title: 'Processing Time',
              body:  'Orders are processed within 1–2 business days. Orders placed on weekends or public holidays are processed on the next business day.',
            },
            {
              icon:  AlertCircle,
              color: 'text-orange-500',
              title: 'Customs & Duties',
              body:  'International orders may incur customs fees, import duties, or VAT charges. These are the responsibility of the customer and are not included in our shipping fees.',
            },
            {
              icon:  CheckCircle2,
              color: 'text-green-500',
              title: 'Tracking',
              body:  'All orders include tracking. A tracking number is emailed once your order ships. You can also track from your account dashboard under Order History.',
            },
            {
              icon:  CheckCircle2,
              color: 'text-green-500',
              title: 'Packaging',
              body:  'All orders are shipped in our signature packaging made from 100% recycled materials. Delicate items are wrapped in tissue paper and secured with our branded ribbon.',
            },
          ].map(({ icon: Icon, color, title, body }) => (
            <div key={title} className="border border-brand-accent/15 p-6 shadow-brand flex gap-4">
              <Icon size={18} className={`${color} flex-shrink-0 mt-0.5`} />
              <div>
                <p className="font-display text-[15px] text-brand-black mb-2">{title}</p>
                <p className="text-[13px] text-brand-text-secondary leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* FAQ quick-links */}
      <Reveal>
        <div className="bg-brand-black px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="eyebrow mb-2">Still have questions?</p>
            <h3 className="font-display text-2xl text-brand-white font-light">
              Our team is happy to help with any shipping query.
            </h3>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <Link href="/contact" className="btn-primary">Contact Us</Link>
            <Link href="/faq" className="text-[11px] tracking-[0.15em] uppercase text-brand-white/60 border border-white/15 px-6 py-4 hover:border-white/40 hover:text-brand-white transition-colors">
              FAQ
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
