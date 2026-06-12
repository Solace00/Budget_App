import { create } from 'zustand'
import { api } from '../lib/api'

const TOKEN_KEY = 'budgetting-token'

export const useAuthStore = create((set, get) => ({
  token: localStorage.getItem(TOKEN_KEY),
  user: null,
  loading: false,
  error: '',
  isAuthenticated: () => Boolean(get().token),
  setToken: (token) => {
    localStorage.setItem(TOKEN_KEY, token)
    set({ token, error: '' })
  },
  logout: () => {
    localStorage.removeItem(TOKEN_KEY)
    set({ token: null, user: null })
  },
  register: async (email, password) => {
    set({ loading: true, error: '' })
    try {
      const result = await api.register({ email, password })
      get().setToken(result.access_token)
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },
  login: async (email, password) => {
    set({ loading: true, error: '' })
    try {
      const result = await api.login({ email, password })
      get().setToken(result.access_token)
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },
  loadMe: async () => {
    const { token } = get()
    if (!token) return
    try {
      const user = await api.me(token)
      set({ user })
    } catch {
      get().logout()
    }
  },
}))
