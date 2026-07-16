import api from './client'
import type {
  Admin,
  DashboardStats,
  Folder,
  LinkFoto,
  LoginResponse,
  PublicDashboard,
  SearchResult,
} from '@/types'

export const authApi = {
  login: async (username: string, password: string) => {
    const { data } = await api.post<{ message: string; data: LoginResponse }>('/login', {
      username,
      password,
    })
    return data.data
  },
  logout: async () => {
    await api.post('/logout')
  },
  me: async () => {
    const { data } = await api.get<{ data: Admin }>('/me')
    return data.data
  },
}

export const dashboardApi = {
  getStats: async () => {
    const { data } = await api.get<{ data: DashboardStats }>('/dashboard')
    return data.data
  },
}

export const folderApi = {
  list: async (page = 1, perPage = 50) => {
    const { data } = await api.get('/folders', { params: { page, per_page: perPage } })
    const payload = data.data
    if (Array.isArray(payload)) return payload as Folder[]
    return (payload.data ?? payload) as Folder[]
  },
  get: async (id: number) => {
    const { data } = await api.get<{ data: Folder }>(`/folders/${id}`)
    return data.data
  },
  create: async (payload: { nama_folder: string; deskripsi?: string }) => {
    const { data } = await api.post<{ data: Folder }>('/folders', payload)
    return data.data
  },
  update: async (id: number, payload: { nama_folder: string; deskripsi?: string }) => {
    const { data } = await api.put<{ data: Folder }>(`/folders/${id}`, payload)
    return data.data
  },
  remove: async (id: number) => {
    await api.delete(`/folders/${id}`)
  },
  links: async (id: number) => {
    const { data } = await api.get<{ data: LinkFoto[] }>(`/folders/${id}/links`)
    return data.data
  },
}

export const linkApi = {
  list: async (page = 1, perPage = 50, folderId?: number) => {
    const { data } = await api.get('/links', {
      params: { page, per_page: perPage, folder_id: folderId },
    })
    const payload = data.data
    if (Array.isArray(payload)) return payload as LinkFoto[]
    return (payload.data ?? payload) as LinkFoto[]
  },
  get: async (id: number) => {
    const { data } = await api.get<{ data: LinkFoto }>(`/links/${id}`)
    return data.data
  },
  create: async (payload: { folder_id: number; nama_link: string; url_drive: string }) => {
    const { data } = await api.post<{ data: LinkFoto }>('/links', payload)
    return data.data
  },
  update: async (
    id: number,
    payload: { folder_id?: number; nama_link: string; url_drive: string },
  ) => {
    const { data } = await api.put<{ data: LinkFoto }>(`/links/${id}`, payload)
    return data.data
  },
  remove: async (id: number) => {
    await api.delete(`/links/${id}`)
  },
}

export const searchApi = {
  search: async (q: string) => {
    const { data } = await api.get<{ data: SearchResult }>('/search', { params: { q } })
    return data.data
  },
}

export const publicApi = {
  dashboard: async () => {
    const { data } = await api.get<{ data: PublicDashboard }>('/public/dashboard')
    return data.data
  },
  folders: async () => {
    const { data } = await api.get<{ data: Folder[] }>('/public/folders')
    return data.data
  },
  folder: async (id: number) => {
    const { data } = await api.get<{ data: Folder }>(`/public/folders/${id}`)
    return data.data
  },
  search: async (q: string) => {
    const { data } = await api.get<{ data: SearchResult }>('/public/search', { params: { q } })
    return data.data
  },
}
