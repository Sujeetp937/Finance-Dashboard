import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addTransaction, updateTransaction } from '../../store/slices/transactionsSlice'
import { CATEGORIES } from '../../data/mockData'
import { format } from 'date-fns'

export default function TransactionModal({ transaction, onClose }) {
  const dispatch = useDispatch()
  const isEdit = !!transaction

  const [form, setForm] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense',
    date: format(new Date(), 'yyyy-MM-dd'),
    ...transaction,
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.description.trim()) e.description = 'Required'
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    const payload = {
      ...form,
      amount: Number(form.amount),
      id: transaction?.id || Date.now().toString(),
    }
    if (isEdit) dispatch(updateTransaction(payload))
    else dispatch(addTransaction(payload))
    onClose()
  }

  const field = (key, label, type = 'text', extra = {}) => (
    <div>
      <label className="block text-xs font-medium text-ink-500 dark:text-ink-400 mb-1">{label}</label>
      <input
        type={type}
        className={`input w-full ${errors[key] ? 'ring-2 ring-rose-400' : ''}`}
        value={form[key]}
        onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(v => ({ ...v, [key]: '' })) }}
        {...extra}
      />
      {errors[key] && <p className="text-xs text-rose-500 mt-1">{errors[key]}</p>}
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/60 backdrop-blur-sm animate-fade-in">
      <div className="card w-full max-w-md p-6 animate-fade-up shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl text-ink-900 dark:text-ink-100">
            {isEdit ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button onClick={onClose} className="btn-ghost w-8 h-8 flex items-center justify-center">×</button>
        </div>

        <div className="space-y-4">
          {field('description', 'Description', 'text', { placeholder: 'e.g. Grocery Store' })}
          {field('amount', 'Amount (₹)', 'number', { placeholder: '0', min: 0 })}
          {field('date', 'Date', 'date')}

          <div>
            <label className="block text-xs font-medium text-ink-500 dark:text-ink-400 mb-1">Type</label>
            <div className="flex gap-2">
              {['expense', 'income'].map(t => (
                <button
                  key={t}
                  onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all capitalize ${
                    form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-400/10 border-emerald-400 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-400/10 border-rose-400 text-rose-600 dark:text-rose-400'
                      : 'border-ink-200 dark:border-ink-700 text-ink-500 dark:text-ink-400'
                  }`}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-500 dark:text-ink-400 mb-1">Category</label>
            <select
              className="input w-full"
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            >
              {CATEGORIES.filter(c => form.type === 'income' ? c === 'Income' : c !== 'Income').map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 btn-ghost border border-ink-200 dark:border-ink-700">Cancel</button>
          <button onClick={handleSubmit} className="flex-1 btn-primary">{isEdit ? 'Save Changes' : 'Add Transaction'}</button>
        </div>
      </div>
    </div>
  )
}
