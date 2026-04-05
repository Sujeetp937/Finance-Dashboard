import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { selectRole, selectTheme, setRole, toggleTheme } from '../../store/slices/uiSlice'

const NavItem = ({ to, label, icon }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'bg-ink-900 text-white dark:bg-gold-400 dark:text-ink-950'
          : 'text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-ink-100 hover:bg-ink-100 dark:hover:bg-ink-800'
      }`
    }
  >
    <span className="text-base">{icon}</span>
    <span>{label}</span>
  </NavLink>
)

export default function Layout() {
  const dispatch = useDispatch()
  const role = useSelector(selectRole)
  const theme = useSelector(selectTheme)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-ink-950/80 backdrop-blur-md border-b border-ink-100 dark:border-ink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-ink-900 dark:bg-gold-400 rounded-lg flex items-center justify-center">
              <span className="text-white dark:text-ink-950 text-sm font-bold font-mono">₹</span>
            </div>
            <span className="font-display text-xl text-ink-900 dark:text-ink-100">Finflow</span>
          </div>

          {/* Nav links */}
          <nav className="hidden sm:flex items-center gap-1">
            <NavItem to="/dashboard" label="Overview" icon="◈" />
            <NavItem to="/transactions" label="Transactions" icon="↕" />
            <NavItem to="/insights" label="Insights" icon="◎" />
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Role switcher */}
            <div className="flex items-center gap-2 bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-xl px-3 py-1.5">
              <span className="text-xs text-ink-500 dark:text-ink-400 hidden sm:inline">Role:</span>
              <select
                value={role}
                onChange={e => dispatch(setRole(e.target.value))}
                className="text-xs font-medium bg-transparent text-ink-800 dark:text-ink-200 focus:outline-none cursor-pointer"
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
              <span className={`w-1.5 h-1.5 rounded-full ${role === 'admin' ? 'bg-gold-400' : 'bg-ink-400'}`} />
            </div>

            {/* Theme toggle */}
            <button
              onClick={() => dispatch(toggleTheme())}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-700 transition-all"
              title="Toggle theme"
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="sm:hidden flex items-center gap-1 px-4 pb-2">
          <NavItem to="/dashboard" label="Overview" icon="◈" />
          <NavItem to="/transactions" label="Transactions" icon="↕" />
          <NavItem to="/insights" label="Insights" icon="◎" />
        </div>
      </header>

      {/* Admin banner */}
      {role === 'admin' && (
        <div className="bg-gold-400/10 border-b border-gold-400/20 px-4 py-1.5 text-center">
          <p className="text-xs font-medium text-gold-600 dark:text-gold-400">
            Admin mode — you can add, edit, and delete transactions
          </p>
        </div>
      )}

      {/* Page content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-ink-100 dark:border-ink-800 py-4 text-center text-xs text-ink-400 dark:text-ink-600">
        Finflow Finance Dashboard
      </footer>
    </div>
  )
}
