'use client'

/* ============================================================
   BrimBT Design — Cart Store (Zustand)
   File: src/store/cartStore.ts
   ============================================================ */

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Product, CartItem } from '@/types'

// ── 1. STATE INTERFACE ─────────────────────────────────────

interface CartState {
  items:      CartItem[]
  isCartOpen: boolean

  // ── Computed ─────────────────────────────────────────────
  totalItems: number
  subtotal:   number

  // ── Mutations ────────────────────────────────────────────
  addItem:        (product: Product, size: string, qty?: number) => void
  removeItem:     (productId: string, size: string) => void
  updateQuantity: (productId: string, size: string, qty: number) => void
  clearCart:      () => void

  // ── UI ───────────────────────────────────────────────────
  openCart:       () => void
  closeCart:      () => void
  toggleCart:     () => void
}

// ── 2. COMPUTED HELPERS ────────────────────────────────────

function computeTotals(items: CartItem[]) {
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal   = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  return { totalItems, subtotal }
}

// ── 3. STORE ───────────────────────────────────────────────

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items:      [],
      isCartOpen: false,
      totalItems: 0,
      subtotal:   0,

      // ── Add Item ─────────────────────────────────────────
      addItem: (product, size, qty = 1) => {
        const { items } = get()
        const existingIndex = items.findIndex(
          (i) => i.product.id === product.id && i.selectedSize === size
        )

        let newItems: CartItem[]

        if (existingIndex >= 0) {
          // Increment existing
          newItems = items.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + qty }
              : item
          )
        } else {
          // Add new entry
          newItems = [...items, { product, selectedSize: size, quantity: qty }]
        }

        set({ items: newItems, isCartOpen: true, ...computeTotals(newItems) })
      },

      // ── Remove Item ──────────────────────────────────────
      removeItem: (productId, size) => {
        const newItems = get().items.filter(
          (i) => !(i.product.id === productId && i.selectedSize === size)
        )
        set({ items: newItems, ...computeTotals(newItems) })
      },

      // ── Update Quantity ──────────────────────────────────
      updateQuantity: (productId, size, qty) => {
        if (qty < 1) {
          // Treat as remove
          get().removeItem(productId, size)
          return
        }
        const newItems = get().items.map((i) =>
          i.product.id === productId && i.selectedSize === size
            ? { ...i, quantity: qty }
            : i
        )
        set({ items: newItems, ...computeTotals(newItems) })
      },

      // ── Clear Cart ───────────────────────────────────────
      clearCart: () => {
        set({ items: [], totalItems: 0, subtotal: 0 })
      },

      // ── UI ───────────────────────────────────────────────
      openCart:   () => set({ isCartOpen: true  }),
      closeCart:  () => set({ isCartOpen: false }),
      toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })),
    }),
    {
      name:    'brimbt-cart',
      storage: createJSONStorage(() => localStorage),
      // Only persist the cart items — not UI state
      partialize: (state) => ({
        items:      state.items,
        totalItems: state.totalItems,
        subtotal:   state.subtotal,
      }),
      // Re-compute derived values on rehydration
      onRehydrateStorage: () => (state) => {
        if (state) {
          const { totalItems, subtotal } = computeTotals(state.items)
          state.totalItems = totalItems
          state.subtotal   = subtotal
        }
      },
    }
  )
)
