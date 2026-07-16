import { useEffect, useState } from 'react'
import { FolderOpen, Link2, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { dashboardApi } from '@/api/services'
import type { DashboardStats } from '@/types'
import { StatSkeleton } from '@/components/ui/Skeleton'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const data = await dashboardApi.getStats()
        setStats(data)
      } catch {
        setError('Gagal memuat statistik dashboard.')
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [])

  if (loading) return <StatSkeleton />

  if (error) {
    return (
      <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
    )
  }

  return (
    <div className="space-y-10 animate-fade-up">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Overview</p>
        <h2 className="heading-lux mt-2 text-3xl sm:text-4xl">Dashboard</h2>
        <p className="mt-2 text-sm text-ink/50">Ringkasan folder dan tautan Google Drive.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-platinum bg-white/80 p-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                Total Folder
              </p>
              <p className="mt-3 font-display text-5xl font-semibold text-ink">
                {stats?.total_folders ?? 0}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center border border-platinum text-brand-700">
              <FolderOpen size={20} />
            </div>
          </div>
        </div>
        <div className="border border-platinum bg-white/80 p-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                Total Link Foto
              </p>
              <p className="mt-3 font-display text-5xl font-semibold text-ink">
                {stats?.total_links ?? 0}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center border border-platinum text-gold">
              <Link2 size={20} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { to: '/admin/folders', label: 'Kelola Folder & Link' },
          { to: '/admin/qr-code', label: 'Generate QR Code' },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex items-center justify-between border border-platinum bg-white/70 px-5 py-4 text-sm font-medium text-ink transition duration-300 hover:border-ink hover:bg-ink hover:text-pearl"
          >
            {item.label}
            <ArrowUpRight
              size={16}
              className="text-ink/30 transition group-hover:text-gold-light"
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
