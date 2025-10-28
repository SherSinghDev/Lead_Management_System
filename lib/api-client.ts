export async function apiCall(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(endpoint, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "API request failed")
  }

  return response.json()
}

export const leadsApi = {
  getAll: (filters?: { status?: string; source?: string }) => {
    const params = new URLSearchParams()
    if (filters?.status) params.append("status", filters.status)
    if (filters?.source) params.append("source", filters.source)
    return apiCall(`/api/leads?${params.toString()}`)
  },
  getById: (id: string) => apiCall(`/api/leads/${id}`),
  create: (data: any) => apiCall("/api/leads", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: any) =>
    apiCall(`/api/leads/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) => apiCall(`/api/leads/${id}`, { method: "DELETE" }),
  getStats: () => apiCall("/api/leads/stats"),
}

export const authApi = {
  login: (email: string, password: string) =>
    apiCall("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  register: (email: string, password: string, name: string) =>
    apiCall("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    }),
  logout: () => apiCall("/api/auth/logout", { method: "POST" }),
}
