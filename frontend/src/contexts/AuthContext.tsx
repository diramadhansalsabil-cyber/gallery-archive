import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { authApi } from '@/api/services'
import type { Admin } from '@/types'

interface AuthContextValue {
  admin: Admin | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const TOKEN_KEY = 'gallery_archive_token'
const ADMIN_KEY = 'gallery_archive_admin'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(() => {
    const raw = localStorage.getItem(ADMIN_KEY)
    return raw ? (JSON.parse(raw) as Admin) : null
  })
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY))
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setIsLoading(false)
        return
      }
      try {
        const me = await authApi.me()
        setAdmin(me)
        localStorage.setItem(ADMIN_KEY, JSON.stringify(me))
      } catch {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(ADMIN_KEY)
        setToken(null)
        setAdmin(null)
      } finally {
        setIsLoading(false)
      }
    }
    void bootstrap()
  }, [token])

  const login = useCallback(async (username: string, password: string) => {
    const result = await authApi.login(username, password)
    localStorage.setItem(TOKEN_KEY, result.token)
    localStorage.setItem(ADMIN_KEY, JSON.stringify(result.admin))
    setToken(result.token)
    setAdmin(result.admin)
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // ignore network errors on logout
    } finally {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(ADMIN_KEY)
      setToken(null)
      setAdmin(null)
    }
  }, [])

  const value = useMemo(
    () => ({
      admin,
      token,
      isAuthenticated: Boolean(token && admin),
      isLoading,
      login,
      logout,
    }),
    [admin, token, isLoading, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
