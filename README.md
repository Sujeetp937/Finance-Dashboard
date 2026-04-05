# Finflow — Finance Dashboard

A clean, interactive finance dashboard built with React, Redux Toolkit, Tailwind CSS, and Recharts.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | UI framework & build tool |
| Redux Toolkit | Global state management |
| React Router v6 | Client-side routing |
| Recharts | Charts (area, bar, pie) |
| Tailwind CSS | Utility-first styling |
| date-fns | Date formatting |
| papaparse | CSV export |

---

## Features

### Dashboard Overview
- Summary cards — Total Balance, Income, Expenses with savings rate
- Area chart — monthly balance trend (income vs expenses)
- Pie/donut chart — spending breakdown by category
- Recent activity list — latest 6 transactions

### Transactions Page
- Full transaction table with date, description, category, type, amount
- Search by description or category
- Filter by category dropdown
- Filter by type (income / expense)
- Sort by date or amount (ascending / descending)
- Export filtered results to CSV
- Admin-only: Add, edit, delete transactions via modal form

### Insights Page
- KPI cards — top spending category, savings rate, month-over-month expense change, average transaction
- Bar chart — last 4 months income vs expenses comparison
- Quick stats panel — totals at a glance
- Category breakdown bars — visual share of each category in total expenses
- Smart observations — contextual tips based on your data

### Role-Based UI
- Switch roles using the dropdown in the navbar (Viewer / Admin)
- **Viewer** — can browse all data, export CSV, but cannot modify transactions
- **Admin** — sees Add Transaction button, edit/delete icons per row, and an admin banner
- Role is persisted in localStorage across sessions

### Dark Mode
- Toggle with the moon/sun button in the navbar
- Persisted in localStorage

### Data Persistence
- All transactions are saved to localStorage
- Adding, editing, or deleting transactions survives a page refresh
- Role and theme preferences also persist

---

## Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── Layout.jsx           # Navbar, role switcher, dark mode toggle
│   │   ├── SummaryCard.jsx      # Reusable KPI card
│   │   ├── RecentTransactions.jsx
│   │   └── TransactionModal.jsx # Add/edit form modal
│   └── charts/
│       ├── BalanceTrendChart.jsx
│       ├── SpendingPieChart.jsx
│       └── MonthCompareChart.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   └── Insights.jsx
├── store/
│   ├── index.js                 # Redux store configuration
│   └── slices/
│       ├── transactionsSlice.js # Transactions state + filters + localStorage
│       └── uiSlice.js           # Role + theme state
├── data/
│   └── mockData.js              # 50 seeded transactions, category colors
├── utils/
│   └── helpers.js               # formatCurrency, computeSummary, exportCSV, insights
├── App.jsx
├── main.jsx
└── index.css
```

---

## State Management (Redux)

Two slices manage all application state:

**transactionsSlice** — holds the transactions array and filter state. Selectors include `selectFilteredTransactions` which applies search, category, type, and sort in one pass. All mutations are persisted to localStorage automatically.

**uiSlice** — holds role (`viewer` | `admin`) and theme (`light` | `dark`). Both are persisted to localStorage.

---

## Assumptions

- Currency is INR (₹), formatted with Indian locale
- Mock data spans Feb–Jun 2024 for chart variety
- "This month" insights compare to June 2024 data (most recent in mock set)
- No backend; all data is client-side
