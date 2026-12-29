'use client'

/* ============================================================
   BrimBT Design — Collections / Lookbook Page
   File: src/app/collections/page.tsx
   ============================================================ */

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { COLLECTION_IMAGES, LOOKBOOK_IMAGES } from '@/lib/images'
import clsx from 'clsx'

// ── 1. DATA ────────────────────────────────────────────────

const COLLECTIONS = [
  {
    id:        'ss2026',
    season:    'SS 2026',
    title:     'The Gold Hour',
    subtitle:  'Spring / Summer 2026',
    desc:      'Drenched in warm light and fluid silhouettes — a collection for every hour that belongs to you. Silk, linen, and leather in earthy gold tones.',
    items:     32,
    href:      '/products?collection=ss2026',
    featured:  true,
    emoji:     '🌾',
    bg:        'from-[#2a1f0d] to-[#1a1208]',
  },
  {
    id:        'essentials',
    season:    'Year-Round',
    title:     'The Essentials Edit',
    subtitle:  'Core Collection',
    desc:      'The building blocks of a wardrobe that lasts. Seamless bodies, structured basics, and everyday footwear designed to outlast every trend.',
    items:     24,
    href:      '/products?category=essentials',
    featured:  false,
    emoji:     '🧵',
    bg:        'from-[#1a1612] to-[#111008]',
  },
  {
    id:        'footwear',
    season:    'SS 2026',
    title:     'Ground Theory',
    subtitle:  'Footwear Collection',
    desc:      'From sculptured heels to cloud-cushion runners — footwear engineered to carry you further, in more ways than one.',
    items:     18,
    href:      '/products?category=footwear',
    featured:  false,
    emoji:     '👟',
    bg:        'from-[#141214] to-[#0a0a0a]',
  },
  {
    id:        'accessories',
    season:    'SS 2026',
    title:     'Detail Matters',
    subtitle:  'Accessories Collection',
    desc:      'Jewellery, bags, and accessories that complete the picture. Each piece considered, nothing incidental.',
    items:     14,
    href:      '/products?category=accessories',
    featured:  false,
    emoji:     '💍',
    bg:        'from-[#1a1510] to-[#0f0d0a]',
  },
]

const LOOKBOOK_STORIES = [
  {
    id:    '1',
    title: 'Morning Light',
    sub:   'The at-home uniform',
    desc:  'Silk wraps, ribbed bodies, and linen sets that make staying in feel like a statement.',
    emoji: '☀️',
  },
  {
    id:    '2',
    title: 'Into the City',
    sub:   'From desk to dinner',
    desc:  'Blazers, wide-leg trousers, and block heel mules. The look that moves with your day.',
    emoji: '🏙️',
  },
  {
    id:    '3',
    title: 'After Dark',
    sub:   'Evening presence',
    desc:  'Deep necklines, silk charmeuse, gold jewellery. Dressing for the version of yourself who shows up fully.',
    emoji: '🌙',
  },
]

// ── 2. HELPERS ─────────────────────────────────────────────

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

// ── 3. COLLECTION CARD ─────────────────────────────────────

function CollectionCard({ col, featured = false }: { col: typeof COLLECTIONS[0]; featured?: boolean }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={clsx('relative overflow-hidden group', featured ? 'col-span-2 row-span-2' : '')}
    >
      <Link href={col.href} className="block w-full h-full">
        {/* Background image */}
        <div className="relative w-full h-full min-h-[400px] overflow-hidden">
          <Image
            src={COLLECTION_IMAGES[col.id] ?? COLLECTION_IMAGES.ss2026}
            alt={col.title}
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            className={clsx(
              'object-cover transition-transform duration-700',
              hovered && 'scale-[1.04]'
            )}
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <p className="text-[9px] tracking-[0.3em] uppercase text-brand-accent mb-2">{col.season}</p>
          <h2 className={clsx(
            'font-display font-light text-white leading-tight mb-2',
            featured ? 'text-[clamp(28px,4vw,52px)]' : 'text-2xl'
          )}>
            {col.title}
          </h2>
          <p className="text-[12px] text-white/60 mb-1">{col.subtitle}</p>

          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[13px] text-white/80 leading-relaxed mt-3 mb-4 max-w-sm">{col.desc}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-3 mt-3">
            <span className="text-[11px] tracking-[0.2em] uppercase text-white/80 hover:text-brand-accent transition-colors flex items-center gap-2">
              Explore {col.items} pieces
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>

        {/* Top right arrow */}
        <div className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-300">
          <ArrowUpRight size={14} className="text-white" />
        </div>
      </Link>
    </motion.div>
  )
}

