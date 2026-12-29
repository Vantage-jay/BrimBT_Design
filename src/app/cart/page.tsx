'use client'

/* ============================================================
   BrimBT Design — Cart Page
   File: src/app/cart/page.tsx
   ============================================================ */

import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, ArrowLeft, Lock } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { getProductImage } from '@/lib/images'
import type { CartItem } from '@/types'
import clsx from 'clsx'

// ── 1. CONSTANTS ───────────────────────────────────────────

const FREE_SHIPPING = 150
const TAX_RATE      = 0.08

// ── 2. CART ROW ────────────────────────────────────────────

function CartRow({ item, index }: { item: CartItem; index: number }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem     = useCartStore((s) => s.removeItem)
  const { product, selectedSize, quantity } = item

  const lineTotal = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
    .format(product.price * quantity)

  const emoji = product.category === 'footwear' ? '👟'
    : product.category === 'bags' ? '👜'
    : product.category === 'accessories' ? '💍' : '👗'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -32 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="grid grid-cols-[88px_1fr_auto] gap-5 py-7 border-b border-brand-accent/12 last:border-0"
    >
      {/* Image */}
      <Link href={`/products/${product.slug}`}>
        <div className="w-22 h-28 overflow-hidden shadow-brand relative" style={{ width: '88px', height: '112px' }}>
          <Image
            src={getProductImage(product.slug, product.category)}
            alt={product.name}
            fill
            sizes="88px"
            className="object-cover"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col justify-between min-w-0">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted mb-0.5">{product.brand}</p>
          <Link
            href={`/products/${product.slug}`}
            className="font-display text-[17px] text-brand-black hover:text-brand-accent transition-colors leading-snug block mb-1"
          >
            {product.name}
          </Link>
          <p className="text-[12px] text-brand-text-muted">
            Size: <span className="text-brand-black">{selectedSize}</span>
          </p>
          {product.originalPrice && (
            <p className="text-[11px] text-green-600 mt-1">
              You save ${(product.originalPrice - product.price) * quantity}
            </p>
          )}
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center border border-brand-accent/25">
            <button
              onClick={() => updateQuantity(product.id, selectedSize, quantity - 1)}
              className="w-9 h-9 flex items-center justify-center text-brand-text-muted hover:text-brand-black transition-colors"
            >
              <Minus size={12} />
            </button>
            <span className="w-8 text-center text-[13px] text-brand-black">{quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, selectedSize, quantity + 1)}
              className="w-9 h-9 flex items-center justify-center text-brand-text-muted hover:text-brand-black transition-colors"
            >
              <Plus size={12} />
            </button>
          </div>
          <button
            onClick={() => removeItem(product.id, selectedSize)}
            className="flex items-center gap-1.5 text-[11px] text-brand-text-muted hover:text-red-500 transition-colors"
          >
            <Trash2 size={13} /> Remove
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="text-right flex flex-col justify-between">
        <p className="font-display text-xl font-light text-brand-black">{lineTotal}</p>
        {product.originalPrice && (
          <p className="text-[12px] text-brand-text-muted line-through">
            ${(product.originalPrice * quantity).toFixed(2)}
          </p>
        )}
      </div>
    </motion.div>
  )
}

// ── 3. ORDER SUMMARY ───────────────────────────────────────

function OrderSummary() {
  const items    = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.subtotal)

  const shipping = subtotal >= FREE_SHIPPING ? 0 : 9.99
  const tax      = subtotal * TAX_RATE
  const total    = subtotal + shipping + tax
  const remaining = FREE_SHIPPING - subtotal
  const progress  = Math.min((subtotal / FREE_SHIPPING) * 100, 100)
  const fmt = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)

  return (
    <aside className="lg:sticky lg:top-28 bg-brand-surface border border-brand-accent/15 p-6 shadow-brand h-fit">
      <p className="eyebrow mb-6">Order Summary</p>

      {/* Shipping progress */}
      <div className="mb-6 p-4 bg-brand-accent-bg border border-brand-accent/20">
        {remaining > 0 ? (
          <p className="text-[12px] text-brand-text-secondary mb-2">
            Add <span className="text-brand-accent font-medium">{fmt(remaining)}</span> more for free shipping
          </p>
        ) : (
          <p className="text-[12px] text-green-600 mb-2 font-medium">✓ You have free shipping!</p>
        )}
        <div className="h-1 bg-brand-accent/15 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-brand-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Line items */}
      <div className="space-y-3 mb-5">
        {[
          { label: 'Subtotal',      value: fmt(subtotal),              muted: false },
          { label: 'Shipping',      value: shipping === 0 ? 'Free' : fmt(shipping), green: shipping === 0 },
          { label: 'Estimated Tax', value: fmt(tax),                   muted: true  },
        ].map(({ label, value, muted, green }: { label: string; value: string; muted?: boolean; green?: boolean }) => (
          <div key={label} className="flex justify-between text-[13px]">
            <span className="text-brand-text-secondary">{label}</span>
            <span className={green ? 'text-green-600 font-medium' : muted ? 'text-brand-text-muted' : 'text-brand-black'}>
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="border-t border-brand-accent/15 pt-4 flex justify-between items-center mb-1">
        <span className="text-[12px] tracking-[0.15em] uppercase font-medium text-brand-black">Total</span>
        <span className="font-display text-2xl font-light text-brand-black">{fmt(total)}</span>
      </div>
      <p className="text-[10px] text-brand-text-muted mb-6">Tax estimated. Final at checkout.</p>

      {/* Promo code */}
      <div className="flex border border-brand-accent/20 mb-6">
        <input
          type="text"
          placeholder="Promo code"
          className="flex-1 bg-transparent px-4 py-3 text-[13px] text-brand-black placeholder:text-brand-text-muted outline-none"
        />
        <button className="px-4 text-[11px] tracking-[0.15em] uppercase text-brand-accent hover:text-brand-accent-dark transition-colors border-l border-brand-accent/20">
          Apply
        </button>
      </div>

      <Link
        href="/checkout"
        className="btn-primary w-full flex items-center justify-center gap-2 py-4 mb-3"
      >
        Proceed to Checkout <ArrowRight size={15} />
      </Link>

      <div className="flex items-center justify-center gap-2 text-[10px] text-brand-text-muted mt-3">
        <Lock size={11} />
        <span>Secured with 256-bit SSL encryption</span>
      </div>

      {/* Accepted payment icons */}
      <div className="flex items-center justify-center gap-2 mt-5 pt-5 border-t border-brand-accent/12">
        {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay'].map((p) => (
          <span key={p} className="text-[8px] tracking-wide uppercase border border-brand-accent/15 text-brand-text-muted px-2 py-1">
            {p}
          </span>
        ))}
      </div>
    </aside>
  )
}

