import { useEffect } from 'react'
import AuthPanel from './components/AuthPanel'
import Dashboard from './pages/Dashboard'
import { useAuthStore } from './store/authStore'
import { useThemeStore } from './store/themeStore'

export default function App() {
  const token = useAuthStore((state) => state.token)
  const applyTheme = useThemeStore((state) => state.apply)

  useEffect(() => {
    applyTheme()
  }, [applyTheme])

  return token ? <Dashboard /> : <AuthPanel />
}
