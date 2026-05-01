# PurEra — Collagen Jelly Product Page

Next.js 14 (App Router) продуктовая страница с максимальной конверсией.

## Быстрый старт

```bash
npm install
npm run dev
```

Открыть: http://localhost:3000

## Структура проекта

```
purera-product/
├── app/
│   ├── globals.css          # Design system, переменные, утилиты
│   ├── layout.tsx           # Root layout + metadata
│   └── page.tsx             # Главная страница — сборка всех компонентов
├── components/
│   ├── Header.tsx            # Sticky навбар с логотипом
│   ├── ProductGallery.tsx    # Свайп-галерея с thumbnails
│   ├── ProductInfo.tsx       # Цена, вкусы, количество, CTA
│   ├── Benefits.tsx          # Сетка преимуществ с анимацией
│   ├── ProductDescription.tsx # Editorial блок с описанием
│   ├── Reviews.tsx           # Masonry-отзывы с рейтингом
│   ├── FAQ.tsx               # Аккордеон FAQ
│   ├── SocialProofBanner.tsx # Тёмный баннер со статами
│   └── StickyBuyBar.tsx      # Sticky CTA (мобайл + десктоп)
├── hooks/
│   └── useInView.ts          # Хук для scroll-анимаций
├── lib/
│   └── product-data.ts       # Все данные продукта (mock)
└── tailwind.config.ts        # Custom design tokens
```

## UX-решения

### Above the fold
- Two-column layout: галерея слева, информация справа
- Sticky позиция галереи при скролле (desktop)
- Сразу видны: фото, название, цена, CTA, trust-сигналы

### Конверсия
- Urgency: "Доставка завтра при заказе до 18:00"
- Social proof: рейтинг 4.9 / 1247 отзывов рядом с ценой
- Скидка -14% с зачёркнутой ценой
- Gold shimmer анимация на главной кнопке
- Sticky bottom bar (мобайл) + sticky top bar (десктоп при скролле)

### Доверие
- Блок trust micro-signals: возврат, оплата, халяль, отзывы
- Verified badge на отзывах
- Рейтинг-бары
- Floating stat card 96% рядом с фото

### Анимации
- Scroll-triggered fade+slide для каждой секции
- Stagger-анимации для карточек преимуществ и отзывов
- Hover lift на карточках
- FAQ аккордеон с плавным раскрытием
- Shimmer на CTA-кнопке

### Mobile-first
- Свайп-галерея с dot indicators
- Sticky bottom bar 60px
- Thumbnail strip под галереей
- Адаптивная типографика

## Дизайн-система

**Шрифты:**
- Display: Cormorant Garamond (editorial luxury)
- Body: DM Sans (clean, modern)

**Цвета:**
- Cream (#FAF7F2) — основной фон
- Forest (#1A2E1A) — главный акцент, кнопки
- Gold (#C9A96E) — вторичный акцент
- Blush (#F8E8DF) — фон изображений

**Принципы:**
- Много воздуха, чёткая иерархия
- Grain texture overlay для органичного ощущения
- Минимум скролла до CTA
