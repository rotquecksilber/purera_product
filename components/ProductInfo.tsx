'use client'

import { useState } from 'react'
import type { PRODUCT } from '@/lib/product-data'

interface Props {
  product: typeof PRODUCT
  onAddToCart?: (qty: number, flavor: string) => void
}

function savePct(price: number, priceOld: number) {
  return Math.round(((priceOld - price) / priceOld) * 100)
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`Рейтинг ${rating} из 5`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M7 1L8.545 4.91L12.657 5.368L9.725 8.093L10.635 12.132L7 10.057L3.365 12.132L4.275 8.093L1.343 5.368L5.455 4.91L7 1Z"
            fill={s <= Math.round(rating) ? '#C9A96E' : '#E5E0D8'}
          />
        </svg>
      ))}
    </span>
  )
}

export default function ProductInfo({ product, onAddToCart }: Props) {
  const [flavor, setFlavor] = useState(product.flavors[0].id)
  const [packId, setPackId] = useState(product.packs[1].id) // default: 2 тубуса
  const [added, setAdded] = useState(false)

  const selectedPack = product.packs.find(p => p.id === packId) ?? product.packs[0]

  const handleAdd = () => {
    onAddToCart?.(selectedPack.qty, flavor)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Brand + name */}
      <div>
        <p className="text-xs font-medium tracking-widest text-gold-500 uppercase mb-2">
          {product.brand}
        </p>
        <h1
          className="text-4xl md:text-5xl leading-none"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
        >
          {product.name}
        </h1>
        <p className="mt-3 text-lg text-forest-800/80 leading-snug" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
          {product.tagline}
        </p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-3">
        <Stars rating={product.rating} />
        <span className="text-sm font-medium text-ink">{product.rating}</span>
        <span className="text-sm text-ink/50">
          {product.reviewCount.toLocaleString('ru-RU')} отзывов
        </span>
        <span className="text-sm text-gold-600 font-medium ml-auto hidden sm:block">
          ↓ Читать отзывы
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-cream-200" />

      {/* Pack selector */}
      <div>
        <p className="text-xs font-medium tracking-widest text-ink/50 uppercase mb-3">Выберите объём</p>
        <div className="flex flex-col gap-4">
          {product.packs.map((pack) => {
            const pct = savePct(pack.price, pack.priceOld)
            const isActive = pack.id === packId
            return (
              <button
                key={pack.id}
                onClick={() => setPackId(pack.id)}
                className={`relative flex items-center justify-between gap-3 rounded-xl px-4 py-4 border-2 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-forest-800 bg-forest-800/5'
                    : 'border-cream-300 bg-white hover:border-forest-800/40'
                }`}
              >
                {/* Tag */}
                {pack.tag && (
                  <span className="absolute -top-2.5 left-4 text-[10px] font-semibold uppercase tracking-wider bg-gold-400 text-forest-900 px-2 py-0.5 rounded-full leading-none">
                    {pack.tag}
                  </span>
                )}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* Radio dot */}
                  <span className={`w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all ${
                    isActive ? 'border-forest-800 bg-forest-800' : 'border-cream-400'
                  }`} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{pack.label}</p>
                    <p className="text-xs text-ink/50">{pack.sublabel}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-base font-semibold text-ink">
                    {pack.price.toLocaleString('ru-RU')} {product.currency}
                  </p>
                  <p className="text-xs text-ink/40 line-through">
                    {pack.priceOld.toLocaleString('ru-RU')} {product.currency}
                  </p>
                </div>
                {pct > 0 && (
                  <span className="badge-pill bg-gold-300 text-forest-800 flex-shrink-0 text-[10px]">
                    −{pct}%
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Delivery urgency */}
      <div className="flex items-center gap-2 px-4 py-3 bg-forest-800/5 rounded-xl">
        <span className="text-sm">⚡</span>
        <span className="text-sm font-medium text-forest-800">{product.deliveryNote}</span>
        <span className="ml-auto text-xs text-forest-800/60">Бесплатная доставка от 5 000 ₽</span>
      </div>

      {/* Flavor selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-ink/70">Вкус</span>
          <span className="text-sm font-semibold text-ink">
            {product.flavors.find(f => f.id === flavor)?.emoji}{' '}
            {product.flavors.find(f => f.id === flavor)?.label}
          </span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {product.flavors.map((f) => (
            <button
              key={f.id}
              onClick={() => setFlavor(f.id)}
              className={`flavor-chip ${flavor === f.id ? 'active' : ''}`}
            >
              {f.emoji} {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-col gap-2">
        <button
          onClick={handleAdd}
          className={`w-full btn-gold rounded-xl py-4 font-semibold text-base transition-all duration-300 hover-lift ${
            added ? 'bg-forest-700' : ''
          }`}
        >
          {added
            ? '✓ Добавлено в корзину'
            : `Купить — ${selectedPack.price.toLocaleString('ru-RU')} ₽`}
        </button>
        <a
          href="https://t.me/pureraru"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 rounded-xl py-3.5 border-2 border-forest-800 text-forest-800 font-semibold text-sm hover:bg-forest-800 hover:text-cream-100 transition-all duration-200"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/>
          </svg>
          Написать в Telegram
        </a>
      </div>

      {/* Trust micro-signals */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { icon: '↩', text: 'Возврат в течение 14 дней' },
          { icon: '🔒', text: 'Безопасная оплата' },
          { icon: '✓', text: 'HALAL сертификат' },
          { icon: '⭐', text: '1 247 довольных клиентов' },
        ].map((t) => (
          <div key={t.text} className="flex items-center gap-2 text-xs text-ink/60">
            <span className="text-base leading-none">{t.icon}</span>
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 pt-1">
        {product.badges.map((b) => (
          <span
            key={b.text}
            className="badge-pill border border-cream-300 bg-white text-ink/70"
          >
            <span className="text-gold-500">{b.icon}</span>
            {b.text}
          </span>
        ))}
      </div>
    </div>
  )
}
