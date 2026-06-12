import { useState } from 'react'
import { Tag } from 'lucide-react'

export default function CategoryForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('#0f766e')

  async function handleSubmit(event) {
    event.preventDefault()
    await onSubmit({ name, color, icon: 'tag' })
    setName('')
  }

  return (
    <form className="panel p-4" onSubmit={handleSubmit}>
      <h2 className="mb-4 text-base font-bold text-slate-950 dark:text-slate-50">Add category</h2>
      <label className="label" htmlFor="category-name">
        Name
      </label>
      <input id="category-name" className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} required />
      <label className="label mt-3 block" htmlFor="category-color">
        Color
      </label>
      <div className="mt-1 flex gap-2">
        <input
          id="category-color"
          className="h-10 w-14 rounded-md border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-950"
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <button className="btn-secondary flex-1">
          <Tag size={18} aria-hidden="true" />
          Add
        </button>
      </div>
    </form>
  )
}
