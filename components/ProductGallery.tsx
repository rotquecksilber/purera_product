'use client'

import Image from 'next/image'
import { useState, useRef, useCallback } from 'react'
import type { PRODUCT } from '@/lib/product-data'

interface Props {
  images: typeof PRODUCT.images
  name: string
}

export default function ProductGallery({ images, name }: Props) {
  const [active, setActive] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const prev = useCallback(() => {
    setActive((a) => (a - 1 + images.length) % images.length)
  }, [images.length])

  const next = useCallback(() => {
    setActive((a) => (a + 1) % images.length)
  }, [images.length])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX
    const delta = touchStartX.current - touchEndX.current
    if (Math.abs(delta) > 50) {
      delta > 0 ? next() : prev()
    }
  }

  return (
    <div className="relative w-full">
      {/* Main image */}
      <div
        className="relative overflow-hidden rounded-2xl bg-blush-100 aspect-square md:aspect-[4/5] cursor-zoom-in"
        onClick={() => setIsZoomed(!isZoomed)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          src={images[active].src}
          alt={images[active].alt}
          fill
          priority
          className="gallery-img object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Subtle gradient overlay at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />

        {/* Image counter — mobile only */}
        <div className="absolute bottom-4 right-4 md:hidden">
          <span className="text-xs font-medium text-white/90 bg-black/25 backdrop-blur-sm px-2.5 py-1 rounded-full">
            {active + 1} / {images.length}
          </span>
        </div>

        {/* Nav arrows — desktop */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-all hover:shadow-md"
              aria-label="Предыдущее фото"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8L10 13" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-all hover:shadow-md"
              aria-label="Следующее фото"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2.5 mt-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative flex-1 aspect-square rounded-xl overflow-hidden transition-all duration-300 ${
                i === active
                  ? 'ring-2 ring-forest-800 ring-offset-1'
                  : 'opacity-60 hover:opacity-90'
              }`}
              aria-label={`Фото ${i + 1}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="100px"
              />
            </button>
          ))}
        </div>
      )}

      {/* Progress dots — mobile */}
      <div className="flex justify-center gap-1.5 mt-3 md:hidden">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`transition-all duration-300 rounded-full ${
              i === active
                ? 'w-5 h-1.5 bg-forest-800'
                : 'w-1.5 h-1.5 bg-forest-800/30'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
