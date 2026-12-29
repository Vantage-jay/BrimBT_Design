'use client'

/* ============================================================
   BrimBT Design — Privacy Policy Page
   File: src/app/privacy/page.tsx
   ============================================================ */

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'

const SECTIONS = [
  {
    title: 'Information We Collect',
    body:  'We collect information you provide directly when you create an account, place an order, or contact us — including your name, email address, shipping address, and payment details. We also collect information automatically when you use our website, such as your browsing behaviour, device type, IP address, and cookie data.',
  },
  {
    title: 'How We Use Your Information',
    body:  'We use your information to process and fulfil your orders, send order confirmations and shipping updates, provide customer support, personalise your shopping experience, send marketing emails (only with your consent), and improve our website and services. We will never sell your data.',
  },
  {
    title: 'Sharing Your Information',
    body:  'We share your information only with trusted third-party service providers who help us operate our business — including payment processors (Stripe), shipping carriers (UPS, FedEx), and email platforms. These providers are contractually required to keep your data secure and may only use it for the specific purpose we have engaged them for.',
  },
  {
    title: 'Cookies & Tracking',
    body:  'We use cookies to keep you logged in, remember your cart, analyse traffic, and personalise your experience. You can control cookie settings through your browser. Some features, such as your shopping cart, may not work properly if certain cookies are disabled. See our Cookie Policy for full details.',
  },
  {
    title: 'Your Rights',
    body:  'You have the right to access, correct, or request deletion of your personal data at any time. You may also withdraw consent for marketing emails via the unsubscribe link in any email. To exercise these rights or request a copy of your data, contact us at privacy@brimbtdesign.com. We respond to all requests within 30 days.',
  },
  {
    title: 'Data Security',
    body:  'We implement industry-standard security measures including SSL/TLS encryption for all data in transit, encrypted storage for sensitive data, and regular security audits. Payment card data is processed by Stripe, a PCI-DSS Level 1 certified payment processor — we never store full card numbers.',
  },
  {
    title: 'Data Retention',
    body:  'We retain your personal data for as long as your account is active and for a reasonable period afterwards in case you return. Order data is retained for 7 years for accounting and legal compliance. Marketing data is deleted within 30 days of unsubscribing.',
  },
  {
    title: 'International Transfers',
    body:  'If you are based outside the United States, your data may be transferred to and processed in the US. We ensure appropriate safeguards are in place for such transfers in compliance with applicable data protection laws.',
  },
  {
    title: 'Contact Us',
    body:  'If you have questions about this Privacy Policy, your rights, or how we handle your data, please contact our Privacy Team at privacy@brimbtdesign.com or by post at BrimBT Design, 123 Fifth Avenue, New York, NY 10001, United States.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-0 py-12">

      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <Shield size={20} className="text-brand-accent" />
          <p className="eyebrow">Legal</p>
        </div>
        <motion.h1
          className="font-display text-[clamp(32px,4vw,52px)] font-light text-brand-black mb-3"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        >
          Privacy <em className="italic text-brand-accent">Policy</em>
        </motion.h1>
        <p className="text-[12px] text-brand-text-muted">Last updated: January 1, 2026</p>
        <p className="text-[13px] text-brand-text-secondary mt-4 leading-relaxed max-w-lg">
          Your privacy matters to us. This policy explains what data we collect, how we use it, and your rights over it.
        </p>
      </div>

      {/* Quick links */}
      <div className="flex flex-wrap gap-2 mb-10 pb-8 border-b border-brand-accent/12">
        {SECTIONS.map((s) => (
          <a key={s.title} href={`#${s.title.toLowerCase().replace(/[^a-z]+/g, '-')}`}
            className="text-[10px] tracking-[0.12em] uppercase border border-brand-accent/20 text-brand-text-muted px-3 py-1.5 hover:border-brand-accent hover:text-brand-accent transition-colors">
            {s.title}
          </a>
        ))}
      </div>

      {/* Content */}
      <div className="space-y-10">
        {SECTIONS.map(({ title, body }, i) => (
          <section key={title} id={title.toLowerCase().replace(/[^a-z]+/g, '-')}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
            >
              <div className="flex items-start gap-4 mb-3">
                <span className="font-display text-2xl text-brand-accent/25 font-light w-8 flex-shrink-0 text-right">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display text-xl text-brand-black">{title}</h2>
              </div>
              <p className="text-[14px] text-brand-text-secondary leading-[1.9] pl-12">{body}</p>
            </motion.div>
          </section>
        ))}
      </div>

      {/* Footer nav */}
      <div className="mt-14 pt-8 border-t border-brand-accent/12 flex flex-wrap gap-4 text-[12px]">
        <Link href="/terms"   className="text-brand-text-muted hover:text-brand-accent transition-colors">Terms of Service</Link>
        <span className="text-brand-text-muted opacity-30">·</span>
        <Link href="/cookies" className="text-brand-text-muted hover:text-brand-accent transition-colors">Cookie Policy</Link>
        <span className="text-brand-text-muted opacity-30">·</span>
        <Link href="/contact" className="text-brand-text-muted hover:text-brand-accent transition-colors">Contact Us</Link>
      </div>
    </div>
  )
}
