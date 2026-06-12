import { useState } from 'react'
import { Wallet } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { useAuthStore } from '../store/authStore'

export default function AuthPanel() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, register, loading, error } = useAuthStore()

  async function onSubmit(event) {
    event.preventDefault()
    if (mode === 'login') await login(email, password)
    else await register(email, password)
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 transition-colors dark:bg-slate-950">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center">
        <div className="mb-8 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-teal-400 dark:text-slate-950">
              <Wallet size={24} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-2xl font-bold text-slate-950 dark:text-slate-50">Budgetting</h1>
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">Personal budgets, quick and clean.</p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <form className="panel p-4" onSubmit={onSubmit}>
          <div className="mb-5 grid grid-cols-2 rounded-md bg-slate-100 p-1 dark:bg-slate-950">
            <button
              className={`rounded-md px-3 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-800 dark:text-slate-50' : 'text-slate-500 dark:text-slate-400'}`}
              type="button"
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button
              className={`rounded-md px-3 py-2 text-sm font-semibold ${mode === 'register' ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-800 dark:text-slate-50' : 'text-slate-500 dark:text-slate-400'}`}
              type="button"
              onClick={() => setMode('register')}
            >
              Register
            </button>
          </div>

          <label className="label" htmlFor="email">
            Email
          </label>
          <input id="email" className="input mt-1" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label className="label mt-4 block" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="input mt-1"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          {error ? <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-200">{error}</p> : null}

          <button className="btn-primary mt-5 w-full" disabled={loading}>
            {loading ? 'Working...' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      </section>
    </main>
  )
}
