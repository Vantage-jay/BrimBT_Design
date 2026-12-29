/* ============================================================
   BrimBT Design — Curated Image Registry
   All images from Unsplash (already whitelisted in next.config.ts)
   Each URL uses w= and q= params for optimal sizing.
   ============================================================ */

// ── Product Images ─────────────────────────────────────────
// Each product gets a primary + 2 gallery shots (different angles/styles)

export const PRODUCT_IMAGES: Record<string, string[]> = {
  'silk-body-wrap-dress': [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', // woman in silk dress
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80', // fashion editorial
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80', // elegant dress detail
  ],
  'cloud-runner-sneakers': [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', // white sneakers
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80', // sneakers lifestyle
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80', // running shoes
  ],
  'linen-wide-leg-set': [
    'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=800&q=80', // linen co-ord
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80', // fashion editorial
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', // wide leg trousers
  ],
  'sculptured-heel-mule': [
    'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80', // heels
    'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&q=80', // mule shoes
    'https://images.unsplash.com/photo-1612390268015-b2ef3ec7c7f4?w=800&q=80', // fashion shoes
  ],
  'ribbed-bodysuit': [
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80', // bodysuit
    'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&q=80', // fitted top
    'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=80', // fashion basics
  ],
  'platform-chelsea-boot': [
    'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&q=80', // chelsea boots
    'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800&q=80', // ankle boots
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80', // boots lifestyle
  ],
  'oversized-blazer': [
    'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800&q=80', // blazer
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', // fashion editorial blazer
    'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&q=80', // oversized blazer
  ],
  'woven-tote-bag': [
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80', // tote bag
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80', // bag detail
    'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80', // woven bag
  ],
  'gold-chain-necklace': [
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80', // gold necklace
    'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&q=80', // jewellery close-up
    'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80', // chain necklace
  ],
  'seamless-bike-shorts': [
    'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80', // activewear
    'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80', // workout wear
    'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&q=80', // athleisure
  ],
  'strappy-sandal': [
    'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&q=80', // sandals
    'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80', // flat sandal
    'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&q=80', // strappy shoes
  ],
  'knit-midi-dress': [
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80', // knit dress
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', // midi dress
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80', // fashion dress
  ],
}

// Fallback by category
export const CATEGORY_FALLBACK: Record<string, string> = {
  clothing:    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
  footwear:    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
  bags:        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
  accessories: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
  essentials:  'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80',
}

export function getProductImage(slug: string, category: string, index = 0): string {
  const imgs = PRODUCT_IMAGES[slug]
  if (imgs && imgs[index]) return imgs[index]
  return CATEGORY_FALLBACK[category] ?? CATEGORY_FALLBACK.clothing
}

// ── Hero / Editorial Images ────────────────────────────────

export const HERO_IMAGES = {
  heroMain:     'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1400&q=85',
  heroRight:    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=85',
  heroBanner:   'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=85',
}

// ── Category Images ────────────────────────────────────────

export const CATEGORY_IMAGES: Record<string, string> = {
  clothing:    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
  footwear:    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80',
  bags:        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=80',
  accessories: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80',
  essentials:  'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=900&q=80',
}

// ── Collection / Lookbook Images ──────────────────────────

export const COLLECTION_IMAGES: Record<string, string> = {
  ss2026:      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=85',
  essentials:  'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=1200&q=85',
  footwear:    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=85',
  accessories: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1200&q=85',
}

export const LOOKBOOK_IMAGES: Record<string, string> = {
  morning:     'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=800&q=80',
  city:        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
  evening:     'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80',
}

// ── Team / About Images ───────────────────────────────────

export const TEAM_IMAGES = [
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
]

// ── Press Publication Logos (editorial backgrounds) ───────

export const PRESS_IMAGES = [
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=70',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=70',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=70',
]

// ── Store Images ──────────────────────────────────────────

export const STORE_IMAGES: Record<string, string> = {
  'New York':    'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
  'Los Angeles': 'https://images.unsplash.com/photo-1562504208-03d85cc8c23e?w=800&q=80',
  'London':      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
  'Lagos':       'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
}
