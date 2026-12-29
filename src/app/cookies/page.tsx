'use client'

/* ============================================================
   BrimBT Design — Cookie Policy Page
   File: src/app/cookies/page.tsx
   ============================================================ */

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Cookie } from 'lucide-react'

const COOKIE_TYPES = [
  {
    type:    'Essential Cookies',
    required: true,
    desc:    'These cookies are strictly necessary for the website to function and cannot be switched off. They include cookies that keep you logged in, remember your shopping cart, enable secure checkout, and prevent fraud.',
    examples: ['Session authentication', 'Shopping cart persistence', 'CSRF security tokens', 'Cookie consent preferences'],
  },
  {
    type:    'Analytics Cookies',
    required: false,
    desc:    'We use analytics cookies to understand how visitors interact with our website. This data helps us improve page performance, navigation, and content. All analytics data is anonymised and aggregated — it cannot be used to identify you personally.',
    examples: ['Page view tracking', 'User journey analysis', 'Traffic source measurement', 'A/B testing'],
  },
  {
    type:    'Personalisation Cookies',
    required: false,
    desc:    'These cookies remember your preferences and choices to give you a more personalised experience — such as your preferred currency, recently viewed products, and location-based recommendations.',
    examples: ['Recently viewed products', 'Saved size preferences', 'Wishlist persistence', 'Location preferences'],
  },
  {
    type:    'Marketing Cookies',
    required: false,
    desc:    'Marketing cookies track your browsing activity to enable us to show you relevant advertising on other platforms and measure the effectiveness of our campaigns. You can opt out of marketing cookies at any time without affecting core site functionality.',
    examples: ['Retargeting ads', 'Social media pixel tracking', 'Campaign attribution', 'Cross-site advertising'],
  },
]

const SECTIONS_EXTRA = [
  {
    title: 'How Long Do Cookies Last?',
    body:  'Session cookies are deleted when you close your browser. Persistent cookies remain on your device for a set duration — typically between 30 days and 2 years depending on the purpose. You can view and delete specific cookies at any time through your browser settings.',
  },
  {
    title: 'Managing Your Cookie Preferences',
    body:  'You can control and delete cookies through your browser settings. Each browser handles this differently — look for Privacy or Security settings in your browser menu. Note that disabling essential cookies may prevent certain features from working, including your shopping cart and account login.',
  },
  {
    title: 'Third-Party Cookies',
    body:  'Some cookies on our site are set by trusted third-party services including Stripe (payments), Google Analytics (traffic analysis), and Meta/Instagram (advertising). These parties have their own privacy policies and we recommend reviewing them.',
  },
  {
    title: 'Contact',
    body:  'For questions about our use of cookies, please contact our Privacy Team at privacy@brimbtdesign.com or via our Contact page.',
  },
]

export default function CookiesPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-0 py-12">

      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <Cookie size={20} className="text-brand-accent" />
          <p className="eyebrow">Legal</p>
        </div>
        <motion.h1
          className="font-display text-[clamp(32px,4vw,52px)] font-light text-brand-black mb-3"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        >
          Cookie <em className="italic text-brand-accent">Policy</em>
        </motion.h1>
        <p className="text-[12px] text-brand-text-muted">Last updated: January 1, 2026</p>
        <p className="text-[13px] text-brand-text-secondary mt-4 leading-relaxed max-w-lg">
          Cookies are small files placed on your device when you visit our website. This policy explains what cookies we use and why.
        </p>
      </div>

      {/* Cookie type cards */}
      <div className="space-y-5 mb-12">
        {COOKIE_TYPES.map((ct, i) => (
          <motion.div
            key={ct.type}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="border border-brand-accent/15 p-6 shadow-brand"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg text-brand-black">{ct.type}</h2>
              <span className={`text-[9px] tracking-[0.15em] uppercase border px-2.5 py-1 ${ct.required ? 'border-orange-400/30 text-orange-600' : 'border-brand-accent/30 text-brand-accent'}`}>
                {ct.required ? 'Required' : 'Optional'}
              </span>
            </div>
            <p className="text-[13px] text-brand-text-secondary leading-[1.9] mb-4">{ct.desc}</p>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted mb-2">Examples</p>
              <div className="flex flex-wrap gap-2">
                {ct.examples.map((ex) => (
                  <span key={ex} className="text-[10px] text-brand-text-secondary border border-brand-accent/15 px-2.5 py-1">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional sections */}
      <div className="space-y-8">
        {SECTIONS_EXTRA.map(({ title, body }, i) => (
          <motion.section
            key={title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
          >
            <h2 className="font-display text-xl text-brand-black mb-3">{title}</h2>
            <p className="text-[14px] text-brand-text-secondary leading-[1.9]">{body}</p>
          </motion.section>
        ))}
      </div>

      {/* Footer nav */}
      <div className="mt-14 pt-8 border-t border-brand-accent/12 flex flex-wrap gap-4 text-[12px]">
        <Link href="/privacy" className="text-brand-text-muted hover:text-brand-accent transition-colors">Privacy Policy</Link>
        <span className="text-brand-text-muted opacity-30">·</span>
        <Link href="/terms"   className="text-brand-text-muted hover:text-brand-accent transition-colors">Terms of Service</Link>
        <span className="text-brand-text-muted opacity-30">·</span>
        <Link href="/contact" className="text-brand-text-muted hover:text-brand-accent transition-colors">Contact Us</Link>
      </div>
    </div>
  )
}
