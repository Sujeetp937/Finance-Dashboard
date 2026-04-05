import { useSelector } from 'react-redux'
import { selectAllTransactions } from '../store/slices/transactionsSlice'
import { selectIsAdmin } from '../store/slices/uiSlice'
import { computeSummary, formatCurrency } from '../utils/helpers'
import SummaryCard from '../components/ui/SummaryCard'
import BalanceTrendChart from '../components/charts/BalanceTrendChart'
import SpendingPieChart from '../components/charts/SpendingPieChart'
import RecentTransactions from '../components/ui/RecentTransactions'

export default function Dashboard() {
  const transactions = useSelector(selectAllTransactions)
  const isAdmin = useSelector(selectIsAdmin)
  const { income, expenses, balance } = computeSummary(transactions)
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-up" style={{ animationFillMode: 'both', opacity: 0 }}>
        <h1 className="font-display text-3xl sm:text-4xl text-ink-900 dark:text-ink-100">
          Financial Overview
        </h1>
        <p className="text-ink-500 dark:text-ink-400 mt-1 text-sm">
          {isAdmin ? 'Admin view — full access enabled' : 'Viewer mode — read only'}
          {' · '}{transactions.length} transactions loaded
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          label="Total Balance"
          value={formatCurrency(balance)}
          sub={`${savingsRate}% savings rate`}
          accent="gold"
          delay={0}
        />
        <SummaryCard
          label="Total Income"
          value={formatCurrency(income)}
          sub={`${transactions.filter(t => t.type === 'income').length} transactions`}
          accent="green"
          delay={80}
        />
        <SummaryCard
          label="Total Expenses"
          value={formatCurrency(expenses)}
          sub={`${transactions.filter(t => t.type === 'expense').length} transactions`}
          accent="red"
          delay={160}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'both', opacity: 0 }}>
          <BalanceTrendChart />
        </div>
        <div className="lg:col-span-2 animate-fade-up" style={{ animationDelay: '280ms', animationFillMode: 'both', opacity: 0 }}>
          <SpendingPieChart />
        </div>
      </div>

      {/* Recent transactions */}
      <div className="animate-fade-up" style={{ animationDelay: '340ms', animationFillMode: 'both', opacity: 0 }}>
        <RecentTransactions />
      </div>
    </div>
  )
}
