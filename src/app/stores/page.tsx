'use client'

/* ============================================================
   BrimBT Design — Store Locator Page
   File: src/app/stores/page.tsx
   ============================================================ */

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'
import { STORE_IMAGES } from '@/lib/images'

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

const STORES = [
  {
    city:     'New York',
    country:  'United States',
    address:  '123 Fifth Avenue, New York, NY 10001',
    hours: [
      { days: 'Monday – Saturday', time: '10:00am – 8:00pm' },
      { days: 'Sunday',             time: '11:00am – 6:00pm' },
    ],
    phone:    '+1 (212) 555-0100',
    email:    'nyc@brimbtdesign.com',
    flagship: true,
    desc:     'Our original flagship and design studio. Four floors of the full BrimBT collection, plus an in-store alteration service and styling appointments.',
  },
  {
    city:     'Los Angeles',
    country:  'United States',
    address:  '456 Rodeo Drive, Beverly Hills, CA 90210',
    hours: [
      { days: 'Monday – Saturday', time: '10:00am – 7:00pm' },
      { days: 'Sunday',             time: '11:00am – 6:00pm' },
    ],
    phone:    '+1 (310) 555-0200',
    email:    'la@brimbtdesign.com',
    flagship: false,
    desc:     'BrimBT Los Angeles brings the full collection to Rodeo Drive, with a dedicated footwear lounge and complimentary personal shopping service.',
  },
  {
    city:     'London',
    country:  'United Kingdom',
    address:  '78 New Bond Street, Mayfair, London W1S 1RZ',
    hours: [
      { days: 'Monday – Saturday', time: '10:00am – 7:00pm' },
      { days: 'Sunday',             time: '12:00pm – 5:00pm' },
    ],
    phone:    '+44 20 7946 0300',
    email:    'london@brimbtdesign.com',
    flagship: false,
    desc:     'Located in the heart of Mayfair, our London boutique carries the full SS 2026 collection alongside exclusive UK-only colourways.',
  },
  {
    city:     'Lagos',
    country:  'Nigeria',
    address:  '15 Adeola Odeku Street, Victoria Island, Lagos',
    hours: [
      { days: 'Monday – Saturday', time: '10:00am – 7:00pm' },
    ],
    phone:    '+234 1 555 0400',
    email:    'lagos@brimbtdesign.com',
    flagship: false,
    desc:     'Our newest and most exciting opening. BrimBT Lagos celebrates African craftsmanship with a curated selection of pieces and local artisan collaborations.',
  },
]

const COMING_SOON = [
  { city: 'Dubai',  country: 'UAE',    year: '2027' },
  { city: 'Paris',  country: 'France', year: '2027' },
  { city: 'Tokyo',  country: 'Japan',  year: '2027' },
]

export default function StoresPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-brand-accent/12 bg-brand-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
          <motion.p className="eyebrow mb-4" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
            Visit Us
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(40px,6vw,80px)] font-light text-brand-black leading-[1.05]"
            initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4,duration:0.8 }}
          >
            Our <em className="italic text-brand-accent">Stores</em>
          </motion.h1>
          <motion.p
            className="text-[14px] text-brand-text-secondary mt-5 max-w-lg leading-[1.9]"
            initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.6 }}
          >
            Four boutiques across three continents. Each store is a full experience — not just a shop.
          </motion.p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-14">

        {/* Store cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {STORES.map((store, i) => (
            <Reveal key={store.city} delay={i * 0.1}>
              <div className="border border-brand-accent/15 shadow-brand hover:border-brand-accent/35 transition-colors h-full">
                {/* Store image */}
                <div className="h-48 overflow-hidden relative">
                  <Image
                    src={STORE_IMAGES[store.city] ?? STORE_IMAGES['New York']}
                    alt={`BrimBT ${store.city} store`}
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  {store.flagship && (
                    <span className="absolute top-4 left-4 text-[9px] tracking-[0.2em] uppercase bg-brand-accent text-white px-3 py-1.5">
                      Flagship
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-7">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-brand-text-muted mb-1">{store.country}</p>
                  <h2 className="font-display text-2xl text-brand-black mb-3">{store.city}</h2>
                  <p className="text-[13px] text-brand-text-secondary leading-relaxed mb-5">{store.desc}</p>

                  <div className="space-y-3 pb-5 border-b border-brand-accent/12 mb-5">
                    <div className="flex items-start gap-3">
                      <MapPin size={14} className="text-brand-accent mt-0.5 flex-shrink-0" />
                      <p className="text-[13px] text-brand-text-secondary">{store.address}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock size={14} className="text-brand-accent mt-0.5 flex-shrink-0" />
                      <div className="space-y-0.5">
                        {store.hours.map((h) => (
                          <p key={h.days} className="text-[13px] text-brand-text-secondary">
                            {h.days}: <span className="text-brand-black">{h.time}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={14} className="text-brand-accent flex-shrink-0" />
                      <a href={`tel:${store.phone.replace(/[^+\d]/g, '')}`} className="text-[13px] text-brand-text-secondary hover:text-brand-accent transition-colors">
                        {store.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-brand-accent border border-brand-accent/30 px-4 py-2.5 hover:bg-brand-accent/10 transition-colors">
                      <ExternalLink size={12} /> Get Directions
                    </button>
                    <a href={`mailto:${store.email}`} className="text-[11px] tracking-[0.15em] uppercase text-brand-text-muted border border-brand-accent/15 px-4 py-2.5 hover:border-brand-accent hover:text-brand-accent transition-colors">
                      Contact Store
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Book styling appointment */}
        <Reveal className="mb-16">
          <div className="bg-brand-accent-bg border border-brand-accent/25 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="eyebrow mb-2">Personal Shopping</p>
              <h3 className="font-display text-2xl font-light text-brand-black mb-2">
                Book a Styling Appointment
              </h3>
              <p className="text-[13px] text-brand-text-secondary max-w-sm leading-relaxed">
                Our in-store stylists are available for one-on-one appointments at any BrimBT boutique. Complimentary, 45 minutes, fully personalised.
              </p>
            </div>
            <Link href="/contact" className="btn-primary flex-shrink-0">Book Now</Link>
          </div>
        </Reveal>

        {/* Coming soon */}
        <Reveal>
          <p className="eyebrow mb-6">Coming Soon</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMING_SOON.map((s, i) => (
              <Reveal key={s.city} delay={i * 0.08}>
                <div className="border border-dashed border-brand-accent/25 p-6 text-center">
                  <p className="font-display text-2xl text-brand-black/40 mb-1">{s.city}</p>
                  <p className="text-[11px] text-brand-text-muted tracking-wide">{s.country} · {s.year}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
