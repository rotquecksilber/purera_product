'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import type { PRODUCT } from '@/lib/product-data'

interface Props {
  faq: typeof PRODUCT.faq
}

function FAQItem({ item, index }: { item: typeof PRODUCT.faq[0]; index: number }) {
  const [open, setOpen] = useState(false)
  const { ref, inView } = useInView(0.1)

  return (
    <div
      ref={ref}
      className={`anim-hidden ${inView ? 'anim-visible' : ''} border-b border-cream-200 last:border-0`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={open}
      >
        <span className="text-sm md:text-base font-medium text-ink group-hover:text-forest-700 transition-colors">
          {item.q}
        </span>
        <span
          className={`flex-shrink-0 w-7 h-7 rounded-full border border-cream-300 flex items-center justify-center transition-all duration-300 ${
            open ? 'bg-forest-800 border-forest-800 rotate-45' : 'bg-white'
          }`}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="M5 1V9M1 5H9"
              stroke={open ? '#FAF7F2' : '#1A1A18'}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>

      <div className={`faq-content ${open ? 'open' : ''}`}>
        <p className="pb-5 text-sm md:text-base text-ink/65 leading-relaxed max-w-2xl">
          {item.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ({ faq }: Props) {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-medium tracking-widest text-gold-500 uppercase mb-3">
            Вопросы
          </p>
          <h2
            className="text-4xl md:text-5xl text-ink"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
          >
            Всё, что важно знать<br />
            <span style={{ fontStyle: 'italic' }}>перед покупкой</span>
          </h2>
        </div>

        {/* Items */}
        <div className="bg-white rounded-2xl border border-cream-200 px-6 md:px-8">
          {faq.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>

        {/* CTA below FAQ */}
        <div className="mt-8 text-center">
          <p className="text-sm text-ink/50 mb-3">Остались вопросы?</p>
          <a
            href="https://t.me/pureraru"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest-800 text-cream-100 text-sm font-medium hover:bg-forest-700 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/>
            </svg>
            Написать в Telegram
          </a>
        </div>
      </div>
    </section>
  )
}
