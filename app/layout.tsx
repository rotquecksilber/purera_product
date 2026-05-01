import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Collagen Jelly — PurEra | Коллаген в желе-стиках',
  description: '8 760 мг коллагена в одной порции. Клинически доказанная усвояемость 96%. Без сахара. Видимый результат через 4 недели.',
  openGraph: {
    title: 'Collagen Jelly — PurEra',
    description: '8 760 мг коллагена. Усвояемость 96%. Без сахара.',
    images: ['https://purera.ru/wp-content/uploads/2026/01/55.webp'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="antialiased">{children}</body>
    </html>
  )
}
