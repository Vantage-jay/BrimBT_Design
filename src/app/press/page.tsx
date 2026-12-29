'use client'

/* ============================================================
   BrimBT Design — Press & Media Page
   File: src/app/press/page.tsx
   ============================================================ */

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Download, Mail, ExternalLink } from 'lucide-react'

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

const PUBLICATIONS = [
  { name: 'Vogue',                quote: '"The brand redefining premium bodywear for the modern woman."'    },
  { name: 'Elle',                  quote: '"One of the most exciting new names in contemporary fashion."'    },
  { name: "Harper's Bazaar",       quote: '"Their silk wrap dress is the piece every wardrobe needs."'      },
  { name: 'Business of Fashion',   quote: '"A masterclass in building a luxury brand on a focused edit."'  },
  { name: 'WWD',                   quote: '"BrimBT is the quiet luxury label to watch this season."'        },
  { name: 'Refinery29',            quote: '"Finally, a brand that gets bodywear right — fit, fabric, finish."' },
  { name: 'Who What Wear',         quote: '"We wore it one day and bought two more by week\'s end."'        },
  { name: 'Grazia',                quote: '"From the shoe to the necklace, BrimBT has our full wardrobe."' },
]

const PRESS_RELEASES = [
  { date: 'May 2026',  title: 'BrimBT Design Launches SS 2026 "The Gold Hour" Collection' },
  { date: 'March 2026',title: 'BrimBT Opens Fourth Global Store in Lagos, Nigeria'        },
  { date: 'Jan 2026',  title: 'BrimBT Design Achieves B Corp Certification'               },
  { date: 'Nov 2025',  title: 'BrimBT FW2025 "Cold Light" Collection Debut'               },
]

export default function PressPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-brand-accent/12 bg-brand-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-16">
          <motion.p className="eyebrow mb-4" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
            Media
          </motion.p>
          <motion.h1
            className="font-display text-[clamp(40px,6vw,80px)] font-light text-brand-black leading-[1.05]"
            initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4,duration:0.8 }}
          >
            Press <em className="italic text-brand-accent">&amp; Media</em>
          </motion.h1>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-14">

        {/* Contact + Assets grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Reveal>
            <div className="border border-brand-accent/15 p-8 shadow-brand h-full">
              <div className="flex items-center gap-3 mb-5">
                <Mail size={18} className="text-brand-accent" />
                <p className="eyebrow">Press Enquiries</p>
              </div>
              <p className="text-[14px] text-brand-text-secondary leading-[1.9] mb-6">
                For interview requests, product loans, event collaborations, and all media enquiries, please contact our PR team. We aim to respond within one business day.
              </p>
              <div className="space-y-3 mb-6">
                <p className="text-[13px] text-brand-text-secondary">
                  Email: <a href="mailto:press@brimbtdesign.com" className="text-brand-accent hover:underline">press@brimbtdesign.com</a>
                </p>
                <p className="text-[13px] text-brand-text-secondary">Phone: <span className="text-brand-black">+1 (212) 555-0150</span></p>
                <p className="text-[13px] text-brand-text-secondary">Response time: <span className="text-brand-black">1–2 business days</span></p>
              </div>
              <a href="mailto:press@brimbtdesign.com" className="btn-primary inline-flex items-center gap-2">
                <Mail size={14} /> Email PR Team
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-brand-accent/15 p-8 shadow-brand h-full">
              <div className="flex items-center gap-3 mb-5">
                <Download size={18} className="text-brand-accent" />
                <p className="eyebrow">Brand Assets</p>
              </div>
              <p className="text-[14px] text-brand-text-secondary leading-[1.9] mb-6">
                Our press kit includes official brand guidelines, approved logo files (SVG, PNG, EPS), product photography, and founder bios. Available in both light and dark versions.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Official logos (all formats)',
                  'Brand guidelines PDF',
                  'SS 2026 product photography',
                  'Founder biography & headshots',
                  'Brand story one-pager',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[13px] text-brand-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-primary flex items-center gap-2">
                <Download size={14} /> Download Press Kit
              </button>
            </div>
          </Reveal>
        </div>

        {/* Press releases */}
        <Reveal className="mb-16">
          <p className="eyebrow mb-6">Recent Press Releases</p>
          <div className="space-y-3">
            {PRESS_RELEASES.map((pr) => (
              <div key={pr.title} className="flex items-center justify-between border border-brand-accent/12 px-6 py-4 hover:border-brand-accent/35 transition-colors group">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted mb-1">{pr.date}</p>
                  <p className="text-[14px] text-brand-black group-hover:text-brand-accent transition-colors">{pr.title}</p>
                </div>
                <ExternalLink size={14} className="text-brand-text-muted group-hover:text-brand-accent transition-colors flex-shrink-0 ml-4" />
              </div>
            ))}
          </div>
        </Reveal>

        {/* As Seen In */}
        <Reveal>
          <p className="eyebrow mb-8">As Seen In</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PUBLICATIONS.map((pub, i) => {
              const editorialImgs = [
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70',
                'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=70',
                'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=70',
                'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=70',
                'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=400&q=70',
                'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=70',
                'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=70',
                'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=70',
              ]
              return (
                <Reveal key={pub.name} delay={i * 0.06}>
                  <div className="border border-brand-accent/15 overflow-hidden hover:border-brand-accent/35 transition-colors group shadow-brand">
                    <div className="relative h-32 overflow-hidden">
                      <Image
                        src={editorialImgs[i % editorialImgs.length]}
                        alt={pub.name}
                        fill
                        sizes="25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-brand-black/40" />
                      <p className="absolute inset-0 flex items-center justify-center font-display text-[18px] text-white italic">
                        {pub.name}
                      </p>
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] text-brand-text-muted leading-relaxed italic">{pub.quote}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
