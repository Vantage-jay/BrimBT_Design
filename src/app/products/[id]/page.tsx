'use client'

/* ============================================================
   BrimBT Design — Product Detail Page
   File: src/app/products/[id]/page.tsx
   ============================================================ */

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Heart, Share2, ChevronDown, ChevronUp,
  Star, Truck, RotateCcw, Shield, ArrowLeft,
  Plus, Minus, Check,
} from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { getProductImage, PRODUCT_IMAGES } from '@/lib/images'
import type { Product, Review } from '@/types'
import clsx from 'clsx'

// ── 1. MOCK PRODUCT DATA ───────────────────────────────────

const ALL_PRODUCTS: Product[] = [
  {
    id: '1', name: 'Silk Body Wrap Dress', brand: 'BrimBT Studio', slug: 'silk-body-wrap-dress',
    category: 'clothing', price: 189, badge: 'new',
    description: 'A fluid wrap silhouette in pure silk charmeuse. The adjustable tie waist allows the dress to be worn short or long, making it effortlessly transitional from day to evening.',
    details: [
      '100% silk charmeuse', 'Adjustable wrap front with tie belt', 'Fully lined',
      'Deep V-neck', 'Available in XS–XL', 'Dry clean only',
    ],
    materials: '100% Silk Charmeuse, Lining: 100% Viscose',
    care: ['Dry clean only', 'Store on a padded hanger', 'Keep away from direct sunlight'],
    images: [{ url: '', alt: 'Silk Body Wrap Dress' }],
    variants: [
      { size: 'XS', stock: 4 }, { size: 'S', stock: 8 },
      { size: 'M', stock: 6 }, { size: 'L', stock: 3 }, { size: 'XL', stock: 0 },
    ],
    rating: 4.9, reviewCount: 124, isFeatured: true, isNew: true, createdAt: '2026-01-01',
  },
  {
    id: '2', name: 'Cloud Runner Sneakers', brand: 'BrimBT Footwear', slug: 'cloud-runner-sneakers',
    category: 'footwear', price: 142, originalPrice: 180, badge: 'sale',
    description: 'Ultra-light performance sneakers with a knit upper and cloud-cushion sole. Engineered for all-day comfort without sacrificing style.',
    details: [
      'Recycled knit upper', 'Cloud-cushion EVA sole', 'Memory foam insole',
      'Lace-up closure', 'Available in EU 38–41',
    ],
    materials: 'Upper: Recycled Polyester Knit, Sole: EVA, Insole: Memory Foam',
    care: ['Spot clean with damp cloth', 'Air dry away from direct heat', 'Do not machine wash'],
    images: [{ url: '', alt: 'Cloud Runner Sneakers' }],
    variants: [
      { size: '38', stock: 5 }, { size: '39', stock: 7 },
      { size: '40', stock: 4 }, { size: '41', stock: 2 },
    ],
    rating: 4.8, reviewCount: 89, isFeatured: true, isNew: false, createdAt: '2026-01-05',
  },
  {
    id: '3', name: 'Linen Wide Leg Set', brand: 'BrimBT Studio', slug: 'linen-wide-leg-set',
    category: 'clothing', price: 224, badge: null,
    description: 'A matching wide-leg trouser and relaxed shirt in Belgian linen. Naturally breathable and effortlessly elevated — the co-ord that does the work for you.',
    details: [
      '100% Belgian linen', 'Wide-leg trouser with elasticated waist', 'Oversized shirt with chest pocket',
      'Available in S–XL', 'Prewashed for softness',
    ],
    materials: '100% Belgian Linen',
    care: ['Machine wash cold, gentle cycle', 'Reshape while damp', 'Iron on medium heat'],
    images: [{ url: '', alt: 'Linen Wide Leg Set' }],
    variants: [
      { size: 'S', stock: 6 }, { size: 'M', stock: 9 },
      { size: 'L', stock: 5 }, { size: 'XL', stock: 3 },
    ],
    rating: 4.7, reviewCount: 67, isFeatured: true, isNew: false, createdAt: '2026-01-10',
  },
  {
    id: '4', name: 'Sculptured Heel Mule', brand: 'BrimBT Footwear', slug: 'sculptured-heel-mule',
    category: 'footwear', price: 165, badge: 'hot',
    description: 'An architectural block heel mule with a pointed toe and padded footbed. The sculptured heel is 7cm and finished in matching suede.',
    details: [
      'Genuine suede upper', 'Padded leather footbed', '7cm block heel',
      'Pointed open toe', 'Available in EU 36–39',
    ],
    materials: 'Upper: 100% Genuine Suede, Sole: Leather',
    care: ['Brush with suede brush', 'Treat with suede protector', 'Store in dust bag'],
    images: [{ url: '', alt: 'Sculptured Heel Mule' }],
    variants: [
      { size: '36', stock: 3 }, { size: '37', stock: 5 },
      { size: '38', stock: 4 }, { size: '39', stock: 6 },
    ],
    rating: 4.9, reviewCount: 102, isFeatured: true, isNew: false, createdAt: '2026-01-12',
  },
  {
    id: '5', name: 'Ribbed Bodysuit', brand: 'BrimBT Studio', slug: 'ribbed-bodysuit',
    category: 'clothing', price: 89, badge: 'new',
    description: 'A seamless ribbed bodysuit with a scoop neck and snap closure. Designed to layer effortlessly under trousers, skirts, or alone as a top.',
    details: [
      'Seamless rib knit', 'Scoop neck', 'Snap closure at gusset',
      'Fits close to the body', 'Available in XS–L',
    ],
    materials: '95% Polyamide, 5% Elastane',
    care: ['Machine wash cold', 'Do not tumble dry', 'Reshape and lay flat to dry'],
    images: [{ url: '', alt: 'Ribbed Bodysuit' }],
    variants: [
      { size: 'XS', stock: 6 }, { size: 'S', stock: 10 },
      { size: 'M', stock: 8 }, { size: 'L', stock: 4 },
    ],
    rating: 4.6, reviewCount: 58, isFeatured: false, isNew: true, createdAt: '2026-01-15',
  },
  {
    id: '6', name: 'Platform Chelsea Boot', brand: 'BrimBT Footwear', slug: 'platform-chelsea-boot',
    category: 'footwear', price: 198, badge: null,
    description: 'A chunky platform Chelsea boot in pull-up leather. The 4cm platform sole adds height and edge without compromising comfort.',
    details: [
      'Full-grain pull-up leather', 'Elastic side gussets', '4cm platform rubber sole',
      'Leather lining and insole', 'Available in EU 37–40',
    ],
    materials: 'Upper: Full-Grain Leather, Sole: Rubber',
    care: ['Polish with leather cream', 'Store with shoe trees', 'Keep away from water'],
    images: [{ url: '', alt: 'Platform Chelsea Boot' }],
    variants: [
      { size: '37', stock: 4 }, { size: '38', stock: 6 },
      { size: '39', stock: 5 }, { size: '40', stock: 3 },
    ],
    rating: 4.7, reviewCount: 43, isFeatured: false, isNew: false, createdAt: '2026-01-18',
  },
  {
    id: '7', name: 'Oversized Blazer', brand: 'BrimBT Studio', slug: 'oversized-blazer',
    category: 'clothing', price: 265, badge: null,
    description: 'A power-shouldered oversized blazer in Italian wool-blend. Fully lined with a single-button closure and two flap pockets.',
    details: [
      '65% Wool, 35% Polyester', 'Fully lined', 'Single-button closure',
      'Padded shoulders', 'Two flap pockets', 'Available in S–XL',
    ],
    materials: 'Shell: 65% Wool, 35% Polyester. Lining: 100% Viscose',
    care: ['Dry clean recommended', 'Steam to remove creases', 'Store on a wide hanger'],
    images: [{ url: '', alt: 'Oversized Blazer' }],
    variants: [
      { size: 'S', stock: 3 }, { size: 'M', stock: 5 },
      { size: 'L', stock: 4 }, { size: 'XL', stock: 2 },
    ],
    rating: 4.8, reviewCount: 76, isFeatured: false, isNew: false, createdAt: '2026-01-20',
  },
  {
    id: '8', name: 'Woven Tote Bag', brand: 'BrimBT Studio', slug: 'woven-tote-bag',
    category: 'bags', price: 134, badge: 'new',
    description: 'A handwoven structured tote in natural raffia and leather trim. Spacious enough for a full day\'s essentials with an interior zip pocket.',
    details: [
      'Handwoven natural raffia body', 'Full-grain leather handles and trim',
      'Interior zip pocket', 'Magnetic snap closure', 'One size',
    ],
    materials: 'Body: Natural Raffia, Handles: Full-Grain Leather',
    care: ['Spot clean only', 'Store in dust bag', 'Keep away from moisture'],
    images: [{ url: '', alt: 'Woven Tote Bag' }],
    variants: [{ size: 'One Size', stock: 12 }],
    rating: 4.5, reviewCount: 34, isFeatured: false, isNew: true, createdAt: '2026-01-22',
  },
  {
    id: '9', name: 'Gold Chain Necklace', brand: 'BrimBT Studio', slug: 'gold-chain-necklace',
    category: 'accessories', price: 79, badge: null,
    description: 'An 18k gold-plated link chain necklace with a lobster claw clasp. Layerable and water resistant.',
    details: [
      '18k gold plating over sterling silver', 'Water resistant', '45cm chain length',
      'Lobster claw clasp', 'One size',
    ],
    materials: '18k Gold Plating over Sterling Silver (925)',
    care: ['Avoid perfume and chemicals', 'Store in jewellery pouch', 'Wipe clean with soft cloth'],
    images: [{ url: '', alt: 'Gold Chain Necklace' }],
    variants: [{ size: 'One Size', stock: 20 }],
    rating: 4.9, reviewCount: 91, isFeatured: false, isNew: false, createdAt: '2026-01-24',
  },
  {
    id: '10', name: 'Seamless Bike Shorts', brand: 'BrimBT Studio', slug: 'seamless-bike-shorts',
    category: 'essentials', price: 64, originalPrice: 85, badge: 'sale',
    description: 'High-waist seamless bike shorts with a compression fit. Moisture-wicking fabric keeps you cool and confident all day.',
    details: [
      'Seamless construction', 'High-rise waistband', 'Compression fit',
      'Moisture-wicking', '4-way stretch', 'Available in XS–L',
    ],
    materials: '78% Polyamide, 22% Elastane',
    care: ['Machine wash cold', 'Do not tumble dry', 'Wash with similar colours'],
    images: [{ url: '', alt: 'Seamless Bike Shorts' }],
    variants: [
      { size: 'XS', stock: 8 }, { size: 'S', stock: 10 },
      { size: 'M', stock: 7 }, { size: 'L', stock: 5 },
    ],
    rating: 4.6, reviewCount: 112, isFeatured: false, isNew: false, createdAt: '2026-01-26',
  },
  {
    id: '11', name: 'Strappy Sandal', brand: 'BrimBT Footwear', slug: 'strappy-sandal',
    category: 'footwear', price: 118, badge: null,
    description: 'A minimalist strappy flat sandal in nappa leather. The adjustable ankle strap ensures a secure fit across all foot widths.',
    details: [
      'Nappa leather upper', 'Padded leather footbed', 'Adjustable ankle buckle',
      'Thin rubber sole', 'Available in EU 36–39',
    ],
    materials: 'Upper & Lining: Nappa Leather, Sole: Rubber',
    care: ['Clean with leather wipe', 'Store in dust bag', 'Allow to air dry naturally'],
    images: [{ url: '', alt: 'Strappy Sandal' }],
    variants: [
      { size: '36', stock: 6 }, { size: '37', stock: 8 },
      { size: '38', stock: 5 }, { size: '39', stock: 4 },
    ],
    rating: 4.4, reviewCount: 29, isFeatured: false, isNew: false, createdAt: '2026-01-28',
  },
  {
    id: '12', name: 'Knit Midi Dress', brand: 'BrimBT Studio', slug: 'knit-midi-dress',
    category: 'clothing', price: 178, badge: 'limited',
    description: 'A fine-knit midi dress with a side slit and ribbed crew neck. The relaxed fit flows beautifully and the fabric has just enough stretch for all-day comfort.',
    details: [
      'Fine-gauge knit', 'Crew neck', 'Side slit at hem',
      'Midi length', 'Relaxed fit', 'Available in XS–L (limited sizes)',
    ],
    materials: '70% Viscose, 30% Polyamide',
    care: ['Hand wash or delicate cycle', 'Lay flat to dry', 'Steam, do not iron directly'],
    images: [{ url: '', alt: 'Knit Midi Dress' }],
    variants: [
      { size: 'XS', stock: 2 }, { size: 'S', stock: 3 },
      { size: 'M', stock: 2 }, { size: 'L', stock: 1 },
    ],
    rating: 4.8, reviewCount: 55, isFeatured: false, isNew: false, createdAt: '2026-01-30',
  },
]

