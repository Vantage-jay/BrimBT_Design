/* ============================================================
   BrimBT Design — Shared TypeScript Types
   File: src/types/index.ts
   ============================================================ */

// ── Product ────────────────────────────────────────────────

export interface ProductVariant {
  size:  string
  stock: number
  sku?:  string
}

export interface ProductImage {
  url: string
  alt: string
}

export type ProductCategory =
  | 'clothing'
  | 'footwear'
  | 'bags'
  | 'accessories'
  | 'essentials'

export type ProductBadge = 'new' | 'sale' | 'hot' | 'limited' | null

export interface Product {
  id:            string
  name:          string
  brand:         string
  slug:          string
  category:      ProductCategory
  description:   string
  price:         number
  originalPrice?: number
  badge:         ProductBadge
  images:        ProductImage[]
  variants:      ProductVariant[]
  rating:        number
  reviewCount:   number
  isFeatured:    boolean
  isNew:         boolean
  createdAt:     string
  details?:      string[]
  materials?:    string
  care?:         string[]
}

// ── Cart ───────────────────────────────────────────────────

export interface CartItem {
  product:      Product
  selectedSize: string
  quantity:     number
}

// ── Address ────────────────────────────────────────────────

export interface Address {
  fullName:   string
  phone:      string
  line1:      string
  line2?:     string
  city:       string
  state:      string
  postalCode: string
  country:    string
}

// ── Navigation ─────────────────────────────────────────────

export interface NavLink {
  label:     string
  href:      string
  children?: NavLink[]
}

// ── Filters ────────────────────────────────────────────────

export type SortOption =
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'best-selling'

export interface ProductFilters {
  category:   ProductCategory | 'all'
  priceRange: [number, number]
  sizes:      string[]
  sort:       SortOption
  badge?:     string
}

// ── Review ─────────────────────────────────────────────────

export interface Review {
  id:        string
  author:    string
  rating:    number
  date:      string
  body:      string
  verified:  boolean
  size?:     string
  fit?:      'runs_small' | 'true_to_size' | 'runs_large'
}
