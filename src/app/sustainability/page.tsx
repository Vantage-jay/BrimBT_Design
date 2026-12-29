'use client'

/* ============================================================
   BrimBT Design — Sustainability Page
   File: src/app/sustainability/page.tsx
   ============================================================ */

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Leaf, Recycle, Globe, Heart } from 'lucide-react'

function Reveal({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string
}) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}>
      {children}
    </motion.div>
  )
}

const PILLARS = [
  {
    icon:  Leaf,
    title: 'Materials',
    body:  'We work exclusively with suppliers who meet our strict environmental and ethical standards. Our silk is certified by the Responsible Silk Standard, our linen by the European Flax certification, and our cotton by GOTS (Global Organic Textile Standard). Every material choice is documented and published in our annual transparency report.',
  },
  {
    icon:  Heart,
    title: 'Manufacturing',
    body:  'All our garments are produced in factories that pay fair living wages, provide safe working conditions, and hold either GOTS or SA8000 certification. We visit every partner factory at least once a year and conduct unannounced audits quarterly. Our full supplier list is available on request.',
  },
  {
    icon:  Recycle,
    title: 'Packaging',
    body:  'Our boxes, tissue paper, and mailers are made from post-consumer recycled content and printed with soy-based inks. We have eliminated 100% of single-use plastic from our packaging and operations. Our garment bags are made from recycled PET fabric.',
  },
  {
    icon:  Globe,
    title: 'Giving Back',
    body:  'We donate 1% of every sale to environmental causes through our membership with 1% for the Planet. We also run an annual take-back programme where customers can return old BrimBT pieces for recycling or upcycling — in return they receive a $20 store credit.',
  },
]

const COMMITMENTS = [
  { num: '80%',  label: 'Sustainably Sourced Materials',     sub: 'Certified sustainable across our supply chain' },
  { num: '0',    label: 'Single-Use Plastic',                 sub: 'Fully eliminated from all packaging'           },
  { num: '2027', label: 'Carbon Neutral Target',              sub: 'Across our entire operations and supply chain' },
  { num: '1%',   label: 'Revenue to Planet',                  sub: 'Via 1% for the Planet membership'              },
]

const CERTIFICATIONS = [
  { name: 'GOTS Certified',           desc: 'Global Organic Textile Standard'       },
  { name: 'SA8000',                   desc: 'Social Accountability Standard'        },
  { name: 'Responsible Silk Standard',desc: 'Animal welfare in silk production'     },
  { name: 'European Flax',            desc: 'Traceability for linen fibres'         },
  { name: 'B Corp (Pending)',         desc: 'Highest social and environmental bars' },
  { name: '1% for the Planet',        desc: 'Annual donation commitment'            },
]

export default function SustainabilityPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex flex-col justify-end px-6 lg:px-15 pb-20 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1600&q=85"
          alt="Sustainability"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/20" />
        <div className="relative z-10 max-w-3xl">
          <motion.p className="eyebrow mb-4" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
            Our Commitment
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(44px,6vw,88px)] font-light text-white leading-[1.05]"
            initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4,duration:0.8 }}
          >
            Fashion with a <em className="italic text-brand-accent">Future</em>
          </motion.h1>
          <motion.p
            className="text-[14px] text-white/60 mt-5 max-w-lg leading-[1.9]"
            initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.6 }}
          >
            We believe sustainable fashion is not a trend — it is a responsibility. Here is what we are doing about it.
          </motion.p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">

        {/* Key commitments */}
        <Reveal className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {COMMITMENTS.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.1}>
                <div className="border border-brand-accent/15 p-6 text-center shadow-brand">
                  <p className="font-display text-[clamp(36px,4vw,52px)] text-brand-accent font-light leading-none mb-3">{c.num}</p>
                  <p className="font-display text-[14px] text-brand-black mb-1">{c.label}</p>
                  <p className="text-[11px] text-brand-text-muted">{c.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Four pillars */}
        <Reveal className="mb-20">
          <p className="eyebrow mb-4">Our Four Pillars</p>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-light text-brand-black mb-12">
            What We&apos;re <em className="italic text-brand-accent">Doing</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.1}>
                <div className="border border-brand-accent/15 p-8 shadow-brand hover:border-brand-accent/35 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-brand-accent-bg border border-brand-accent/20 flex items-center justify-center mb-5">
                    <pillar.icon size={18} className="text-brand-accent" />
                  </div>
                  <p className="eyebrow mb-3">{pillar.title}</p>
                  <p className="text-[14px] text-brand-text-secondary leading-[1.9]">{pillar.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Certifications */}
        <Reveal className="mb-16">
          <p className="eyebrow mb-8">Certifications &amp; Standards</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 0.06}>
                <div className="border border-brand-accent/15 p-5 flex items-center gap-4 shadow-brand hover:border-brand-accent/35 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-green-100 border border-green-400/30 flex items-center justify-center flex-shrink-0">
                    <Leaf size={14} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-brand-black">{cert.name}</p>
                    <p className="text-[11px] text-brand-text-muted">{cert.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <div className="bg-gradient-to-br from-[#0e1a14] to-[#0a0a0a] px-10 py-14 text-center relative overflow-hidden">
            <span className="absolute inset-0 flex items-center justify-center font-display text-[18vw] text-green-900/10 font-bold select-none pointer-events-none leading-none">
              🌱
            </span>
            <div className="relative z-10">
              <p className="eyebrow mb-4">Join Us</p>
              <h3 className="font-display text-[clamp(28px,4vw,48px)] font-light text-white mb-5">
                Wear It, Return It, <em className="italic text-brand-accent">Repeat</em>
              </h3>
              <p className="text-[13px] text-white/60 mb-10 max-w-sm mx-auto leading-relaxed">
                Return any old BrimBT piece for recycling and receive a $20 store credit. No conditions, no minimum spend.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/contact" className="btn-primary">Learn More</Link>
                <Link href="/products" className="text-[11px] tracking-[0.15em] uppercase text-white/60 border border-white/15 px-6 py-4 hover:border-white/40 hover:text-white transition-colors">
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
