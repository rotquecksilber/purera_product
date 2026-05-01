'use client';
import { PRODUCT } from '@/lib/product-data'
import Header from '@/components/Header'
import ProductGallery from '@/components/ProductGallery'
import ProductInfo from '@/components/ProductInfo'
import SocialProofBanner from '@/components/SocialProofBanner'
import Benefits from '@/components/Benefits'
import ProductDescription from '@/components/ProductDescription'
import Reviews from '@/components/Reviews'
import FAQ from '@/components/FAQ'
import StickyBuyBar from '@/components/StickyBuyBar'
import FloatingButtons from '@/components/FloatingButtons'

export default function ProductPage() {

  return (
    <div className="min-h-screen bg-cream-100">
      <Header />

      {/* Main product hero — two column above the fold */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 pb-4">

        {/* Hero Section */}
        <section className="pt-6 md:pt-10 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
            {/* Gallery */}
            <div className="md:sticky md:top-20">
              <ProductGallery images={PRODUCT.images} name={PRODUCT.name} />
            </div>

            {/* Product info */}
            <ProductInfo product={PRODUCT} />
          </div>
        </section>

        {/* Benefits grid — сразу после hero, до цифр */}
        <section id="benefits">
          <Benefits benefits={PRODUCT.benefits} />
        </section>

        {/* Social proof numbers */}
        <SocialProofBanner />

        {/* Editorial description + full composition */}
        <ProductDescription description={PRODUCT.description} composition={PRODUCT.composition} />

        {/* Reviews */}
        <Reviews
          reviews={PRODUCT.reviews}
          rating={PRODUCT.rating}
          reviewCount={PRODUCT.reviewCount}
        />

        {/* FAQ */}
        <section id="faq">
          <FAQ faq={PRODUCT.faq} />
        </section>

        {/* Final CTA section */}
        <section className="py-10 md:py-16 text-center">
          <p className="text-xs font-medium tracking-widest text-gold-500 uppercase mb-4">
            Начните сегодня
          </p>
          <h2
            className="text-4xl md:text-5xl text-ink mb-5 max-w-2xl mx-auto leading-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
          >
            Ваш ритуал красоты<br />
            <span style={{ fontStyle: 'italic' }}>начинается здесь</span>
          </h2>
          <p className="text-base text-ink/60 mb-8 max-w-md mx-auto">
            8 760 мг коллагена. Без сахара. Доставка завтра.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="inline-block btn-gold rounded-2xl px-10 py-4 font-semibold text-base hover-lift"
            >
              Выбрать набор — от {PRODUCT.packs[0].price.toLocaleString('ru-RU')} ₽
            </a>
            <a
              href="https://t.me/pureraru"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl px-8 py-4 border-2 border-forest-800 text-forest-800 font-semibold text-base hover:bg-forest-800 hover:text-cream-100 transition-all duration-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/>
              </svg>
              Написать в Telegram
            </a>
          </div>
          <p className="text-xs text-ink/40 mt-4">Бесплатная доставка от 5 000 ₽</p>
        </section>

      </main>

      {/* Sticky Buy Bar */}
      <StickyBuyBar
        product={PRODUCT}
        onBuy={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      {/* Floating: Telegram + scroll to top */}
      <FloatingButtons />
    </div>
  )
}
