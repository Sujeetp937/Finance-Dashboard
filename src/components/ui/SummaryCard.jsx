export default function SummaryCard({ label, value, sub, accent, delay = 0 }) {
  const accents = {
    green: 'bg-emerald-400/10 text-emerald-600 dark:text-emerald-400 border-emerald-400/20',
    red: 'bg-rose-400/10 text-rose-600 dark:text-rose-400 border-rose-400/20',
    gold: 'bg-gold-400/10 text-gold-600 dark:text-gold-400 border-gold-400/20',
    default: 'bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-400 border-ink-200 dark:border-ink-700',
  }
  const cls = accents[accent] || accents.default

  return (
    <div
      className={`card p-5 border-l-4 ${accent === 'green' ? 'border-l-emerald-400' : accent === 'red' ? 'border-l-rose-400' : accent === 'gold' ? 'border-l-gold-400' : 'border-l-ink-300 dark:border-l-ink-700'} animate-fade-up`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both', opacity: 0 }}
    >
      <p className="text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">{label}</p>
      <p className="font-display text-2xl sm:text-3xl text-ink-900 dark:text-ink-100 mb-2">{value}</p>
      {sub && (
        <span className={`inline-flex items-center text-xs px-2 py-0.5 rounded-full border ${cls}`}>
          {sub}
        </span>
      )}
    </div>
  )
}