// ── 4. PAGE ────────────────────────────────────────────────

export default function CollectionsPage() {
  return (
    <div>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative min-h-[55vh] flex flex-col justify-end px-6 lg:px-15 pb-20 overflow-hidden bg-gradient-to-br from-[#1c1611] to-[#0a0a0a]">
        <span aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[22vw] font-semibold text-brand-accent/[0.03] leading-none select-none pointer-events-none whitespace-nowrap">
          SS26
        </span>
        <div className="relative z-10 max-w-3xl">
          <motion.p className="eyebrow mb-4" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2,duration:0.6 }}>
            Collections — 2026
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(44px,7vw,96px)] font-light text-white leading-[1.02]"
            initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4,duration:0.8,ease:[0.22,1,0.36,1] }}
          >
            Stories Told<br />
            Through <em className="italic text-brand-accent">Cloth</em>
          </motion.h1>
          <motion.p
            className="text-[14px] text-white/60 mt-6 max-w-md leading-[1.9]"
            initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.6 }}
          >
            Each collection is a chapter. Explore the full SS 2026 range and our year-round essentials.
          </motion.p>
        </div>
      </section>

      {/* ── Collections Grid ──────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
        <Reveal className="mb-10">
          <p className="eyebrow mb-3">SS 2026 &amp; Ongoing</p>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-light text-brand-black">
            All <em className="italic text-brand-accent">Collections</em>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 auto-rows-[400px]">
          {COLLECTIONS.map((col, i) => (
            <Reveal key={col.id} delay={i * 0.1}>
              <CollectionCard col={col} featured={col.featured} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Lookbook Stories ─────────────────────────────── */}
      <section className="border-y border-brand-accent/12 bg-brand-surface py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15">
          <Reveal className="mb-12">
            <p className="eyebrow mb-3">The Lookbook</p>
            <h2 className="font-display text-[clamp(28px,4vw,48px)] font-light text-brand-black">
              Styled <em className="italic text-brand-accent">Stories</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOOKBOOK_STORIES.map((story, i) => (
              <Reveal key={story.id} delay={i * 0.1}>
                <Link href={`/products?story=${story.id}`} className="group block">
                  <div className="aspect-[3/4] overflow-hidden mb-5 relative">
                    <Image
                      src={Object.values(LOOKBOOK_IMAGES)[i] ?? LOOKBOOK_IMAGES.morning}
                      alt={story.title}
                      fill
                      sizes="(max-width:768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-white flex items-center gap-2">
                        Shop This Story <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted mb-1">{story.sub}</p>
                  <h3 className="font-display text-xl text-brand-black group-hover:text-brand-accent transition-colors mb-2">{story.title}</h3>
                  <p className="text-[13px] text-brand-text-secondary leading-relaxed">{story.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── New Arrivals Banner ───────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
        <Reveal>
          <div className="relative overflow-hidden bg-brand-black px-10 lg:px-16 py-14 flex flex-col md:flex-row items-center justify-between gap-10">
            <span aria-hidden className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[200px] font-bold text-brand-accent/[0.04] leading-none select-none pointer-events-none">
              NEW
            </span>
            <div className="relative z-10">
              <p className="eyebrow mb-4">Just Dropped</p>
              <h2 className="font-display text-[clamp(28px,4vw,48px)] font-light text-white leading-tight mb-3">
                New <em className="italic text-brand-accent">Arrivals</em><br />
                SS 2026
              </h2>
              <p className="text-[13px] text-white/60 max-w-sm leading-relaxed">
                Fresh silhouettes and new colourways just added to the collection.
              </p>
            </div>
            <div className="relative z-10 flex gap-4 flex-shrink-0">
              <Link href="/products?badge=new" className="btn-primary">Shop New Arrivals</Link>
              <Link href="/products" className="text-[11px] tracking-[0.15em] uppercase text-white/60 border border-white/15 px-6 py-4 hover:border-white/40 hover:text-white transition-colors">
                All Products
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
