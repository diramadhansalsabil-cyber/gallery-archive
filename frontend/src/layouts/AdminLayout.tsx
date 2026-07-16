import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Menu,
  QrCode,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/folders', label: 'Folder', icon: FolderOpen },
  { to: '/admin/qr-code', label: 'Generate QR Code', icon: QrCode },
]

export function AdminLayout() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 border-l-2 px-3.5 py-2.5 text-sm font-medium transition duration-300 ${
      isActive
        ? 'border-gold bg-white/5 text-gold-light'
        : 'border-transparent text-white/55 hover:bg-white/5 hover:text-white'
    }`

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col bg-ink text-pearl transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 px-6 py-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            Admin console
          </p>
          <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
            Gallery Archive
          </p>
          <button
            type="button"
            className="absolute right-4 top-5 rounded-md p-1.5 text-white/50 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 px-3 py-5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={navClass}
              onClick={() => setOpen(false)}
            >
              <item.icon size={17} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <p className="mb-2 truncate px-2 text-[11px] uppercase tracking-[0.14em] text-white/35">
            {admin?.username}
          </p>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full items-center gap-3 px-3.5 py-2.5 text-sm font-medium text-red-300 transition hover:bg-white/5 hover:text-red-200"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {open && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-ink/50 backdrop-blur-sm lg:hidden"
          aria-label="Tutup menu"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-platinum/80 bg-pearl/85 px-4 backdrop-blur-md lg:px-10">
          <button
            type="button"
            className="rounded-md p-2 text-ink/60 hover:bg-white lg:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/35">
              Manajemen
            </p>
            <h1 className="font-display text-lg font-semibold leading-tight text-ink lg:text-xl">
              Gallery Archive
            </h1>
          </div>
        </header>
        <main className="p-5 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
