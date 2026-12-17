const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

interface RequestConfig extends RequestInit {
  token?: string
}

export class ApiError extends Error {
  status: number
  fields?: Record<string, string>

  constructor(message: string, status: number, fields?: Record<string, string>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

async function parseError(response: Response, fallback: string): Promise<never> {
  const data = await response.json().catch(() => null) as
    | { message?: string; error?: string; errors?: Array<{ field?: string; message?: string }> }
    | null

  const fields: Record<string, string> = {}
  if (Array.isArray(data?.errors)) {
    for (const err of data.errors) {
      if (err?.field && err?.message) fields[err.field] = err.message
    }
  }

  const message =
    (Object.keys(fields).length > 0 ? 'Please fix the highlighted fields.' : null) ||
    data?.message ||
    data?.error ||
    fallback

  throw new ApiError(message, response.status, Object.keys(fields).length > 0 ? fields : undefined)
}

async function request<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
  const { token, ...options } = config

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    await parseError(response, `HTTP ${response.status}`)
  }

  return response.json()
}

export const api = {
  get: <T>(endpoint: string, token?: string) =>
    request<T>(endpoint, { method: 'GET', token }),

  post: <T>(endpoint: string, data?: unknown, token?: string) =>
    request<T>(endpoint, { method: 'POST', body: JSON.stringify(data), token }),

  put: <T>(endpoint: string, data?: unknown, token?: string) =>
    request<T>(endpoint, { method: 'PUT', body: JSON.stringify(data), token }),

  patch: <T>(endpoint: string, data?: unknown, token?: string) =>
    request<T>(endpoint, { method: 'PATCH', body: JSON.stringify(data), token }),

  delete: <T>(endpoint: string, token?: string) =>
    request<T>(endpoint, { method: 'DELETE', token }),

  download: (endpoint: string, data: unknown, token?: string, filename?: string) => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    if (token) headers['Authorization'] = `Bearer ${token}`

    return fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    }).then(async (res) => {
      if (!res.ok) {
        await parseError(res, 'Export failed')
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename || 'download'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    })
  },

  upload: <T>(endpoint: string, formData: FormData, token?: string) => {
    const headers: Record<string, string> = {}
    if (token) headers['Authorization'] = `Bearer ${token}`

    return fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: formData,
    }).then(async (res) => {
      if (!res.ok) {
        await parseError(res, 'Upload failed')
      }
      return res.json() as Promise<T>
    })
  },
}
