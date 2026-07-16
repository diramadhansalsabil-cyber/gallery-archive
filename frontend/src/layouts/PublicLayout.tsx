import { useState, type ReactNode } from 'react'
import { FolderOpen, Images, Menu, X } from 'lucide-react'

interface PublicLayoutProps {
  children: ReactNode
  title?: string
  eyebrow?: string
}

export function PublicLayout({
  children,
  title = 'Folder',
  eyebrow = 'Library',
}: PublicLayoutProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col bg-ink text-pearl transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 px-6 py-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            Akses karyawan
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
          <div className="flex items-center gap-3 border-l-2 border-gold bg-white/5 px-3.5 py-2.5 text-sm font-medium text-gold-light">
            <FolderOpen size={17} />
            Folder
          </div>
          <p className="mt-6 px-3.5 text-[11px] leading-relaxed text-white/35">
            Pilih folder, lalu buka tautan Google Drive untuk melihat atau mengunduh foto.
          </p>
        </nav>

        <div className="border-t border-white/10 p-5">
          <div className="flex items-center gap-3 text-white/40">
            <Images size={16} />
            <span className="text-[11px] uppercase tracking-[0.14em]">Tanpa login</span>
          </div>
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
              {eyebrow}
            </p>
            <h1 className="font-display text-lg font-semibold leading-tight text-ink lg:text-xl">
              {title}
            </h1>
          </div>
        </header>
        <main className="p-5 lg:p-10">{children}</main>
      </div>
    </div>
  )
}
