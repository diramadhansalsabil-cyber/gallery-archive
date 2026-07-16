export interface Admin {
  id: number
  username: string
  created_at?: string
  updated_at?: string
}

export interface Folder {
  id: number
  nama_folder: string
  deskripsi: string | null
  links_count?: number
  links?: LinkFoto[]
  created_at?: string
  updated_at?: string
}

export interface LinkFoto {
  id: number
  folder_id: number
  nama_link: string
  url_drive: string
  folder?: Folder
  created_at?: string
  updated_at?: string
}

export interface DashboardStats {
  total_folders: number
  total_links: number
}

export interface PublicDashboard {
  total_folders: number
  total_links: number
  folders: Folder[]
}

export interface SearchResult {
  query: string
  folders: Folder[]
  links: LinkFoto[]
}

export interface PaginatedMeta {
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

export interface LoginResponse {
  admin: Admin
  token: string
  token_type: string
}
