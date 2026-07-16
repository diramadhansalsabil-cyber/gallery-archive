import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Lock, User } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Skeleton } from '@/components/ui/Skeleton'

export default function LoginPage() {
  const { login, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <Skeleton className="h-80 w-full max-w-md" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(username, password)
      navigate('/admin')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const msg =
          err.response?.data?.errors?.username?.[0] ||
          err.response?.data?.message ||
          'Login gagal. Periksa username dan password.'
        setError(msg)
      } else {
        setError('Login gagal. Periksa koneksi API.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="lux-grain relative hidden overflow-hidden bg-ink lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(160deg, rgba(10,22,40,0.94) 0%, rgba(22,58,108,0.82) 55%, rgba(10,22,40,0.95) 100%),
              url('https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1600&q=80')
            `,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            Akses terbatas
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-tight text-white xl:text-6xl">
            Gallery
            <br />
            Archive
          </h1>
          <div className="mt-6 h-px w-14 bg-gradient-to-r from-gold to-transparent" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
            Panel pengelolaan folder dan tautan Google Drive untuk dokumentasi foto institusi.
          </p>
        </div>
        <p className="relative text-[11px] uppercase tracking-[0.18em] text-white/35">
          Confidential · Admin only
        </p>
      </aside>

      <div className="flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-10 lg:hidden">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Admin</p>
            <h1 className="heading-lux mt-2 text-4xl">Gallery Archive</h1>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">
            Masuk ke panel
          </p>
          <h2 className="heading-lux mt-2 text-3xl sm:text-4xl">Selamat datang</h2>
          <p className="mt-2 text-sm text-ink/50">Gunakan kredensial admin untuk melanjutkan.</p>

          <form onSubmit={(e) => void handleSubmit(e)} className="mt-10 space-y-5">
            {error && (
              <div className="border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                {error}
              </div>
            )}
            <div className="relative">
              <User
                size={15}
                className="pointer-events-none absolute left-3.5 top-[42px] text-ink/35"
              />
              <Input
                label="Username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10"
                placeholder="admin"
                autoComplete="username"
                required
              />
            </div>
            <div className="relative">
              <Lock
                size={15}
                className="pointer-events-none absolute left-3.5 top-[42px] text-ink/35"
              />
              <Input
                label="Password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </div>
            <Button type="submit" className="mt-2 w-full py-3" disabled={submitting}>
              {submitting ? 'Memproses…' : 'Masuk'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
