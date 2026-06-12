import { create } from 'zustand'
import { api } from '../lib/api'
import { cacheGet, cacheSet } from '../lib/idb'

const emptySummary = { income: 0, expenses: 0, balance: 0, by_category: [] }

export const useBudgetStore = create((set, get) => ({
  categories: [],
  transactions: [],
  summary: emptySummary,
  loading: false,
  offline: false,
  error: '',
  loadAll: async (token, month) => {
    set({ loading: true, error: '', offline: false })
    const cacheKey = `snapshot:${month}`
    try {
      const [categories, transactions, summary] = await Promise.all([
        api.categories(token),
        api.transactions(token, { month }),
        api.summary(token, month),
      ])
      const snapshot = { categories, transactions, summary }
      await cacheSet(cacheKey, snapshot)
      set(snapshot)
    } catch (error) {
      const cached = await cacheGet(cacheKey)
      if (cached) {
        set({ ...cached, offline: true, error: 'Showing cached data.' })
      } else {
        set({ error: error.message })
      }
    } finally {
      set({ loading: false })
    }
  },
  createCategory: async (token, body) => {
    const category = await api.createCategory(token, body)
    set({ categories: [...get().categories, category] })
  },
  createTransaction: async (token, body, month) => {
    await api.createTransaction(token, body)
    await get().loadAll(token, month)
  },
  updateTransaction: async (token, id, body, month) => {
    await api.updateTransaction(token, id, body)
    await get().loadAll(token, month)
  },
  deleteTransaction: async (token, id, month) => {
    await api.deleteTransaction(token, id)
    await get().loadAll(token, month)
  },
}))