const MOCK_REVIEWS: Review[] = [
  { id: 'r1', author: 'Sarah M.', rating: 5, date: 'May 10, 2026', verified: true,  size: 'S', fit: 'true_to_size', body: 'Absolutely stunning. The fabric is exactly as described — incredibly luxurious. I wore it to a dinner party and received so many compliments. The fit is perfect, runs true to size.' },
  { id: 'r2', author: 'Priya K.', rating: 5, date: 'Apr 28, 2026', verified: true,  size: 'XS', fit: 'true_to_size', body: 'I was hesitant ordering silk online but this exceeded expectations. The quality is exceptional and delivery was incredibly fast. Sizing is spot on.' },
  { id: 'r3', author: 'Emma R.', rating: 4, date: 'Apr 15, 2026', verified: true,  size: 'M', fit: 'runs_large', body: 'Beautiful dress, slightly runs large in my experience — I am usually an M but could have gone with an S. The colour is gorgeous in person. Would still highly recommend.' },
  { id: 'r4', author: 'Lena T.', rating: 5, date: 'Mar 22, 2026', verified: false, size: 'S', fit: 'true_to_size', body: 'Third purchase from BrimBT and they never disappoint. The wrap style is so flattering and the tie is adjustable so you can wear it at different lengths.' },
]

