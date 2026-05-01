'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import type { PRODUCT } from '@/lib/product-data'

interface Props {
  reviews: typeof PRODUCT.reviews
  rating: number
  reviewCount: number
}

function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width={size} height={size} viewBox="0 0 14 14" fill="none">
          <path
            d="M7 1L8.545 4.91L12.657 5.368L9.725 8.093L10.635 12.132L7 10.057L3.365 12.132L4.275 8.093L1.343 5.368L5.455 4.91L7 1Z"
            fill={s <= rating ? '#C9A96E' : '#E5E0D8'}
          />
        </svg>
      ))}
    </span>
  )
}

function ReviewCard({ review, delay }: { review: typeof PRODUCT.reviews[0]; delay: number }) {
  const { ref, inView } = useInView(0.1)

  return (
    <div
      ref={ref}
      className={`anim-hidden ${inView ? 'anim-visible' : ''} p-6 rounded-2xl bg-white border border-cream-200 hover-lift break-inside-avoid mb-4`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-forest-800 text-cream-100 flex items-center justify-center text-sm font-semibold flex-shrink-0">
            {review.avatar}
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">{review.name}</p>
            <p className="text-xs text-ink/50">{review.date}</p>
          </div>
        </div>
        {review.verified && (
          <span className="text-xs text-green-600 font-medium flex items-center gap-1">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5L4.5 7.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Верифицировано
          </span>
        )}
      </div>

      <Stars rating={review.rating} size={13} />

      <p className="mt-3 text-sm text-ink/75 leading-relaxed">{review.text}</p>
    </div>
  )
}

export default function Reviews({ reviews, rating, reviewCount }: Props) {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? reviews : reviews.slice(0, 3)

  const bars = [
    { stars: 5, pct: 91 },
    { stars: 4, pct: 6 },
    { stars: 3, pct: 2 },
    { stars: 2, pct: 0 },
    { stars: 1, pct: 1 },
  ]

  return (
    <section id="reviews" className="py-10 md:py-14 scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-xs font-medium tracking-widest text-gold-500 uppercase mb-3">
          Отзывы
        </p>
        <h2
          className="text-4xl md:text-5xl text-ink"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
        >
          {reviewCount.toLocaleString('ru-RU')}+ клиентов<br />
          <span style={{ fontStyle: 'italic' }}>уже заметили разницу</span>
        </h2>
      </div>

      {/* Rating summary */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 mb-12 p-8 bg-white rounded-2xl border border-cream-200">
        {/* Big rating */}
        <div className="text-center flex-shrink-0">
          <div
            className="text-7xl font-light text-ink"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {rating}
          </div>
          <Stars rating={rating} size={16} />
          <p className="text-sm text-ink/50 mt-2">{reviewCount.toLocaleString('ru-RU')} отзывов</p>
        </div>

        {/* Bars */}
        <div className="flex-1 w-full max-w-sm">
          {bars.map((b) => (
            <div key={b.stars} className="flex items-center gap-3 mb-2">
              <span className="text-xs text-ink/60 w-4 text-right">{b.stars}</span>
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
                <path d="M7 1L8.545 4.91L12.657 5.368L9.725 8.093L10.635 12.132L7 10.057L3.365 12.132L4.275 8.093L1.343 5.368L5.455 4.91L7 1Z" fill="#C9A96E"/>
              </svg>
              <div className="flex-1 h-1.5 bg-cream-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-500 rounded-full transition-all duration-700"
                  style={{ width: `${b.pct}%` }}
                />
              </div>
              <span className="text-xs text-ink/50 w-6">{b.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review cards — masonry-style on desktop */}
      <div className="md:columns-2 lg:columns-3 md:gap-4">
        {visible.map((r, i) => (
          <ReviewCard key={r.name + i} review={r} delay={i * 60} />
        ))}
      </div>

      {/* Show more */}
      {!showAll && reviews.length > 3 && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(true)}
            className="px-8 py-3 rounded-xl border border-forest-800 text-forest-800 font-medium text-sm hover:bg-forest-800 hover:text-cream-100 transition-all duration-300"
          >
            Показать все отзывы ({reviews.length})
          </button>
        </div>
      )}
    </section>
  )
}
