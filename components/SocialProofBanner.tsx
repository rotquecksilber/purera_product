export default function SocialProofBanner() {
  const stats = [
    { value: '96%', label: 'Усвояемость' },
    { value: '8 760', label: 'мг коллагена' },
    { value: '4 нед', label: 'Первый результат' },
    { value: '1 247+', label: 'Довольных клиентов' },
  ]

  return (
    <div className="relative overflow-hidden rounded-2xl bg-forest-800 px-8 py-10 md:py-12 my-4">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #C9A96E 0%, transparent 60%), radial-gradient(circle at 80% 50%, #C9A96E 0%, transparent 60%)'
        }}
      />

      <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <div
              className="text-3xl md:text-4xl text-gold-400 mb-1"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
            >
              {s.value}
            </div>
            <p className="text-xs text-cream-100/60 font-medium tracking-wide uppercase">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
