'use client'

/* ============================================================
   BrimBT Design — Returns & Exchanges Page
   File: src/app/returns/page.tsx
   ============================================================ */

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { RotateCcw, CheckCircle2, XCircle, ArrowRight } from 'lucide-react'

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

const STEPS = [
  { num: '1', title: 'Request Return',    desc: 'Log in to your account, find your order in Order History, and click Return Items. Select the items and reason.' },
  { num: '2', title: 'Print Label',       desc: 'We will email you a prepaid return label within 24 hours. Print it and attach it to your original packaging if possible.' },
  { num: '3', title: 'Drop Off',          desc: 'Drop your package at any USPS, UPS, or FedEx location. Keep your tracking receipt until your refund is confirmed.' },
  { num: '4', title: 'Receive Refund',    desc: 'Once we receive your return we process refunds within 5–7 business days to your original payment method.' },
]

const ELIGIBLE = [
  'Unworn and unwashed items',
  'Original tags still attached',
  'Items returned within 30 days of delivery',
  'Items in their original packaging',
  'Full-price items (not marked final sale)',
]

const NOT_ELIGIBLE = [
  'Final sale and permanently marked-down items',
  'Worn, washed, or altered items',
  'Items returned after 30 days',
  'Intimates and swimwear (hygiene)',
  'Items without original tags',
]

const EXCHANGE_STEPS = [
  'Start a return as normal through your account',
  'During the return flow, choose "Exchange" instead of "Refund"',
  'Select the new size or colour you want',
  'We dispatch the exchange as soon as we receive your return',
]

export default function ReturnsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-brand-accent/12 bg-brand-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
          <motion.p className="eyebrow mb-4" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
            Help Centre
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(40px,6vw,80px)] font-light text-brand-black leading-[1.05]"
            initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4,duration:0.8 }}
          >
            Returns <em className="italic text-brand-accent">&amp; Exchanges</em>
          </motion.h1>
          <motion.p
            className="text-[14px] text-brand-text-secondary mt-5 max-w-lg leading-[1.9]"
            initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.6 }}
          >
            We want you to love every piece. If something is not right, we make it easy to return or exchange.
          </motion.p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-14">

        {/* How to return */}
        <Reveal className="mb-16">
          <p className="eyebrow mb-8">How to Return</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.1}>
                <div className="relative">
                  <p className="font-display text-5xl text-brand-accent/15 font-light mb-4">{step.num}</p>
                  <p className="font-display text-lg text-brand-black mb-2">{step.title}</p>
                  <p className="text-[13px] text-brand-text-secondary leading-relaxed">{step.desc}</p>
                  {i < STEPS.length - 1 && (
                    <ArrowRight size={16} className="text-brand-accent/30 absolute top-5 -right-3 hidden md:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Policy */}
        <Reveal className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-green-400/20 p-7 shadow-brand">
              <div className="flex items-center gap-3 mb-5">
                <CheckCircle2 size={18} className="text-green-500" />
                <p className="eyebrow text-green-600">Eligible for Return</p>
              </div>
              <ul className="space-y-3">
                {ELIGIBLE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13px] text-brand-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-red-400/20 p-7 shadow-brand">
              <div className="flex items-center gap-3 mb-5">
                <XCircle size={18} className="text-red-400" />
                <p className="eyebrow text-red-500">Not Eligible</p>
              </div>
              <ul className="space-y-3">
                {NOT_ELIGIBLE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13px] text-brand-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Exchanges */}
        <Reveal className="mb-16">
          <div className="border border-brand-accent/15 p-8 shadow-brand">
            <div className="flex items-center gap-3 mb-5">
              <RotateCcw size={18} className="text-brand-accent" />
              <p className="eyebrow">Size Exchanges</p>
            </div>
            <p className="text-[14px] text-brand-text-secondary leading-[1.9] mb-6 max-w-xl">
              Want a different size? We offer free exchanges within 30 days. Exchanges are subject to stock availability — if your desired size is unavailable, we will issue a full refund instead.
            </p>
            <div className="space-y-3">
              {EXCHANGE_STEPS.map((step, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="w-6 h-6 rounded-full bg-brand-accent text-white text-[11px] font-medium flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-[13px] text-brand-text-secondary pt-0.5">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Timeline */}
        <Reveal className="mb-16">
          <p className="eyebrow mb-6">Refund Timeline</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { phase: 'You ship',           time: 'Day 1',    desc: 'Drop your return at any carrier location with your prepaid label.' },
              { phase: 'We process',         time: '1–3 Days', desc: 'We inspect your return and trigger the refund once approved.'       },
              { phase: 'Refund arrives',     time: '3–7 Days', desc: 'Funds arrive in your original payment method (varies by bank).'     },
            ].map((step, i) => (
              <Reveal key={step.phase} delay={i * 0.1}>
                <div className="border border-brand-accent/15 p-6 shadow-brand text-center">
                  <p className="font-display text-3xl text-brand-accent font-light mb-1">{step.time}</p>
                  <p className="text-[11px] tracking-[0.15em] uppercase text-brand-text-muted mb-3">{step.phase}</p>
                  <p className="text-[13px] text-brand-text-secondary leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* CTAs */}
        <Reveal>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/orders" className="btn-primary flex items-center gap-2">
              <RotateCcw size={14} /> Start a Return
            </Link>
            <Link href="/contact" className="text-[11px] tracking-[0.15em] uppercase text-brand-text-secondary border border-brand-accent/20 px-7 py-4 hover:border-brand-accent hover:text-brand-accent transition-colors">
              Contact Support
            </Link>
            <Link href="/faq" className="text-[11px] tracking-[0.15em] uppercase text-brand-text-secondary border border-brand-accent/20 px-7 py-4 hover:border-brand-accent hover:text-brand-accent transition-colors">
              FAQ
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