const RELATED_PRODUCTS = ALL_PRODUCTS.slice(2, 6)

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

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={star <= Math.round(rating) ? 'text-brand-accent fill-brand-accent' : 'text-brand-text-muted'}
        />
      ))}
    </div>
  )
}

function ImagePlaceholder({ product }: { product: Product }) {
  const imgs = PRODUCT_IMAGES[product.slug] ?? []
  const main = imgs[0] ?? getProductImage(product.slug, product.category, 0)
  return (
    <div className="relative w-full h-full overflow-hidden">
      <Image
        src={main}
        alt={product.name}
        fill
        sizes="(max-width:768px) 100vw, 50vw"
        className="object-cover"
        priority
      />
    </div>
  )
}

// ── 3. SIZE SELECTOR ───────────────────────────────────────

function SizeSelector({
  variants, selected, onSelect,
}: {
  variants: Product['variants']; selected: string; onSelect: (s: string) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] tracking-[0.2em] uppercase text-brand-text-secondary">
          Size: <span className="text-brand-black font-medium">{selected}</span>
        </p>
        <Link href="/sizing" className="text-[10px] tracking-[0.15em] uppercase text-brand-text-muted hover:text-brand-accent transition-colors underline underline-offset-2">
          Size Guide
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {variants.map((v) => {
          const oos = v.stock === 0
          return (
            <button
              key={v.size}
              onClick={() => !oos && onSelect(v.size)}
              disabled={oos}
              className={clsx(
                'min-w-[48px] h-11 px-3 border text-[12px] transition-all duration-200',
                oos
                  ? 'border-brand-text-muted/20 text-brand-text-muted/40 cursor-not-allowed line-through'
                  : selected === v.size
                  ? 'border-brand-accent bg-brand-accent text-white'
                  : 'border-brand-accent/25 text-brand-text-secondary hover:border-brand-accent hover:text-brand-black'
              )}
            >
              {v.size}
              {v.stock > 0 && v.stock <= 3 && (
                <span className="block text-[8px] text-orange-500 leading-none mt-0.5">Only {v.stock} left</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── 4. QUANTITY SELECTOR ────────────────────────────────────

function QuantitySelector({
  value, max, onChange,
}: {
  value: number; max: number; onChange: (n: number) => void
}) {
  return (
    <div className="flex items-center border border-brand-accent/25 w-fit">
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        className="w-11 h-11 flex items-center justify-center text-brand-text-secondary hover:text-brand-black transition-colors"
      >
        <Minus size={14} />
      </button>
      <span className="w-10 text-center text-[14px] text-brand-black">{value}</span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="w-11 h-11 flex items-center justify-center text-brand-text-secondary hover:text-brand-black transition-colors disabled:opacity-30"
      >
        <Plus size={14} />
      </button>
    </div>
  )
}

// ── 5. ACCORDION ────────────────────────────────────────────

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-brand-accent/15">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="text-[12px] tracking-[0.18em] uppercase font-medium text-brand-black">{title}</span>
        {open
          ? <ChevronUp size={15} className="text-brand-text-muted" />
          : <ChevronDown size={15} className="text-brand-text-muted" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── 6. REVIEWS SECTION ─────────────────────────────────────

function ReviewsSection({ product }: { product: Product }) {
  const ratingCounts = [5, 4, 3, 2, 1].map((r) => ({
    r,
    count: MOCK_REVIEWS.filter((rev) => rev.rating === r).length,
  }))

  return (
    <section className="border-t border-brand-accent/12 py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-15">
        <Reveal className="mb-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow mb-3">Customer Reviews</p>
              <h2 className="font-display text-3xl font-light text-brand-black">
                What They <em className="italic text-brand-accent">Say</em>
              </h2>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl text-brand-accent font-light leading-none">{product.rating}</p>
              <StarRating rating={product.rating} />
              <p className="text-[11px] text-brand-text-muted mt-1">{product.reviewCount} reviews</p>
            </div>
          </div>
        </Reveal>

        {/* Rating bar chart */}
        <Reveal className="mb-10 max-w-sm">
          <div className="space-y-2">
            {ratingCounts.map(({ r, count }) => (
              <div key={r} className="flex items-center gap-3">
                <span className="text-[11px] text-brand-text-muted w-3">{r}</span>
                <Star size={11} className="text-brand-accent fill-brand-accent flex-shrink-0" />
                <div className="flex-1 h-1.5 bg-brand-accent/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-brand-accent rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / MOCK_REVIEWS.length) * 100}%` }}
                    transition={{ duration: 0.8, delay: (5 - r) * 0.08 }}
                  />
                </div>
                <span className="text-[11px] text-brand-text-muted w-4 text-right">{count}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Individual reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_REVIEWS.map((review, i) => (
            <Reveal key={review.id} delay={i * 0.08}>
              <div className="border border-brand-accent/15 p-6 shadow-brand">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[13px] font-medium text-brand-black">{review.author}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating rating={review.rating} size={12} />
                      {review.verified && (
                        <span className="text-[9px] tracking-[0.12em] uppercase text-green-500 flex items-center gap-1">
                          <Check size={9} /> Verified
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-brand-text-muted">{review.date}</p>
                </div>

                {review.size && (
                  <p className="text-[11px] text-brand-text-muted mb-3">
                    Size: <span className="text-brand-black">{review.size}</span>
                    {review.fit && (
                      <> · Fit: <span className="text-brand-black capitalize">
                        {review.fit.replace(/_/g, ' ')}
                      </span></>
                    )}
                  </p>
                )}

                <p className="text-[13px] text-brand-text-secondary leading-relaxed">{review.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── 7. RELATED PRODUCTS ─────────────────────────────────────

function RelatedProducts({ current }: { current: Product }) {
  const related = ALL_PRODUCTS.filter((p) => p.id !== current.id && p.category === current.category).slice(0, 4)
  if (related.length === 0) return null

  return (
    <section className="border-t border-brand-accent/12 py-16 bg-brand-surface">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-15">
        <Reveal className="mb-10">
          <p className="eyebrow mb-3">You May Also Like</p>
          <h2 className="font-display text-3xl font-light text-brand-black">
            More from <em className="italic text-brand-accent">{current.brand}</em>
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {related.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <Link href={`/products/${p.slug}`} className="group block">
                <div className="aspect-[3/4] bg-brand-surface-2 overflow-hidden mb-4 relative">
                  <Image
                    src={getProductImage(p.slug, p.category, 0)}
                    alt={p.name}
                    fill
                    sizes="25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {p.badge && (
                    <span className={clsx(
                      'absolute top-3 left-3 text-[9px] font-medium tracking-[0.15em] uppercase px-2.5 py-1',
                      p.badge === 'new' ? 'bg-brand-accent text-white' :
                      p.badge === 'sale' ? 'bg-red-500 text-white' :
                      p.badge === 'hot' ? 'bg-orange-500 text-white' : 'bg-purple-600 text-white'
                    )}>{p.badge}</span>
                  )}
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted mb-1">{p.brand}</p>
                <p className="font-display text-[16px] text-brand-black group-hover:text-brand-accent transition-colors mb-1">{p.name}</p>
                <p className="text-[14px] text-brand-black">
                  ${p.price}
                  {p.originalPrice && (
                    <span className="ml-2 text-brand-text-muted line-through text-[12px]">${p.originalPrice}</span>
                  )}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── 8. MAIN PAGE ───────────────────────────────────────────

export default function ProductDetailPage() {
  const params  = useParams()
  const slugOrId = Array.isArray(params.id) ? params.id[0] : params.id ?? ''

  const product = ALL_PRODUCTS.find(
    (p) => p.slug === slugOrId || p.id === slugOrId
  ) ?? ALL_PRODUCTS[0]

  const addItem = useCartStore((s) => s.addItem)

  // ── State ──────────────────────────────────────────────
  const firstInStock = product.variants.find((v) => v.stock > 0)
  const [selectedSize,  setSelectedSize]  = useState(firstInStock?.size ?? '')
  const [qty,           setQty]           = useState(1)
  const [wishlisted,    setWishlisted]    = useState(false)
  const [addedToCart,   setAddedToCart]   = useState(false)
  const [sizeError,     setSizeError]     = useState(false)

  const selectedVariant = product.variants.find((v) => v.size === selectedSize)
  const maxQty          = selectedVariant?.stock ?? 1

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return }
    setSizeError(false)
    addItem(product, selectedSize, qty)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size)
    setSizeError(false)
    setQty(1)
  }

  const formattedPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)
  const formattedOriginal = product.originalPrice
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.originalPrice)
    : null
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="max-w-[1440px] mx-auto px-6 lg:px-15 py-5 flex items-center gap-2 text-[11px] text-brand-text-muted">
        <Link href="/" className="hover:text-brand-black transition-colors">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/products" className="hover:text-brand-black transition-colors">Products</Link>
        <span className="opacity-40">/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-brand-black transition-colors capitalize">
          {product.category}
        </Link>
        <span className="opacity-40">/</span>
        <span className="text-brand-black">{product.name}</span>
      </nav>

      {/* Main product section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-15 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-14 items-start">

          {/* ── Images ───────────────────────────────────── */}
          <div className="grid grid-cols-[1fr_1fr] gap-3">
            {/* Main large image */}
            <div className="col-span-2 aspect-[4/5] overflow-hidden shadow-brand relative">
              <Image
                src={getProductImage(product.slug, product.category, 0)}
                alt={product.name}
                fill
                priority
                sizes="(max-width:1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            {/* Two smaller images */}
            {[1, 2].map((n) => (
              <div key={n} className="aspect-square overflow-hidden shadow-brand relative">
                <Image
                  src={getProductImage(product.slug, product.category, n)}
                  alt={`${product.name} view ${n + 1}`}
                  fill
                  sizes="(max-width:1024px) 50vw, 27vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          {/* ── Info ─────────────────────────────────────── */}
          <div className="lg:sticky lg:top-28">
            {/* Back link */}
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-brand-text-muted hover:text-brand-accent transition-colors mb-6"
            >
              <ArrowLeft size={13} /> All Products
            </Link>

            {/* Badge */}
            {product.badge && (
              <div className="mb-4">
                <span className={clsx(
                  'text-[9px] font-medium tracking-[0.2em] uppercase px-3 py-1.5',
                  product.badge === 'new'     ? 'bg-brand-accent text-white' :
                  product.badge === 'sale'    ? 'bg-red-500 text-white' :
                  product.badge === 'hot'     ? 'bg-orange-500 text-white' :
                                               'bg-purple-600 text-white'
                )}>
                  {product.badge}
                </span>
              </div>
            )}

            {/* Brand */}
            <p className="text-[11px] tracking-[0.25em] uppercase text-brand-text-muted mb-2">{product.brand}</p>

            {/* Name */}
            <h1 className="font-display text-[clamp(28px,3.5vw,44px)] font-light text-brand-black leading-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={product.rating} />
              <span className="text-[12px] text-brand-text-muted">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-7">
              <span className="font-display text-3xl font-light text-brand-black">{formattedPrice}</span>
              {formattedOriginal && (
                <>
                  <span className="text-[16px] text-brand-text-muted line-through">{formattedOriginal}</span>
                  <span className="text-[12px] font-medium text-red-500">Save {discount}%</span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-[14px] text-brand-text-secondary leading-[1.9] mb-8">
              {product.description}
            </p>

            {/* Size selector */}
            <div className="mb-6">
              <SizeSelector
                variants={product.variants}
                selected={selectedSize}
                onSelect={handleSizeSelect}
              />
              {sizeError && (
                <p className="text-[11px] text-red-500 mt-2">Please select a size before adding to cart.</p>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex gap-3 mb-6">
              <QuantitySelector value={qty} max={maxQty} onChange={setQty} />
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={clsx(
                  'flex-1 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2',
                  addedToCart
                    ? 'bg-green-500 text-white'
                    : 'bg-brand-accent text-white hover:bg-brand-accent-dark'
                )}
              >
                <AnimatePresence mode="wait">
                  {addedToCart ? (
                    <motion.span key="added" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2">
                      <Check size={14} /> Added to Cart
                    </motion.span>
                  ) : (
                    <motion.span key="add" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                      Add to Cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Wishlist */}
              <button
                onClick={() => setWishlisted((w) => !w)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={clsx(
                  'w-12 h-12 border flex items-center justify-center transition-all',
                  wishlisted
                    ? 'border-red-400 text-red-400 bg-red-50'
                    : 'border-brand-accent/25 text-brand-text-muted hover:border-brand-accent hover:text-brand-accent'
                )}
              >
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-8 py-6 border-y border-brand-accent/12">
              {[
                { icon: Truck,     label: 'Free Shipping', sub: 'Over $150' },
                { icon: RotateCcw, label: 'Free Returns',  sub: '30 Days'  },
                { icon: Shield,    label: 'Secure Pay',    sub: '256-bit SSL' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <Icon size={18} className="text-brand-accent" />
                  <p className="text-[11px] font-medium text-brand-black leading-tight">{label}</p>
                  <p className="text-[10px] text-brand-text-muted">{sub}</p>
                </div>
              ))}
            </div>

            {/* Share */}
            <button className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-brand-text-muted hover:text-brand-accent transition-colors mb-8">
              <Share2 size={13} /> Share this product
            </button>

            {/* Product details accordions */}
            <div>
              <Accordion title="Product Details">
                <ul className="space-y-2">
                  {product.details?.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[13px] text-brand-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0 mt-1.5" />
                      {d}
                    </li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Materials & Composition">
                <p className="text-[13px] text-brand-text-secondary leading-relaxed">{product.materials}</p>
              </Accordion>
              <Accordion title="Care Instructions">
                <ul className="space-y-2">
                  {product.care?.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-[13px] text-brand-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/50 flex-shrink-0 mt-1.5" />
                      {c}
                    </li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <div className="text-[13px] text-brand-text-secondary leading-relaxed space-y-2">
                  <p>Standard shipping (5–7 business days): Free over $150, $9.99 otherwise.</p>
                  <p>Express shipping (2–3 business days): $14.99.</p>
                  <p>Free returns within 30 days. Items must be unworn with tags attached.</p>
                  <Link href="/returns" className="text-brand-accent hover:underline">Full returns policy →</Link>
                </div>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection product={product} />

      {/* Related Products */}
      <RelatedProducts current={product} />
    </div>
  )
}
