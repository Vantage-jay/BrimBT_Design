/* ============================================================
   BrimBT Design — Tailwind Configuration
   File: tailwind.config.ts
   ============================================================ */

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── Fonts ──────────────────────────────────────────
      fontFamily: {
        display: ['var(--font-display)', 'Cormorant Garamond', 'serif'],
        body:     ['var(--font-body)',    'DM Sans',            'sans-serif'],
      },

      // ── Colors ─────────────────────────────────────────
      colors: {
        'brand-black':          '#1a1208',
        'brand-white':          '#faf7f2',
        'brand-cream':          '#f2ece2',
        'brand-surface':        '#f7f3ec',
        'brand-surface-2':      '#ede7da',
        'brand-accent':         '#b8860b',
        'brand-accent-light':   '#d4a017',
        'brand-accent-dark':    '#8b6508',
        'brand-accent-bg':      '#f5edd6',
        'brand-text-primary':   '#1a1208',
        'brand-text-secondary': '#5a4e3c',
        'brand-text-muted':     '#9c8e7a',
        'brand-text-light':     '#c4b9a8',
        // Aliases used in dark contexts across pages
        'brand-text':           '#1a1208',
        'brand-gray':           '#9c8e7a',
      },

      // ── Spacing ────────────────────────────────────────
      spacing: {
        '15': '3.75rem',   // 60px  — custom section padding
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },

      // ── Shadows ────────────────────────────────────────
      boxShadow: {
        'brand':    '0 2px 16px rgba(184,134,11,0.08), 0 1px 4px rgba(26,18,8,0.06)',
        'brand-lg': '0 8px 40px rgba(184,134,11,0.12), 0 2px 12px rgba(26,18,8,0.10)',
        'brand-xl': '0 16px 60px rgba(184,134,11,0.16), 0 4px 24px rgba(26,18,8,0.14)',
      },

      // ── Typography ─────────────────────────────────────
      fontSize: {
        'xxs': ['0.625rem', { lineHeight: '1rem' }],  // 10px
      },

      // ── Letter Spacing ─────────────────────────────────
      letterSpacing: {
        'brand':    '0.25em',
        'brand-sm': '0.15em',
        'brand-xs': '0.10em',
      },

      // ── Transitions ────────────────────────────────────
      transitionDuration: {
        '400': '400ms',
      },

      // ── Grid ───────────────────────────────────────────
      gridTemplateColumns: {
        'auto-fill-240': 'repeat(auto-fill, minmax(240px, 1fr))',
        'auto-fill-300': 'repeat(auto-fill, minmax(300px, 1fr))',
      },

      // ── Background ─────────────────────────────────────
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },

      // ── Max Width ──────────────────────────────────────
      maxWidth: {
        'site': '1440px',
      },

      // ── Keyframes ──────────────────────────────────────
      keyframes: {
        ticker: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0'  },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)'    },
        },
      },

      // ── Animations ─────────────────────────────────────
      animation: {
        ticker:  'ticker 22s linear infinite',
        shimmer: 'shimmer 2s infinite',
        fadeIn:  'fadeIn 0.6s ease forwards',
      },
    },
  },
  plugins: [],
}

export default config
