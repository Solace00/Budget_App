import { Download, Pencil, Trash2 } from 'lucide-react'
import { exportTransactionsCsv } from '../lib/csv'
import { currency } from '../lib/format'

export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <section className="panel overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 p-4 dark:border-slate-800">
        <h2 className="text-base font-bold text-slate-950 dark:text-slate-50">Transactions</h2>
        <button className="btn-secondary px-3" type="button" onClick={() => exportTransactionsCsv(transactions)} title="Export CSV">
          <Download size={18} aria-hidden="true" />
          <span className="hidden sm:inline">CSV</span>
        </button>
      </div>
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {transactions.length ? (
          transactions.map((transaction) => (
            <article key={transaction.id} className="flex items-center gap-3 p-4">
              <span
                className="size-3 shrink-0 rounded-full"
                style={{ backgroundColor: transaction.category?.color || '#64748b' }}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-950 dark:text-slate-50">
                  {transaction.category?.name || 'Uncategorized'} {transaction.note ? <span className="font-normal text-slate-500 dark:text-slate-400">- {transaction.note}</span> : null}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{transaction.date}</p>
              </div>
              <p className={`text-sm font-bold ${transaction.type === 'income' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
                {transaction.type === 'income' ? '+' : '-'}{currency(transaction.amount)}
              </p>
              <button className="rounded-md p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800" type="button" onClick={() => onEdit(transaction)} title="Edit">
                <Pencil size={16} aria-hidden="true" />
              </button>
              <button className="rounded-md p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-950/40" type="button" onClick={() => onDelete(transaction.id)} title="Delete">
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </article>
          ))
        ) : (
          <p className="p-4 text-sm text-slate-500 dark:text-slate-400">No transactions for this month.</p>
        )}
      </div>
    </section>
  )
}
