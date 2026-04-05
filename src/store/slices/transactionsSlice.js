import { createSlice } from '@reduxjs/toolkit'
import { mockTransactions } from '../../data/mockData'

const STORAGE_KEY = 'finflow_transactions'

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : mockTransactions
  } catch {
    return mockTransactions
  }
}

const saveToStorage = (transactions) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions)) } catch {}
}

const initialState = {
  items: loadFromStorage(),
  filters: {
    search: '',
    category: 'All',
    type: 'All',
    sortBy: 'date',
    sortOrder: 'desc',
  },
}

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction(state, action) {
      state.items.unshift(action.payload)
      saveToStorage(state.items)
    },
    updateTransaction(state, action) {
      const idx = state.items.findIndex(t => t.id === action.payload.id)
      if (idx !== -1) { state.items[idx] = action.payload; saveToStorage(state.items) }
    },
    deleteTransaction(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload)
      saveToStorage(state.items)
    },
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload }
    },
    resetFilters(state) {
      state.filters = initialState.filters
    },
  },
})

export const { addTransaction, updateTransaction, deleteTransaction, setFilter, resetFilters } = transactionsSlice.actions

export const selectAllTransactions = (state) => state.transactions.items
export const selectFilters = (state) => state.transactions.filters
export const selectFilteredTransactions = (state) => {
  const { items, filters } = state.transactions
  let result = [...items]
  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
  }
  if (filters.category !== 'All') result = result.filter(t => t.category === filters.category)
  if (filters.type !== 'All') result = result.filter(t => t.type === filters.type)
  result.sort((a, b) => {
    if (filters.sortBy === 'date') {
      return filters.sortOrder === 'desc'
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    }
    return filters.sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount
  })
  return result
}

export default transactionsSlice.reducer
