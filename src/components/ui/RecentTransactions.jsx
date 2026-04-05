import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { selectAllTransactions } from '../../store/slices/transactionsSlice'
import { formatCurrency, formatDate } from '../../utils/helpers'
import { CATEGORY_COLORS } from '../../data/mockData'

export default function RecentTransactions() {
  const transactions = useSelector(selectAllTransactions)
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6)

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-lg text-ink-900 dark:text-ink-100">Recent Activity</h3>
          <p className="text-xs text-ink-500 dark:text-ink-400">Latest 6 transactions</p>
        </div>
        <Link to="/transactions" className="text-xs font-medium text-gold-600 dark:text-gold-400 hover:underline">
          View all →
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="py-10 text-center text-ink-400 dark:text-ink-600 text-sm">No transactions yet</div>
      ) : (
        <div className="space-y-1">
          {recent.map((t, i) => (
            <div
              key={t.id}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {/* Category dot */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
                style={{ background: CATEGORY_COLORS[t.category] || '#888' }}
              >
                {t.category[0]}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-800 dark:text-ink-200 truncate">{t.description}</p>
                <p className="text-xs text-ink-400 dark:text-ink-500">{t.category} · {formatDate(t.date)}</p>
              </div>

              <div className="text-right flex-shrink-0">
                <p className={`text-sm font-medium font-mono ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </p>
                <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>
                  {t.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
