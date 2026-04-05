import { useSelector } from 'react-redux'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { selectAllTransactions } from '../../store/slices/transactionsSlice'
import { computeMonthlyTrend, formatCurrency } from '../../utils/helpers'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card p-3 text-xs shadow-lg border border-ink-200 dark:border-ink-700">
      <p className="font-medium text-ink-700 dark:text-ink-300 mb-2">{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-ink-500 dark:text-ink-400 capitalize">{p.name}:</span>
          <span className="font-medium text-ink-800 dark:text-ink-200">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

export default function BalanceTrendChart() {
  const transactions = useSelector(selectAllTransactions)
  const data = computeMonthlyTrend(transactions)

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-lg text-ink-900 dark:text-ink-100">Balance Trend</h3>
          <p className="text-xs text-ink-500 dark:text-ink-400">Monthly income vs expenses</p>
        </div>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-ink-400 dark:text-ink-600 text-sm">No data available</div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#888' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#888' }} tickLine={false} axisLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} fill="url(#incomeGrad)" name="income" />
            <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#expenseGrad)" name="expenses" />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
