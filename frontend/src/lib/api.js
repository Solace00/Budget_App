const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

async function request(path, { token, method = 'GET', body } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    let message = 'Request failed'
    try {
      const payload = await response.json()
      message = payload.detail || message
    } catch {
      message = response.statusText || message
    }
    throw new ApiError(message, response.status)
  }

  if (response.status === 204) return null
  return response.json()
}

export const api = {
  register: (body) => request('/auth/register', { method: 'POST', body }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  me: (token) => request('/auth/me', { token }),
  categories: (token) => request('/categories', { token }),
  createCategory: (token, body) => request('/categories', { token, method: 'POST', body }),
  transactions: (token, filters = {}) => {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    return request(`/transactions${params.toString() ? `?${params}` : ''}`, { token })
  },
  createTransaction: (token, body) => request('/transactions', { token, method: 'POST', body }),
  updateTransaction: (token, id, body) => request(`/transactions/${id}`, { token, method: 'PUT', body }),
  deleteTransaction: (token, id) => request(`/transactions/${id}`, { token, method: 'DELETE' }),
  summary: (token, month) => request(`/summary?month=${month}`, { token }),
}
