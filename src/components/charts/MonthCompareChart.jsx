import { useSelector } from 'react-redux'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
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

export default function MonthCompareChart() {
  const transactions = useSelector(selectAllTransactions)
  const data = computeMonthlyTrend(transactions).slice(-4)

  return (
    <div className="card p-5">
      <div className="mb-4">
        <h3 className="font-display text-lg text-ink-900 dark:text-ink-100">Monthly Comparison</h3>
        <p className="text-xs text-ink-500 dark:text-ink-400">Last 4 months — income vs expenses</p>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-ink-400 dark:text-ink-600 text-sm">No data</div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#888' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#888' }} tickLine={false} axisLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="income" name="income" fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" name="expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
