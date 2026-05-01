'use client'

import { useState, useEffect } from 'react'
import type { PRODUCT } from '@/lib/product-data'

interface Props {
  product: typeof PRODUCT
  onBuy?: () => void
}

export default function StickyBuyBar({ product, onBuy }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = () => {
      // Show after scrolling past 400px
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      {/* Mobile: always visible sticky bottom */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 sticky-bar bg-white/95 border-t border-cream-200 px-4 py-3">
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-ink/50 truncate">{product.name}</p>
            <p className="text-base font-semibold text-ink">
              {product.price.toLocaleString('ru-RU')}{product.currency}
            </p>
          </div>
          <button
            onClick={onBuy}
            className="btn-gold rounded-xl px-6 py-3.5 font-semibold text-sm flex-shrink-0 transition-all active:scale-95"
          >
            Купить
          </button>
        </div>
      </div>

      {/* Desktop: appears on scroll */}
      <div
        className={`hidden md:block fixed top-0 inset-x-0 z-50 sticky-bar bg-white/95 border-b border-cream-200 transition-all duration-400 ${
          visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span
              className="text-xl text-ink"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              PurEra Collagen Jelly
            </span>
            <span className="text-sm text-ink/50">·</span>
            <span className="text-sm text-ink/60">8 760 мг коллагена</span>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-right">
              <span className="text-lg font-semibold text-ink">
                {product.price.toLocaleString('ru-RU')}{product.currency}
              </span>
              <span className="text-xs text-ink/50 ml-1">{product.unit}</span>
            </div>
            <button
              onClick={onBuy}
              className="btn-gold rounded-xl px-7 py-2.5 font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
            >
              Купить сейчас
            </button>
          </div>
        </div>
      </div>

      {/* Spacer for mobile sticky bar */}
      <div className="md:hidden h-16" />
    </>
  )
}
