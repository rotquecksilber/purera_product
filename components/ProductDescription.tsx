'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import type { PRODUCT } from '@/lib/product-data'

interface Props {
  description: string
  composition: typeof PRODUCT.composition
}

export default function ProductDescription({ description, composition }: Props) {
  const { ref, inView } = useInView(0.1)
  const [compOpen, setCompOpen] = useState(false)
  const paragraphs = description.split('\n\n')

  return (
    <section className="py-10 md:py-14">
      <div
        ref={ref}
        className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center anim-hidden ${inView ? 'anim-visible' : ''}`}
      >
        {/* Image with decorative elements */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-blush-200">
            <Image
              src="https://purera.ru/wp-content/uploads/2026/01/natural-glow-skin-premium-soft-pink-4k-kopiya-1920x988.webp"
              alt="PurEra — результат применения"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Floating stat card */}
          <div className="absolute -right-4 md:-right-8 bottom-8 bg-white rounded-2xl shadow-xl p-5 max-w-[180px]">
            <div
              className="text-4xl font-light text-gold-500 leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              96%
            </div>
            <p className="text-xs text-ink/60 mt-1.5 leading-snug">клинически доказанная усвояемость коллагена</p>
          </div>
          {/* Decorative line */}
          <div className="absolute -left-4 top-12 w-px h-24 bg-gradient-to-b from-transparent via-gold-400 to-transparent" />
        </div>

        {/* Text content */}
        <div>
          <p className="text-xs font-medium tracking-widest text-gold-500 uppercase mb-5">
            О продукте
          </p>
          <h2
            className="text-3xl md:text-4xl text-ink mb-8 leading-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
          >
            Не просто добавка.<br />
            <span style={{ fontStyle: 'italic' }}>Ежедневный ритуал.</span>
          </h2>

          <div className="space-y-5">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-sm md:text-base text-ink/70 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {/* Composition — expandable */}
          <div className="mt-8">
            <button
              onClick={() => setCompOpen(!compOpen)}
              className="w-full flex items-center justify-between gap-3 px-5 py-4 rounded-xl bg-white border border-cream-200 hover:border-forest-800/40 transition-all text-left"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Полный состав</p>
                <p className="text-xs text-ink/50 mt-0.5">10 компонентов · без сахара · без глютена</p>
              </div>
              <span className={`flex-shrink-0 w-7 h-7 rounded-full border border-cream-300 flex items-center justify-center transition-all duration-300 ${compOpen ? 'bg-forest-800 border-forest-800 rotate-45' : 'bg-white'}`}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 1V9M1 5H9" stroke={compOpen ? '#FAF7F2' : '#1A1A18'} strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </button>

            <div className={`faq-content ${compOpen ? 'open' : ''}`} style={compOpen ? { maxHeight: '600px' } : {}}>
              <div className="mt-2 rounded-xl bg-white border border-cream-200 overflow-hidden">
                {composition.map((item, i) => (
                  <div key={i} className={`flex items-start justify-between gap-4 px-5 py-3.5 text-sm ${i < composition.length - 1 ? 'border-b border-cream-100' : ''}`}>
                    <div className="flex-1 min-w-0">
                      <p className="text-ink font-medium leading-snug">{item.name}</p>
                      {item.note && <p className="text-xs text-ink/45 mt-0.5">{item.note}</p>}
                    </div>
                    {item.amount && (
                      <span className="flex-shrink-0 text-sm font-semibold text-forest-800 bg-forest-800/8 px-2 py-0.5 rounded-lg whitespace-nowrap">
                        {item.amount}
                      </span>
                    )}
                  </div>
                ))}
                <div className="px-5 py-3 bg-cream-50 border-t border-cream-200">
                  <p className="text-xs text-ink/50">* на 1 стик (30 г). Состав указан в расчёте на суточную порцию.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
