import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream-100/80 backdrop-blur-lg border-b border-cream-200">
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="https://purera.ru"
          className="text-xl font-semibold tracking-tight text-ink"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          PurEra
        </Link>

        {/* Nav — desktop */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-ink/60">
          <Link href="#benefits" className="hover:text-ink transition-colors">Состав</Link>
          <Link href="#reviews" className="hover:text-ink transition-colors">Отзывы</Link>
          <Link href="#faq" className="hover:text-ink transition-colors">Вопросы</Link>
        </nav>

        {/* Cart icon */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-cream-200 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">0</span>
        </button>
      </div>
    </header>
  )
}
