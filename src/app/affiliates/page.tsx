'use client'

/* ============================================================
   BrimBT Design — Affiliates Page
   File: src/app/affiliates/page.tsx
   ============================================================ */

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertCircle, TrendingUp, Users, DollarSign } from 'lucide-react'
import clsx from 'clsx'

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

const STATS = [
  { rate: '15%',   label: 'Commission Rate',    icon: TrendingUp, desc: 'Earn 15% on every sale made through your unique referral link. No cap on earnings.' },
  { rate: '30d',   label: 'Cookie Window',       icon: Users,      desc: 'Our 30-day cookie window means you earn commission on purchases made within a month of a click.' },
  { rate: '$50',   label: 'Minimum Payout',      icon: DollarSign, desc: 'Payments sent monthly via PayPal or bank transfer once you reach $50 in earnings.' },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Apply',    desc: 'Submit your application below. We review all applications within 3 business days.' },
  { step: '02', title: 'Get Your Link', desc: 'Once approved, you receive a unique referral link and access to our affiliate portal with banners and product assets.' },
  { step: '03', title: 'Share',    desc: 'Share BrimBT products with your audience through your content, newsletters, or social channels.' },
  { step: '04', title: 'Earn',     desc: 'Earn 15% commission on every completed sale. Payouts made monthly with real-time reporting.' },
]

function ApplicationForm() {
  const [form, setForm] = useState({ name: '', email: '', platform: '', followers: '', url: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name)    e.name    = 'Name is required'
    if (!form.email)   e.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.platform) e.platform = 'Please select a platform'
    if (!form.url)     e.url = 'Please provide your profile or website URL'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
        <CheckCircle2 size={40} className="text-green-500 mx-auto mb-5" />
        <p className="font-display text-2xl font-light text-brand-black mb-3">Application Received!</p>
        <p className="text-[13px] text-brand-text-secondary max-w-sm mx-auto leading-relaxed">
          Thank you for applying to the BrimBT Design Affiliate Programme. Our team will review your application and be in touch within 3 business days.
        </p>
      </motion.div>
    )
  }

  const inputClass = (key: string) => clsx(
    'w-full bg-transparent border px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none transition-colors',
    errors[key] ? 'border-red-400' : 'border-brand-accent/20 focus:border-brand-accent/60'
  )

  return (
    <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { key: 'name', label: 'Full Name', placeholder: 'Your name' },
          { key: 'email', label: 'Email Address', placeholder: 'you@example.com' },
        ].map(({ key, label, placeholder }) => (
          <div key={key} className="flex flex-col gap-1.5">
            <label className="text-[10px] tracking-[0.2em] uppercase text-brand-text-secondary font-medium">
              {label} <span className="text-brand-accent">*</span>
            </label>
            <input
              value={form[key as keyof typeof form]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
              placeholder={placeholder}
              className={inputClass(key)}
            />
            {errors[key] && (
              <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle size={10} />{errors[key]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] tracking-[0.2em] uppercase text-brand-text-secondary font-medium">
          Primary Platform <span className="text-brand-accent">*</span>
        </label>
        <select
          value={form.platform}
          onChange={(e) => setForm((f) => ({ ...f, platform: e.target.value }))}
          className={clsx(inputClass('platform'), 'appearance-none')}
        >
          <option value="" disabled>Select platform</option>
          {['Instagram', 'TikTok', 'YouTube', 'Blog/Website', 'Pinterest', 'Newsletter', 'Other'].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-[0.2em] uppercase text-brand-text-secondary font-medium">
            Approximate Following
          </label>
          <select
            value={form.followers}
            onChange={(e) => setForm((f) => ({ ...f, followers: e.target.value }))}
            className={clsx(inputClass('followers'), 'appearance-none')}
          >
            <option value="">Select range</option>
            {['1k – 10k', '10k – 50k', '50k – 100k', '100k – 500k', '500k+'].map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-[0.2em] uppercase text-brand-text-secondary font-medium">
            Profile / Website URL <span className="text-brand-accent">*</span>
          </label>
          <input
            type="url"
            value={form.url}
            onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
            placeholder="https://"
            className={inputClass('url')}
          />
          {errors.url && (
            <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle size={10} />{errors.url}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] tracking-[0.2em] uppercase text-brand-text-secondary font-medium">
          Tell Us About Your Audience
        </label>
        <textarea
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Who are your followers? What type of content do you create?"
          rows={4}
          className={clsx(inputClass('message'), 'resize-none')}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={clsx('btn-primary w-full py-4 flex items-center justify-center gap-2', loading && 'opacity-70 cursor-wait')}
      >
        {loading ? (
          <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Submitting...</>
        ) : 'Submit Application'}
      </button>
    </form>
  )
}

export default function AffiliatesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-brand-accent/12 bg-brand-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
          <motion.p className="eyebrow mb-4" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
            Partner With Us
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(40px,6vw,80px)] font-light text-brand-black leading-[1.05]"
            initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4,duration:0.8 }}
          >
            Affiliate <em className="italic text-brand-accent">Programme</em>
          </motion.h1>
          <motion.p
            className="text-[14px] text-brand-text-secondary mt-5 max-w-lg leading-[1.9]"
            initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.6 }}
          >
            Earn commission sharing BrimBT Design with your audience. Ideal for content creators, stylists, bloggers, and fashion influencers.
          </motion.p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-14">

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="border border-brand-accent/15 p-8 shadow-brand hover:border-brand-accent/35 transition-colors">
                <s.icon size={22} className="text-brand-accent mb-5" />
                <p className="font-display text-5xl text-brand-accent font-light mb-3">{s.rate}</p>
                <p className="font-display text-lg text-brand-black mb-2">{s.label}</p>
                <p className="text-[13px] text-brand-text-secondary leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* How it works */}
        <Reveal className="mb-16">
          <p className="eyebrow mb-8">How It Works</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {HOW_IT_WORKS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <div className="relative">
                  <p className="font-display text-5xl text-brand-accent/15 font-light mb-4">{step.step}</p>
                  <p className="font-display text-lg text-brand-black mb-2">{step.title}</p>
                  <p className="text-[13px] text-brand-text-secondary leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Application form */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
            <div>
              <p className="eyebrow mb-4">Apply to Join</p>
              <h2 className="font-display text-3xl font-light text-brand-black mb-8">
                Start <em className="italic text-brand-accent">Earning</em>
              </h2>
              <ApplicationForm />
            </div>
            <div className="space-y-5">
              <div className="border border-brand-accent/15 p-6 shadow-brand">
                <p className="eyebrow mb-4">Who We&apos;re Looking For</p>
                <ul className="space-y-3">
                  {[
                    'Fashion, lifestyle, or beauty content creators',
                    'Stylists and personal shoppers',
                    'Fashion bloggers and writers',
                    'Influencers with an engaged following',
                    'Anyone who loves the brand and wants to share it',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[13px] text-brand-text-secondary">
                      <CheckCircle2 size={14} className="text-brand-accent mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-brand-accent/15 p-6 shadow-brand">
                <p className="eyebrow mb-3">Questions?</p>
                <p className="text-[13px] text-brand-text-secondary mb-4">
                  Contact our partnerships team at{' '}
                  <a href="mailto:affiliates@brimbtdesign.com" className="text-brand-accent hover:underline">
                    affiliates@brimbtdesign.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
