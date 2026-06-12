import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { currency } from '../lib/format'

export default function Charts({ summary }) {
  const barData = [
    { name: 'Income', value: Number(summary.income || 0), fill: '#16a34a' },
    { name: 'Expenses', value: Number(summary.expenses || 0), fill: '#e11d48' },
  ]
  const pieData = summary.by_category.map((item) => ({
    ...item,
    total: Number(item.total),
  }))

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="panel p-4">
        <h2 className="text-base font-bold text-slate-950 dark:text-slate-50">Income vs expenses</h2>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
              <YAxis hide />
              <Tooltip formatter={(value) => currency(value)} contentStyle={{ borderRadius: 6, borderColor: '#334155' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {barData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel p-4">
        <h2 className="text-base font-bold text-slate-950 dark:text-slate-50">Spending by category</h2>
        <div className="mt-4 h-56">
          {pieData.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="total" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {pieData.map((entry) => (
                    <Cell key={entry.category_id} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => currency(value)} contentStyle={{ borderRadius: 6, borderColor: '#334155' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center rounded-md bg-slate-50 text-sm text-slate-500 dark:bg-slate-950 dark:text-slate-400">No expense data yet.</div>
          )}
        </div>
      </section>
    </div>
  )
}
