'use client'

import { useState, useEffect } from 'react'

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handler = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div className="fixed bottom-24 right-4 md:bottom-8 md:right-6 z-40 flex flex-col gap-3 items-end">

      {/* Telegram */}
      <a
        href="https://t.me/pureraru"
        target="_blank"
        rel="noopener noreferrer"
        title="Написать в Telegram"
        className="group flex items-center gap-2 rounded-full shadow-lg transition-all duration-300 hover-lift overflow-hidden"
        style={{ background: '#27A7E5' }}
      >
        {/* Expanded label on hover (desktop) */}
        <span className="hidden md:block max-w-0 group-hover:max-w-[120px] overflow-hidden whitespace-nowrap transition-all duration-300 text-white text-sm font-medium pl-0 group-hover:pl-4">
          Написать нам
        </span>
        <span className="w-12 h-12 flex items-center justify-center flex-shrink-0">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/>
          </svg>
        </span>
      </a>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Наверх"
        title="Наверх"
        className={`w-12 h-12 rounded-full bg-white border border-cream-300 shadow-lg flex items-center justify-center text-forest-800 hover:bg-forest-800 hover:text-cream-100 hover:border-forest-800 transition-all duration-300 hover-lift ${
          showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 12V4M4 8l4-4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

    </div>
  )
}
