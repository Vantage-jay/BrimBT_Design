'use client'

/* ============================================================
   BrimBT Design — Terms of Service Page
   File: src/app/terms/page.tsx
   ============================================================ */

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'

const SECTIONS = [
  {
    title: 'Acceptance of Terms',
    body:  'By accessing or using the BrimBT Design website, mobile application, or making a purchase, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use our services. We reserve the right to update these terms at any time — continued use of our services after changes constitutes acceptance.',
  },
  {
    title: 'Products and Pricing',
    body:  'All prices are displayed in USD and are subject to change without notice. We reserve the right to modify or discontinue any product at any time. We are not liable for typographical errors in pricing and reserve the right to cancel orders placed at incorrect prices. Product images are for illustrative purposes; actual products may vary slightly.',
  },
  {
    title: 'Orders and Payment',
    body:  'By placing an order you represent that you are authorised to use the payment method provided. We reserve the right to refuse or cancel orders at our discretion for reasons including product unavailability, pricing errors, or suspected fraud. Payment is processed at time of order. We do not store full payment card details — all payments are handled by Stripe.',
  },
  {
    title: 'Shipping and Delivery',
    body:  'Shipping times are estimates and are not guaranteed. We are not liable for delays caused by carriers, customs, or circumstances outside our control. Risk of loss and title pass to you upon delivery to the carrier. For more detail see our Shipping Policy.',
  },
  {
    title: 'Returns and Refunds',
    body:  'Returns are accepted within 30 days of delivery for eligible items. Refunds are processed to the original payment method within 5–7 business days of receiving your return. Final sale items are not eligible for return or exchange. For full details see our Returns Policy.',
  },
  {
    title: 'Intellectual Property',
    body:  'All content on this website including text, images, logos, product designs, and design is the proprietary property of BrimBT Design and is protected by applicable intellectual property laws. You may not reproduce, copy, resell, or redistribute any content without written permission from BrimBT Design.',
  },
  {
    title: 'User Accounts',
    body:  'You are responsible for maintaining the security of your account and password. You agree to notify us immediately of any unauthorised use of your account. BrimBT Design cannot and will not be liable for any loss or damage from your failure to maintain account security.',
  },
  {
    title: 'Limitation of Liability',
    body:  'BrimBT Design shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or products, even if advised of the possibility of such damages. Our total liability for any claim shall not exceed the amount paid by you for the product or service giving rise to the claim.',
  },
  {
    title: 'Governing Law',
    body:  'These Terms of Service are governed by and construed in accordance with the laws of the State of New York, United States, without regard to conflict of law provisions. Any disputes shall be resolved exclusively in the state or federal courts located in New York County, New York.',
  },
]

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-0 py-12">

      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <FileText size={20} className="text-brand-accent" />
          <p className="eyebrow">Legal</p>
        </div>
        <motion.h1
          className="font-display text-[clamp(32px,4vw,52px)] font-light text-brand-black mb-3"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        >
          Terms of <em className="italic text-brand-accent">Service</em>
        </motion.h1>
        <p className="text-[12px] text-brand-text-muted">Last updated: January 1, 2026</p>
        <p className="text-[13px] text-brand-text-secondary mt-4 leading-relaxed max-w-lg">
          These terms govern your use of BrimBT Design and its services. Please read them carefully before making a purchase.
        </p>
      </div>

      {/* Content */}
      <div className="space-y-10">
        {SECTIONS.map(({ title, body }, i) => (
          <section key={title}>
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
        <Link href="/privacy" className="text-brand-text-muted hover:text-brand-accent transition-colors">Privacy Policy</Link>
        <span className="text-brand-text-muted opacity-30">·</span>
        <Link href="/cookies" className="text-brand-text-muted hover:text-brand-accent transition-colors">Cookie Policy</Link>
        <span className="text-brand-text-muted opacity-30">·</span>
        <Link href="/contact" className="text-brand-text-muted hover:text-brand-accent transition-colors">Contact Us</Link>
      </div>
    </div>
  )
}
