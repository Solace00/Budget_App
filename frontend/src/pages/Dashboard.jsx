import { useEffect, useState } from 'react'
import { LogOut, RefreshCw } from 'lucide-react'
import CategoryForm from '../components/CategoryForm'
import Charts from '../components/Charts'
import StatCard from '../components/StatCard'
import ThemeToggle from '../components/ThemeToggle'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import { useCurrentMonth } from '../hooks/useCurrentMonth'
import { currency } from '../lib/format'
import { useAuthStore } from '../store/authStore'
import { useBudgetStore } from '../store/budgetStore'

export default function Dashboard() {
  const currentMonth = useCurrentMonth()
  const [month, setMonth] = useState(currentMonth)
  const [editing, setEditing] = useState(null)
  const { token, logout, user, loadMe } = useAuthStore()
  const {
    categories,
    transactions,
    summary,
    loading,
    offline,
    error,
    loadAll,
    createCategory,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  } = useBudgetStore()

  useEffect(() => {
    loadMe()
  }, [loadMe])

  useEffect(() => {
    if (token) loadAll(token, month)
  }, [token, month, loadAll])

  async function submitTransaction(payload) {
    if (editing) {
      await updateTransaction(token, editing.id, payload, month)
      setEditing(null)
    } else {
      await createTransaction(token, payload, month)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 transition-colors dark:bg-slate-950">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold text-slate-950 dark:text-slate-50">Budgetting</h1>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user?.email || 'Personal budget tracker'}</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button className="rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" type="button" onClick={() => loadAll(token, month)} title="Refresh">
              <RefreshCw size={18} aria-hidden="true" />
            </button>
            <button className="rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" type="button" onClick={logout} title="Logout">
              <LogOut size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-4 lg:grid-cols-[1fr_340px]">
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label">Monthly view</p>
              <input className="input mt-1 max-w-48" type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
            </div>
            {offline || error ? <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">{error}</p> : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <StatCard label="Balance" value={currency(summary.balance)} />
            <StatCard label="Income" value={currency(summary.income)} tone="green" />
            <StatCard label="Expenses" value={currency(summary.expenses)} tone="red" />
          </div>

          <Charts summary={summary} />
          <TransactionList transactions={transactions} onEdit={setEditing} onDelete={(id) => deleteTransaction(token, id, month)} />
        </section>

        <aside className="space-y-4">
          {loading ? <p className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white dark:bg-teal-400 dark:text-slate-950">Loading budget data...</p> : null}
          <TransactionForm categories={categories} editing={editing} onCancel={() => setEditing(null)} onSubmit={submitTransaction} />
          <CategoryForm onSubmit={(payload) => createCategory(token, payload)} />
          <section className="panel p-4">
            <h2 className="mb-3 text-base font-bold text-slate-950 dark:text-slate-50">Categories</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span key={category.id} className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
                  <span className="size-2 rounded-full" style={{ backgroundColor: category.color }} aria-hidden="true" />
                  {category.name}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  )
}
