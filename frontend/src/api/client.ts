const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000/api/v1'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(detail || `Request failed (${response.status})`)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export type HealthResponse = {
  status: string
  service: string
  version: string
}

export type Project = {
  id: string
  name: string
  description: string | null
  status: string
  owner_id: string | null
  created_at: string
  updated_at: string
}

export const api = {
  health: () => request<HealthResponse>('/health'),
  listProjects: () => request<Project[]>('/projects'),
  createProject: (payload: { name: string; description?: string }) =>
    request<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}
