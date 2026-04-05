import { useSelector } from 'react-redux'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { selectAllTransactions } from '../../store/slices/transactionsSlice'
import { computeCategoryBreakdown, formatCurrency } from '../../utils/helpers'
import { CATEGORY_COLORS } from '../../data/mockData'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="card p-3 text-xs shadow-lg border border-ink-200 dark:border-ink-700">
      <p className="font-medium text-ink-800 dark:text-ink-200 mb-1">{d.name}</p>
      <p className="text-ink-500 dark:text-ink-400">{formatCurrency(d.value)}</p>
      <p className="text-ink-400 dark:text-ink-500">{d.payload.percent}% of expenses</p>
    </div>
  )
}

const CustomLegend = ({ payload }) => (
  <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center mt-2">
    {payload.map(p => (
      <div key={p.value} className="flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
        {p.value}
      </div>
    ))}
  </div>
)

export default function SpendingPieChart() {
  const transactions = useSelector(selectAllTransactions)
  const raw = computeCategoryBreakdown(transactions)
  const total = raw.reduce((s, d) => s + d.value, 0)
  const data = raw.map(d => ({ ...d, percent: total ? ((d.value / total) * 100).toFixed(1) : 0 }))

  return (
    <div className="card p-5">
      <div className="mb-4">
        <h3 className="font-display text-lg text-ink-900 dark:text-ink-100">Spending Breakdown</h3>
        <p className="text-xs text-ink-500 dark:text-ink-400">By category — all time</p>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-ink-400 dark:text-ink-600 text-sm">No expense data</div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#888'} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
