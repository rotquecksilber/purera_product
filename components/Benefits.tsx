'use client'

import { useInView } from '@/hooks/useInView'
import type { PRODUCT } from '@/lib/product-data'

interface Props {
  benefits: typeof PRODUCT.benefits
}

export default function Benefits({ benefits }: Props) {
  const { ref, inView } = useInView(0.1)

  return (
    <section className="py-10 md:py-14">
      {/* Section header */}
      <div className="text-center mb-14">
        <p className="text-xs font-medium tracking-widest text-gold-500 uppercase mb-3">
          Формула
        </p>
        <h2
          className="text-4xl md:text-5xl text-ink"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
        >
          Шесть причин выбрать<br />
          <span style={{ fontStyle: 'italic' }}>PurEra Collagen Jelly</span>
        </h2>
      </div>

      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children"
      >
        {benefits.map((b, i) => (
          <div
            key={b.title}
            className={`anim-hidden ${inView ? 'anim-visible' : ''} group relative p-7 rounded-2xl bg-white border border-cream-200 hover-lift cursor-default`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            {/* Icon */}
            <div
              className="text-2xl text-gold-500 mb-5 group-hover:scale-110 transition-transform duration-300 inline-block"
              style={{ fontFamily: 'monospace' }}
            >
              {b.icon}
            </div>

            <h3 className="text-base font-semibold text-ink mb-2">{b.title}</h3>
            <p className="text-sm text-ink/60 leading-relaxed">{b.desc}</p>

            {/* Hover accent line */}
            <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        ))}
      </div>
    </section>
  )
}
