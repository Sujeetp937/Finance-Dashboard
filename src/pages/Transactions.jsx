import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectFilteredTransactions,
  selectFilters,
  setFilter,
  resetFilters,
  deleteTransaction,
} from '../store/slices/transactionsSlice'
import { selectIsAdmin } from '../store/slices/uiSlice'
import { formatCurrency, formatDate, exportToCSV } from '../utils/helpers'
import { CATEGORIES, CATEGORY_COLORS } from '../data/mockData'
import TransactionModal from '../components/ui/TransactionModal'

const SortIcon = ({ field, current, order }) => {
  if (current !== field) return <span className="text-ink-300 dark:text-ink-600">↕</span>
  return <span className="text-gold-500">{order === 'desc' ? '↓' : '↑'}</span>
}

export default function Transactions() {
  const dispatch = useDispatch()
  const transactions = useSelector(selectFilteredTransactions)
  const filters = useSelector(selectFilters)
  const isAdmin = useSelector(selectIsAdmin)

  const [modal, setModal] = useState(null) // null | 'add' | transaction obj

  const handleSort = (field) => {
    if (filters.sortBy === field) {
      dispatch(setFilter({ sortOrder: filters.sortOrder === 'desc' ? 'asc' : 'desc' }))
    } else {
      dispatch(setFilter({ sortBy: field, sortOrder: 'desc' }))
    }
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) dispatch(deleteTransaction(id))
  }

  const allTransactions = useSelector(s => s.transactions.items)

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 animate-fade-up" style={{ animationFillMode: 'both', opacity: 0 }}>
        <div>
          <h1 className="font-display text-3xl sm:text-4xl text-ink-900 dark:text-ink-100">Transactions</h1>
          <p className="text-ink-500 dark:text-ink-400 mt-1 text-sm">
            {transactions.length} of {allTransactions.length} shown
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportToCSV(transactions)}
            className="btn-ghost border border-ink-200 dark:border-ink-700 flex items-center gap-2"
          >
            <span>↓</span> Export CSV
          </button>
          {isAdmin && (
            <button onClick={() => setModal('add')} className="btn-primary flex items-center gap-2">
              <span>+</span> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 animate-fade-up" style={{ animationDelay: '80ms', animationFillMode: 'both', opacity: 0 }}>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search transactions..."
            className="input flex-1"
            value={filters.search}
            onChange={e => dispatch(setFilter({ search: e.target.value }))}
          />
          <select
            className="input sm:w-44"
            value={filters.category}
            onChange={e => dispatch(setFilter({ category: e.target.value }))}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select
            className="input sm:w-36"
            value={filters.type}
            onChange={e => dispatch(setFilter({ type: e.target.value }))}
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          {(filters.search || filters.category !== 'All' || filters.type !== 'All') && (
            <button onClick={() => dispatch(resetFilters())} className="btn-ghost border border-ink-200 dark:border-ink-700 whitespace-nowrap">
              Clear ×
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden animate-fade-up" style={{ animationDelay: '140ms', animationFillMode: 'both', opacity: 0 }}>
        {transactions.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-ink-400 dark:text-ink-600 text-sm">No transactions match your filters</p>
            <button onClick={() => dispatch(resetFilters())} className="btn-ghost mt-3 text-xs">Clear filters</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ink-100 dark:border-ink-800">
                  <th
                    className="text-left px-4 py-3 text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider cursor-pointer hover:text-ink-800 dark:hover:text-ink-200 select-none"
                    onClick={() => handleSort('date')}
                  >
                    Date <SortIcon field="date" current={filters.sortBy} order={filters.sortOrder} />
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider">Description</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider hidden sm:table-cell">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                  <th
                    className="text-right px-4 py-3 text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider cursor-pointer hover:text-ink-800 dark:hover:text-ink-200 select-none"
                    onClick={() => handleSort('amount')}
                  >
                    Amount <SortIcon field="amount" current={filters.sortBy} order={filters.sortOrder} />
                  </th>
                  {isAdmin && (
                    <th className="px-4 py-3 text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-50 dark:divide-ink-800/50">
                {transactions.map((t, i) => (
                  <tr
                    key={t.id}
                    className="hover:bg-ink-50 dark:hover:bg-ink-800/40 transition-colors group"
                    style={{ animationDelay: `${i * 20}ms` }}
                  >
                    <td className="px-4 py-3 text-xs text-ink-500 dark:text-ink-400 whitespace-nowrap font-mono">
                      {formatDate(t.date)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                          style={{ background: CATEGORY_COLORS[t.category] || '#888' }}
                        >
                          {t.category[0]}
                        </span>
                        <span className="text-sm text-ink-800 dark:text-ink-200 font-medium">{t.description}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="text-xs text-ink-600 dark:text-ink-400 bg-ink-100 dark:bg-ink-800 px-2 py-0.5 rounded-full">
                        {t.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>
                        {t.type === 'income' ? '↑' : '↓'} {t.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`text-sm font-medium font-mono ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setModal(t)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-ink-400 hover:text-gold-600 hover:bg-gold-400/10 transition-all text-xs"
                            title="Edit"
                          >
                            ✎
                          </button>
                          <button
                            onClick={() => handleDelete(t.id)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-ink-400 hover:text-rose-500 hover:bg-rose-400/10 transition-all text-xs"
                            title="Delete"
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <TransactionModal
          transaction={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
