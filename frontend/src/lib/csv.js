export function exportTransactionsCsv(transactions) {
  const header = ['date', 'type', 'category', 'amount', 'note']
  const rows = transactions.map((transaction) => [
    transaction.date,
    transaction.type,
    transaction.category?.name || '',
    transaction.amount,
    transaction.note || '',
  ])
  const csv = [header, ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    .join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
