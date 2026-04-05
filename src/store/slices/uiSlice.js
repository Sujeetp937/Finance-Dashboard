import { createSlice } from '@reduxjs/toolkit'

const getInitialTheme = () => {
  try { return localStorage.getItem('finflow_theme') || 'light' } catch { return 'light' }
}
const getInitialRole = () => {
  try { return localStorage.getItem('finflow_role') || 'viewer' } catch { return 'viewer' }
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    role: getInitialRole(),
    theme: getInitialTheme(),
  },
  reducers: {
    setRole(state, action) {
      state.role = action.payload
      try { localStorage.setItem('finflow_role', action.payload) } catch {}
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
      try { localStorage.setItem('finflow_theme', state.theme) } catch {}
    },
  },
})

export const { setRole, toggleTheme } = uiSlice.actions
export const selectRole = (state) => state.ui.role
export const selectTheme = (state) => state.ui.theme
export const selectIsAdmin = (state) => state.ui.role === 'admin'
export default uiSlice.reducer