// ── 4. EMPTY CART ──────────────────────────────────────────

function EmptyCartState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full text-center py-32 border border-brand-accent/15 bg-brand-surface shadow-brand"
    >
      <ShoppingBag size={56} className="text-brand-accent/15 mx-auto mb-6" strokeWidth={1} />
      <p className="font-display text-3xl font-light text-brand-black mb-3">Your cart is empty</p>
      <p className="text-[14px] text-brand-text-secondary mb-10 max-w-xs mx-auto leading-relaxed">
        Discover our collections and add your favourites here.
      </p>
      <Link href="/products" className="btn-primary">Start Shopping</Link>
    </motion.div>
  )
}

// ── 5. PAGE ────────────────────────────────────────────────

export default function CartPage() {
  const items      = useCartStore((s) => s.items)
  const totalItems = useCartStore((s) => s.totalItems)
  const clearCart  = useCartStore((s) => s.clearCart)

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-15 py-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="eyebrow mb-2">Your Selection</p>
          <h1 className="font-display text-[clamp(32px,4vw,52px)] font-light text-brand-black leading-none">
            Shopping <em className="italic text-brand-accent">Cart</em>
            {totalItems > 0 && (
              <span className="ml-4 text-brand-text-muted text-2xl">({totalItems})</span>
            )}
          </h1>
        </div>
        <Link href="/products" className="hidden sm:flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-brand-text-muted hover:text-brand-accent transition-colors">
          <ArrowLeft size={13} /> Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <EmptyCartState />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">

          {/* Items */}
          <div>
            <div className="hidden sm:grid grid-cols-[88px_1fr_auto] gap-5 pb-3 mb-2 border-b-2 border-brand-accent/15">
              {['Product', '', 'Price'].map((h) => (
                <p key={h} className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted last:text-right">
                  {h}
                </p>
              ))}
            </div>

            <AnimatePresence initial={false}>
              {items.map((item, i) => (
                <CartRow
                  key={`${item.product.id}-${item.selectedSize}`}
                  item={item}
                  index={i}
                />
              ))}
            </AnimatePresence>

            <div className="flex items-center justify-between pt-6">
              <Link href="/products" className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-brand-text-muted hover:text-brand-accent transition-colors sm:hidden">
                <ArrowLeft size={13} /> Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className={clsx(
                  'flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase',
                  'text-brand-text-muted hover:text-red-500 transition-colors'
                )}
              >
                <Trash2 size={13} /> Clear Cart
              </button>
            </div>
          </div>

          {/* Summary */}
          <OrderSummary />
        </div>
      )}

      {/* Recently viewed / suggested section */}
      {items.length > 0 && (
        <div className="mt-20 pt-14 border-t border-brand-accent/12">
          <p className="eyebrow mb-3">Complete Your Look</p>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-light text-brand-black">
              You Might Also <em className="italic text-brand-accent">Love</em>
            </h2>
            <Link href="/products" className="text-[11px] tracking-[0.15em] uppercase text-brand-text-muted hover:text-brand-accent transition-colors border-b border-current pb-0.5">
              Browse All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Gold Chain Necklace', brand: 'BrimBT Studio',   price: 79,  slug: 'gold-chain-necklace', category: 'accessories' },
              { name: 'Woven Tote Bag',       brand: 'BrimBT Studio',   price: 134, slug: 'woven-tote-bag',       category: 'bags'        },
              { name: 'Ribbed Bodysuit',       brand: 'BrimBT Studio',   price: 89,  slug: 'ribbed-bodysuit',      category: 'clothing'    },
              { name: 'Strappy Sandal',        brand: 'BrimBT Footwear', price: 118, slug: 'strappy-sandal',       category: 'footwear'    },
            ].map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group">
                <div className="aspect-[3/4] overflow-hidden mb-3 relative">
                  <Image
                    src={getProductImage(p.slug, p.category)}
                    alt={p.name}
                    fill
                    sizes="25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-brand-text-muted mb-1">{p.brand}</p>
                <p className="font-display text-[15px] text-brand-black group-hover:text-brand-accent transition-colors mb-1">{p.name}</p>
                <p className="text-[13px] text-brand-black">${p.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
