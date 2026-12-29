'use client'

/* ============================================================
   BrimBT Design — Careers Page
   File: src/app/careers/page.tsx
   ============================================================ */

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Briefcase, ChevronDown, ChevronUp, MapPin, Clock } from 'lucide-react'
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

const BENEFITS = [
  { title: 'Remote & Hybrid',    desc: 'Most roles offer flexible remote or hybrid arrangements. We care about outputs, not office hours.', emoji: '🌍' },
  { title: 'Competitive Pay',    desc: 'Salaries benchmarked at the 75th percentile for our industry. We review compensation annually.', emoji: '💰' },
  { title: 'Staff Discount',     desc: '50% discount on all BrimBT Design products, plus early access to new arrivals and sample sales.', emoji: '🛍️' },
  { title: 'Growth Budget',      desc: '$1,500 annual budget per person for professional development, courses, books, and conferences.', emoji: '📚' },
  { title: 'Paid Leave',         desc: 'Generous annual leave, full parental leave for all parents, and sabbatical after 3 years.', emoji: '🌿' },
  { title: 'Health & Wellness',  desc: 'Comprehensive health insurance, monthly wellness stipend, and an employee assistance programme.', emoji: '❤️' },
]

const ROLES = [
  {
    title:    'Senior UI/UX Designer',
    dept:     'Design',
    location: 'New York, NY',
    type:     'Full-time',
    desc:     'Lead the design of our digital customer experience across web and app. You will work closely with engineering and brand teams to build world-class shopping experiences.',
    skills:   ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
  },
  {
    title:    'Fashion Buyer',
    dept:     'Merchandising',
    location: 'New York, NY',
    type:     'Full-time',
    desc:     'Own the buying strategy for one of our key product categories. Partner with the design and production teams to curate a compelling, commercially strong assortment.',
    skills:   ['Trend Forecasting', 'Open-to-Buy Planning', 'Vendor Management', 'Excel'],
  },
  {
    title:    'Digital Marketing Manager',
    dept:     'Marketing',
    location: 'Remote',
    type:     'Full-time',
    desc:     'Drive growth across paid and organic channels. You will manage performance marketing, SEO, email, and influencer partnerships with a data-first mindset.',
    skills:   ['Paid Social', 'Google Ads', 'Email Marketing', 'Analytics'],
  },
  {
    title:    'Customer Experience Lead',
    dept:     'Operations',
    location: 'New York, NY',
    type:     'Full-time',
    desc:     'Build and lead a team delivering exceptional customer service across all channels. Set the standard for how BrimBT customers are treated from first touch to after purchase.',
    skills:   ['Customer Service', 'Team Leadership', 'Zendesk', 'Process Design'],
  },
  {
    title:    'Textile Sourcing Analyst',
    dept:     'Supply Chain',
    location: 'New York, NY',
    type:     'Contract',
    desc:     'Research and evaluate sustainable fabric suppliers globally. Build supplier relationships and ensure our materials meet our strict ethical and environmental standards.',
    skills:   ['Textile Knowledge', 'Sustainability Certification', 'Supplier Negotiation'],
  },
]

function RoleCard({ role }: { role: typeof ROLES[0] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div layout className="border border-brand-accent/15 shadow-brand hover:border-brand-accent/30 transition-colors">
      <div className="p-6 flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap mb-2">
            <Briefcase size={15} className="text-brand-accent flex-shrink-0" />
            <h3 className="text-[16px] font-medium text-brand-black">{role.title}</h3>
            <span className={clsx(
              'text-[9px] tracking-[0.15em] uppercase border px-2.5 py-1',
              role.type === 'Full-time' ? 'border-green-400/40 text-green-600' : 'border-orange-400/40 text-orange-600'
            )}>
              {role.type}
            </span>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-[11px] text-brand-text-muted tracking-wide">{role.dept}</span>
            <div className="flex items-center gap-1.5 text-[11px] text-brand-text-muted">
              <MapPin size={11} className="text-brand-accent" /> {role.location}
            </div>
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setExpanded((o) => !o)}
            className="flex items-center gap-1.5 text-[11px] tracking-[0.12em] uppercase text-brand-text-muted hover:text-brand-accent transition-colors"
          >
            {expanded ? <><ChevronUp size={13} />Less</> : <><ChevronDown size={13} />More</>}
          </button>
          <Link href="/contact" className="text-[10px] tracking-[0.15em] uppercase text-brand-accent border border-brand-accent/30 px-4 py-2 hover:bg-brand-accent/10 transition-colors">
            Apply
          </Link>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-brand-accent/10 pt-5">
              <p className="text-[13px] text-brand-text-secondary leading-relaxed mb-4">{role.desc}</p>
              <div className="flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span key={skill} className="text-[10px] tracking-[0.1em] uppercase border border-brand-accent/20 text-brand-accent px-3 py-1">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function CareersPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-brand-accent/12 bg-brand-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
          <motion.p className="eyebrow mb-4" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
            Join the Team
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(40px,6vw,80px)] font-light text-brand-black leading-[1.05]"
            initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4,duration:0.8 }}
          >
            Build Something <em className="italic text-brand-accent">Bold</em>
          </motion.h1>
          <motion.p
            className="text-[14px] text-brand-text-secondary mt-5 max-w-lg leading-[1.9]"
            initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.6 }}
          >
            We are a small, ambitious team building the next generation of premium fashion. If you care deeply about design, quality, and impact — we want to hear from you.
          </motion.p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-14">

        {/* Benefits */}
        <Reveal className="mb-16">
          <p className="eyebrow mb-8">Why BrimBT</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="border border-brand-accent/15 p-6 shadow-brand hover:border-brand-accent/35 transition-colors">
                  <span className="text-3xl mb-4 block">{b.emoji}</span>
                  <p className="font-display text-lg text-brand-black mb-2">{b.title}</p>
                  <p className="text-[13px] text-brand-text-secondary leading-relaxed">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Open roles */}
        <Reveal className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="eyebrow mb-2">We&apos;re Hiring</p>
              <h2 className="font-display text-3xl font-light text-brand-black">
                Open <em className="italic text-brand-accent">Positions</em>
              </h2>
            </div>
            <span className="font-display text-3xl text-brand-accent/40 font-light">{ROLES.length} roles</span>
          </div>
          <div className="space-y-3">
            {ROLES.map((role) => (
              <RoleCard key={role.title} role={role} />
            ))}
          </div>
        </Reveal>

        {/* Open application */}
        <Reveal>
          <div className="border border-brand-accent/20 p-10 text-center shadow-brand">
            <span className="text-5xl mb-6 block">✨</span>
            <p className="font-display text-2xl text-brand-black mb-3">Don&apos;t see your role?</p>
            <p className="text-[13px] text-brand-text-secondary mb-8 max-w-md mx-auto leading-relaxed">
              We are always open to exceptional talent. Send us your CV and a short note about why you want to join BrimBT Design and what you would bring to the team.
            </p>
            <Link href="/contact" className="btn-primary">Get in Touch</Link>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
