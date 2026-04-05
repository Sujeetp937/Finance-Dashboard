import { format, parseISO, startOfMonth, isSameMonth } from 'date-fns'
import Papa from 'papaparse'

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export const formatDate = (dateStr) => format(parseISO(dateStr), 'dd MMM yyyy')

export const computeSummary = (transactions) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  return { income, expenses, balance: income - expenses }
}

export const computeCategoryBreakdown = (transactions) => {
  const map = {}
  transactions.filter(t => t.type === 'expense').forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount
  })
  return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
}

export const computeMonthlyTrend = (transactions) => {
  const map = {}
  transactions.forEach(t => {
    const month = format(parseISO(t.date), 'MMM yyyy')
    if (!map[month]) map[month] = { month, income: 0, expenses: 0 }
    if (t.type === 'income') map[month].income += t.amount
    else map[month].expenses += t.amount
  })
  return Object.values(map)
    .sort((a, b) => new Date('01 ' + a.month) - new Date('01 ' + b.month))
    .map(m => ({ ...m, balance: m.income - m.expenses }))
}

export const getInsights = (transactions) => {
  const breakdown = computeCategoryBreakdown(transactions)
  const topCategory = breakdown[0] || { name: 'N/A', value: 0 }

  const now = new Date()
  const thisMonth = transactions.filter(t => isSameMonth(parseISO(t.date), now))
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const lastMonth = transactions.filter(t => isSameMonth(parseISO(t.date), lastMonthDate))

  const thisExpenses = thisMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const lastExpenses = lastMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const expenseChange = lastExpenses ? ((thisExpenses - lastExpenses) / lastExpenses) * 100 : 0

  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0

  const avgTx = expenses / (transactions.filter(t => t.type === 'expense').length || 1)

  return { topCategory, expenseChange, savingsRate, avgTx, breakdown }
}

export const exportToCSV = (transactions) => {
  const csv = Papa.unparse(transactions.map(t => ({
    Date: formatDate(t.date),
    Description: t.description,
    Category: t.category,
    Type: t.type,
    Amount: t.amount,
  })))
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}
