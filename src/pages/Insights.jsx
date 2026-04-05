import { useSelector } from 'react-redux'
import { selectAllTransactions } from '../store/slices/transactionsSlice'
import { getInsights, formatCurrency, computeSummary } from '../utils/helpers'
import { CATEGORY_COLORS } from '../data/mockData'
import MonthCompareChart from '../components/charts/MonthCompareChart'

function InsightCard({ label, value, sub, icon, accent, delay = 0 }) {
  const borders = {
    gold: 'border-l-gold-400',
    green: 'border-l-emerald-400',
    red: 'border-l-rose-400',
    blue: 'border-l-blue-400',
  }
  return (
    <div
      className={`card p-5 border-l-4 ${borders[accent] || 'border-l-ink-300'} animate-fade-up`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both', opacity: 0 }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider">{label}</p>
        <span className="text-lg">{icon}</span>
      </div>
      <p className="font-display text-2xl text-ink-900 dark:text-ink-100 mb-1">{value}</p>
      {sub && <p className="text-xs text-ink-500 dark:text-ink-400">{sub}</p>}
    </div>
  )
}

function CategoryBar({ name, value, total, delay = 0 }) {
  const pct = total ? ((value / total) * 100).toFixed(1) : 0
  const color = CATEGORY_COLORS[name] || '#888'
  return (
    <div className="animate-fade-up" style={{ animationDelay: `${delay}ms`, animationFillMode: 'both', opacity: 0 }}>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
          <span className="text-sm text-ink-700 dark:text-ink-300">{name}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-ink-500 dark:text-ink-400">{pct}%</span>
          <span className="text-sm font-medium font-mono text-ink-800 dark:text-ink-200">{formatCurrency(value)}</span>
        </div>
      </div>
      <div className="h-1.5 bg-ink-100 dark:bg-ink-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  )
}

export default function Insights() {
  const transactions = useSelector(selectAllTransactions)
  const { income, expenses, balance } = computeSummary(transactions)
  const { topCategory, expenseChange, savingsRate, avgTx, breakdown } = getInsights(transactions)
  const totalExpenses = breakdown.reduce((s, d) => s + d.value, 0)

  const expenseDir = expenseChange >= 0 ? '↑' : '↓'
  const expenseColor = expenseChange >= 0 ? 'red' : 'green'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-up" style={{ animationFillMode: 'both', opacity: 0 }}>
        <h1 className="font-display text-3xl sm:text-4xl text-ink-900 dark:text-ink-100">Insights</h1>
        <p className="text-ink-500 dark:text-ink-400 mt-1 text-sm">
          Smart observations from your financial data
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          label="Top Spending Category"
          value={topCategory.name}
          sub={`${formatCurrency(topCategory.value)} total spent`}
          icon="🏆"
          accent="gold"
          delay={0}
        />
        <InsightCard
          label="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          sub={`${formatCurrency(balance)} saved overall`}
          icon="💰"
          accent="green"
          delay={80}
        />
        <InsightCard
          label="Expense Change"
          value={`${expenseDir} ${Math.abs(expenseChange).toFixed(1)}%`}
          sub="vs previous month"
          icon={expenseChange >= 0 ? '📈' : '📉'}
          accent={expenseColor}
          delay={160}
        />
        <InsightCard
          label="Avg Transaction"
          value={formatCurrency(avgTx)}
          sub="per expense transaction"
          icon="⊘"
          accent="blue"
          delay={240}
        />
      </div>

      {/* Charts + breakdown row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Bar chart */}
        <div className="lg:col-span-3 animate-fade-up" style={{ animationDelay: '300ms', animationFillMode: 'both', opacity: 0 }}>
          <MonthCompareChart />
        </div>

        {/* Quick stats */}
        <div className="lg:col-span-2 card p-5 animate-fade-up" style={{ animationDelay: '360ms', animationFillMode: 'both', opacity: 0 }}>
          <h3 className="font-display text-lg text-ink-900 dark:text-ink-100 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            {[
              { label: 'Total Income', value: formatCurrency(income), color: 'text-emerald-600 dark:text-emerald-400' },
              { label: 'Total Expenses', value: formatCurrency(expenses), color: 'text-rose-600 dark:text-rose-400' },
              { label: 'Net Balance', value: formatCurrency(balance), color: balance >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400' },
              { label: 'Total Transactions', value: transactions.length, color: 'text-ink-800 dark:text-ink-200' },
              { label: 'Income Transactions', value: transactions.filter(t => t.type === 'income').length, color: 'text-ink-800 dark:text-ink-200' },
              { label: 'Expense Transactions', value: transactions.filter(t => t.type === 'expense').length, color: 'text-ink-800 dark:text-ink-200' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between py-1 border-b border-ink-50 dark:border-ink-800 last:border-0">
                <span className="text-sm text-ink-500 dark:text-ink-400">{s.label}</span>
                <span className={`text-sm font-medium font-mono ${s.color}`}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spending breakdown */}
      <div className="card p-5 animate-fade-up" style={{ animationDelay: '400ms', animationFillMode: 'both', opacity: 0 }}>
        <div className="mb-5">
          <h3 className="font-display text-lg text-ink-900 dark:text-ink-100">Spending Breakdown</h3>
          <p className="text-xs text-ink-500 dark:text-ink-400">Category share of total expenses</p>
        </div>
        {breakdown.length === 0 ? (
          <p className="text-sm text-ink-400 dark:text-ink-600 text-center py-8">No expense data available</p>
        ) : (
          <div className="space-y-4 max-w-2xl">
            {breakdown.map((item, i) => (
              <CategoryBar
                key={item.name}
                name={item.name}
                value={item.value}
                total={totalExpenses}
                delay={i * 60}
              />
            ))}
          </div>
        )}
      </div>

      {/* Observations */}
      <div className="card p-5 animate-fade-up" style={{ animationDelay: '460ms', animationFillMode: 'both', opacity: 0 }}>
        <h3 className="font-display text-lg text-ink-900 dark:text-ink-100 mb-4">Observations</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              text: savingsRate >= 20
                ? `Your savings rate of ${savingsRate.toFixed(1)}% is excellent — above the recommended 20%.`
                : `Your savings rate of ${savingsRate.toFixed(1)}% is below 20%. Consider reducing discretionary spending.`,
              icon: savingsRate >= 20 ? '✓' : '!',
              good: savingsRate >= 20,
            },
            {
              text: `${topCategory.name} is your highest expense category at ${totalExpenses ? ((topCategory.value / totalExpenses) * 100).toFixed(0) : 0}% of total spending.`,
              icon: '◎',
              good: null,
            },
            {
              text: expenseChange < 0
                ? `Expenses dropped by ${Math.abs(expenseChange).toFixed(1)}% compared to last month. Good work!`
                : `Expenses rose by ${expenseChange.toFixed(1)}% vs last month. Monitor your spending closely.`,
              icon: expenseChange < 0 ? '↓' : '↑',
              good: expenseChange < 0,
            },
            {
              text: `Your average expense is ${formatCurrency(avgTx)} per transaction across ${transactions.filter(t => t.type === 'expense').length} transactions.`,
              icon: '≈',
              good: null,
            },
          ].map((obs, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 p-3 rounded-xl text-sm ${
                obs.good === true
                  ? 'bg-emerald-400/5 border border-emerald-400/20'
                  : obs.good === false
                  ? 'bg-rose-400/5 border border-rose-400/20'
                  : 'bg-ink-50 dark:bg-ink-800/50 border border-ink-100 dark:border-ink-800'
              }`}
            >
              <span className={`font-mono font-medium flex-shrink-0 mt-0.5 ${
                obs.good === true ? 'text-emerald-600 dark:text-emerald-400' :
                obs.good === false ? 'text-rose-600 dark:text-rose-400' :
                'text-ink-400 dark:text-ink-500'
              }`}>{obs.icon}</span>
              <p className="text-ink-700 dark:text-ink-300 leading-relaxed">{obs.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
