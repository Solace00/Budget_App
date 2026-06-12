import { useEffect, useState } from 'react'
import { Plus, Save } from 'lucide-react'

const initialState = {
  type: 'expense',
  amount: '',
  category_id: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
}

export default function TransactionForm({ categories, editing, onCancel, onSubmit }) {
  const [form, setForm] = useState(initialState)

  useEffect(() => {
    if (editing) {
      setForm({
        type: editing.type,
        amount: editing.amount,
        category_id: String(editing.category_id),
        date: editing.date,
        note: editing.note || '',
      })
    }
  }, [editing])

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await onSubmit({
      ...form,
      amount: Number(form.amount),
      category_id: Number(form.category_id),
    })
    setForm(initialState)
  }

  return (
    <form className="panel p-4" onSubmit={handleSubmit}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-950 dark:text-slate-50">{editing ? 'Edit transaction' : 'New transaction'}</h2>
        {editing ? (
          <button className="text-sm font-semibold text-slate-500 dark:text-slate-400" type="button" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="type">
            Type
          </label>
          <select id="type" className="input mt-1" value={form.type} onChange={(e) => update('type', e.target.value)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="amount">
            Amount
          </label>
          <input
            id="amount"
            className="input mt-1"
            type="number"
            step="0.01"
            min="0.01"
            value={form.amount}
            onChange={(e) => update('amount', e.target.value)}
            required
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            className="input mt-1"
            value={form.category_id}
            onChange={(e) => update('category_id', e.target.value)}
            required
          >
            <option value="">Choose</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="date">
            Date
          </label>
          <input id="date" className="input mt-1" type="date" value={form.date} onChange={(e) => update('date', e.target.value)} required />
        </div>
      </div>

      <label className="label mt-3 block" htmlFor="note">
        Note
      </label>
      <textarea id="note" className="input mt-1 min-h-20" value={form.note} onChange={(e) => update('note', e.target.value)} />

      <button className="btn-primary mt-4 w-full">
        {editing ? <Save size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
        {editing ? 'Save changes' : 'Add transaction'}
      </button>
    </form>
  )
}
