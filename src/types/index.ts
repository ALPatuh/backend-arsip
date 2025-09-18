// Data models for the application

export interface User {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface ArchiveItem {
  id: string
  title: string
  description: string
  category: string
  tags: string[]
  file_url: string
  file_metadata: {
    name: string
    size: number
    type: string
  }
  created_by: string
  created_at: string
  updated_at: string
}

export interface FileMetadata {
  id: string
  original_name: string
  stored_name: string
  size: number
  mime_type: string
  archive_item_id: string
  created_at: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface SearchParams {
  query?: string
  category?: string
  tags?: string[]
  created_after?: string
  created_before?: string
  limit?: number
  offset?: number
}