import { useCallback, useEffect, useState, type FormEvent, type MouseEvent } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import axios from 'axios'
import { folderApi, linkApi } from '@/api/services'
import type { Folder, LinkFoto } from '@/types'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Modal } from '@/components/ui/Modal'
import { FolderSkeleton } from '@/components/ui/Skeleton'
import { SearchInput } from '@/components/ui/SearchInput'
import { useDebounce } from '@/hooks/useDebounce'

export default function FoldersPage() {
  const [folders, setFolders] = useState<Folder[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search)

  const [selected, setSelected] = useState<Folder | null>(null)
  const [links, setLinks] = useState<LinkFoto[]>([])
  const [detailLoading, setDetailLoading] = useState(false)
  const [linkSearch, setLinkSearch] = useState('')
  const debouncedLinkSearch = useDebounce(linkSearch)

  const [folderModalOpen, setFolderModalOpen] = useState(false)
  const [editingFolder, setEditingFolder] = useState<Folder | null>(null)
  const [namaFolder, setNamaFolder] = useState('')
  const [deskripsi, setDeskripsi] = useState('')
  const [folderErrors, setFolderErrors] = useState<Record<string, string>>({})
  const [savingFolder, setSavingFolder] = useState(false)

  const [linkModalOpen, setLinkModalOpen] = useState(false)
  const [editingLink, setEditingLink] = useState<LinkFoto | null>(null)
  const [namaLink, setNamaLink] = useState('')
  const [urlDrive, setUrlDrive] = useState('')
  const [linkErrors, setLinkErrors] = useState<Record<string, string>>({})
  const [savingLink, setSavingLink] = useState(false)

  const loadFolders = useCallback(async () => {
    setLoading(true)
    try {
      const data = await folderApi.list()
      setFolders(Array.isArray(data) ? data : [])
    } catch {
      setFolders([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadFolders()
  }, [loadFolders])

  const openFolderDetail = async (folder: Folder) => {
    setSelected(folder)
    setLinkSearch('')
    setDetailLoading(true)
    try {
      const detail = await folderApi.get(folder.id)
      setSelected(detail)
      setLinks(detail.links ?? [])
    } catch {
      setLinks([])
    } finally {
      setDetailLoading(false)
    }
  }

  const refreshDetail = async (folderId: number) => {
    const detail = await folderApi.get(folderId)
    setSelected(detail)
    setLinks(detail.links ?? [])
    await loadFolders()
  }

  const filteredFolders = folders.filter((f) => {
    const q = debouncedSearch.toLowerCase()
    if (!q) return true
    return (
      f.nama_folder.toLowerCase().includes(q) ||
      (f.deskripsi?.toLowerCase().includes(q) ?? false)
    )
  })

  const filteredLinks = links.filter((link) => {
    const q = debouncedLinkSearch.toLowerCase()
    if (!q) return true
    return (
      link.nama_link.toLowerCase().includes(q) ||
      link.url_drive.toLowerCase().includes(q)
    )
  })

  const openCreateFolder = () => {
    setEditingFolder(null)
    setNamaFolder('')
    setDeskripsi('')
    setFolderErrors({})
    setFolderModalOpen(true)
  }

  const openEditFolder = (folder: Folder, e?: MouseEvent) => {
    e?.stopPropagation()
    setEditingFolder(folder)
    setNamaFolder(folder.nama_folder)
    setDeskripsi(folder.deskripsi ?? '')
    setFolderErrors({})
    setFolderModalOpen(true)
  }

  const handleFolderSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSavingFolder(true)
    setFolderErrors({})
    try {
      if (editingFolder) {
        const updated = await folderApi.update(editingFolder.id, {
          nama_folder: namaFolder,
          deskripsi,
        })
        if (selected?.id === editingFolder.id) {
          setSelected({ ...selected, ...updated })
        }
      } else {
        await folderApi.create({ nama_folder: namaFolder, deskripsi })
      }
      setFolderModalOpen(false)
      await loadFolders()
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.errors) {
        const mapped: Record<string, string> = {}
        Object.entries(err.response.data.errors as Record<string, string[]>).forEach(
          ([key, msgs]) => {
            mapped[key] = msgs[0]
          },
        )
        setFolderErrors(mapped)
      }
    } finally {
      setSavingFolder(false)
    }
  }

  const handleDeleteFolder = async (folder: Folder, e?: MouseEvent) => {
    e?.stopPropagation()
    if (!window.confirm(`Hapus folder "${folder.nama_folder}" beserta semua link di dalamnya?`)) {
      return
    }
    await folderApi.remove(folder.id)
    if (selected?.id === folder.id) {
      setSelected(null)
      setLinks([])
    }
    await loadFolders()
  }

  const openCreateLink = () => {
    setEditingLink(null)
    setNamaLink('')
    setUrlDrive('')
    setLinkErrors({})
    setLinkModalOpen(true)
  }

  const openEditLink = (link: LinkFoto) => {
    setEditingLink(link)
    setNamaLink(link.nama_link)
    setUrlDrive(link.url_drive)
    setLinkErrors({})
    setLinkModalOpen(true)
  }

  const handleLinkSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!selected) return
    setSavingLink(true)
    setLinkErrors({})
    try {
      if (editingLink) {
        await linkApi.update(editingLink.id, {
          folder_id: selected.id,
          nama_link: namaLink,
          url_drive: urlDrive,
        })
      } else {
        await linkApi.create({
          folder_id: selected.id,
          nama_link: namaLink,
          url_drive: urlDrive,
        })
      }
      setLinkModalOpen(false)
      await refreshDetail(selected.id)
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.errors) {
        const mapped: Record<string, string> = {}
        Object.entries(err.response.data.errors as Record<string, string[]>).forEach(
          ([key, msgs]) => {
            mapped[key] = msgs[0]
          },
        )
        setLinkErrors(mapped)
      }
    } finally {
      setSavingLink(false)
    }
  }

  const handleDeleteLink = async (link: LinkFoto) => {
    if (!selected) return
    if (!window.confirm(`Hapus link "${link.nama_link}"?`)) return
    await linkApi.remove(link.id)
    await refreshDetail(selected.id)
  }

  if (selected) {
    return (
      <div className="space-y-8 animate-fade-up">
        <div>
          <button
            type="button"
            onClick={() => {
              setSelected(null)
              setLinks([])
              void loadFolders()
            }}
            className="mb-6 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-600 transition hover:text-ink"
          >
            <ChevronLeft size={14} />
            Kembali ke daftar folder
          </button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Folder
              </p>
              <h2 className="heading-lux mt-2 text-3xl sm:text-4xl">{selected.nama_folder}</h2>
              {selected.deskripsi && (
                <p className="mt-2 max-w-2xl text-sm text-ink/50">{selected.deskripsi}</p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => openEditFolder(selected)}>
                <Pencil size={16} />
                Edit Folder
              </Button>
              <Button onClick={openCreateLink}>
                <Plus size={16} />
                Tambah Link Drive
              </Button>
            </div>
          </div>
        </div>

        <SearchInput
          value={linkSearch}
          onChange={setLinkSearch}
          placeholder="Cari nama link atau URL di folder ini…"
        />

        {detailLoading ? (
          <FolderSkeleton />
        ) : filteredLinks.length === 0 ? (
          <div className="border border-dashed border-platinum bg-white/60 px-6 py-12 text-center">
            <p className="text-sm text-ink/45">Belum ada link Google Drive di folder ini.</p>
            <Button className="mt-5" onClick={openCreateLink}>
              <Plus size={16} />
              Tambah Link Drive
            </Button>
          </div>
        ) : (
          <div className="overflow-hidden border border-platinum bg-white/80">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-platinum bg-pearl/80 text-[11px] uppercase tracking-[0.14em] text-ink/45">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">Nama Link</th>
                  <th className="hidden px-4 py-3.5 font-semibold lg:table-cell">URL Drive</th>
                  <th className="px-4 py-3.5 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredLinks.map((link) => (
                  <tr key={link.id} className="border-b border-platinum/70 last:border-0">
                    <td className="px-4 py-3.5 font-medium text-ink">{link.nama_link}</td>
                    <td className="hidden max-w-md truncate px-4 py-3.5 text-brand-700 lg:table-cell">
                      <a
                        href={link.url_drive}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {link.url_drive}
                      </a>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-1">
                        <a
                          href={link.url_drive}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-ink/40 transition hover:bg-pearl hover:text-brand-700"
                          title="Buka Drive"
                        >
                          <ExternalLink size={16} />
                        </a>
                        <button
                          type="button"
                          onClick={() => openEditLink(link)}
                          className="p-2 text-ink/40 transition hover:bg-pearl hover:text-brand-700"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteLink(link)}
                          className="p-2 text-ink/40 transition hover:bg-red-50 hover:text-red-600"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <FolderModal
          open={folderModalOpen}
          editing={editingFolder}
          nama={namaFolder}
          deskripsi={deskripsi}
          errors={folderErrors}
          saving={savingFolder}
          onNama={setNamaFolder}
          onDeskripsi={setDeskripsi}
          onClose={() => setFolderModalOpen(false)}
          onSubmit={handleFolderSubmit}
        />

        <LinkModal
          open={linkModalOpen}
          editing={editingLink}
          nama={namaLink}
          url={urlDrive}
          errors={linkErrors}
          saving={savingLink}
          onNama={setNamaLink}
          onUrl={setUrlDrive}
          onClose={() => setLinkModalOpen(false)}
          onSubmit={handleLinkSubmit}
        />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Library</p>
          <h2 className="heading-lux mt-2 text-3xl sm:text-4xl">Folder</h2>
          <p className="mt-2 text-sm text-ink/50">
            Buka folder untuk mengelola link Google Drive di dalamnya.
          </p>
        </div>
        <Button onClick={openCreateFolder}>
          <Plus size={16} />
          Tambah Folder
        </Button>
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder="Cari nama folder…" />

      {loading ? (
        <FolderSkeleton />
      ) : filteredFolders.length === 0 ? (
        <div className="border border-dashed border-platinum bg-white/60 px-6 py-12 text-center text-sm text-ink/45">
          Belum ada folder.
        </div>
      ) : (
        <div className="overflow-hidden border border-platinum bg-white/80">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-platinum bg-pearl/80 text-[11px] uppercase tracking-[0.14em] text-ink/45">
              <tr>
                <th className="px-4 py-3.5 font-semibold">Nama Folder</th>
                <th className="hidden px-4 py-3.5 font-semibold md:table-cell">Deskripsi</th>
                <th className="px-4 py-3.5 font-semibold">Link</th>
                <th className="px-4 py-3.5 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredFolders.map((folder) => (
                <tr
                  key={folder.id}
                  className="group cursor-pointer border-b border-platinum/70 transition last:border-0 hover:bg-brand-50/40"
                  onClick={() => void openFolderDetail(folder)}
                >
                  <td className="px-4 py-3.5 font-medium text-ink">
                    <span className="inline-flex items-center gap-2">
                      {folder.nama_folder}
                      <ChevronRight
                        size={14}
                        className="text-ink/20 opacity-0 transition group-hover:opacity-100"
                      />
                    </span>
                  </td>
                  <td className="hidden max-w-xs truncate px-4 py-3.5 text-ink/50 md:table-cell">
                    {folder.deskripsi || '—'}
                  </td>
                  <td className="px-4 py-3.5 text-ink/60">{folder.links_count ?? 0}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={(e) => openEditFolder(folder, e)}
                        className="p-2 text-ink/40 transition hover:bg-pearl hover:text-brand-700"
                        title="Edit folder"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => void handleDeleteFolder(folder, e)}
                        className="p-2 text-ink/40 transition hover:bg-red-50 hover:text-red-600"
                        title="Hapus folder"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <FolderModal
        open={folderModalOpen}
        editing={editingFolder}
        nama={namaFolder}
        deskripsi={deskripsi}
        errors={folderErrors}
        saving={savingFolder}
        onNama={setNamaFolder}
        onDeskripsi={setDeskripsi}
        onClose={() => setFolderModalOpen(false)}
        onSubmit={handleFolderSubmit}
      />
    </div>
  )
}

function FolderModal({
  open,
  editing,
  nama,
  deskripsi,
  errors,
  saving,
  onNama,
  onDeskripsi,
  onClose,
  onSubmit,
}: {
  open: boolean
  editing: Folder | null
  nama: string
  deskripsi: string
  errors: Record<string, string>
  saving: boolean
  onNama: (v: string) => void
  onDeskripsi: (v: string) => void
  onClose: () => void
  onSubmit: (e: FormEvent) => void | Promise<void>
}) {
  return (
    <Modal
      open={open}
      title={editing ? 'Edit Folder' : 'Tambah Folder'}
      onClose={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={(e) => void onSubmit(e as unknown as FormEvent)} disabled={saving}>
            {saving ? 'Menyimpan…' : 'Simpan'}
          </Button>
        </div>
      }
    >
      <form onSubmit={(e) => void onSubmit(e)} className="space-y-4">
        <Input
          label="Nama Folder"
          value={nama}
          onChange={(e) => onNama(e.target.value)}
          error={errors.nama_folder}
          required
        />
        <Textarea
          label="Deskripsi"
          value={deskripsi}
          onChange={(e) => onDeskripsi(e.target.value)}
          error={errors.deskripsi}
        />
      </form>
    </Modal>
  )
}

function LinkModal({
  open,
  editing,
  nama,
  url,
  errors,
  saving,
  onNama,
  onUrl,
  onClose,
  onSubmit,
}: {
  open: boolean
  editing: LinkFoto | null
  nama: string
  url: string
  errors: Record<string, string>
  saving: boolean
  onNama: (v: string) => void
  onUrl: (v: string) => void
  onClose: () => void
  onSubmit: (e: FormEvent) => void | Promise<void>
}) {
  return (
    <Modal
      open={open}
      title={editing ? 'Edit Link Drive' : 'Tambah Link Drive'}
      onClose={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={(e) => void onSubmit(e as unknown as FormEvent)} disabled={saving}>
            {saving ? 'Menyimpan…' : 'Simpan'}
          </Button>
        </div>
      }
    >
      <form onSubmit={(e) => void onSubmit(e)} className="space-y-4">
        <Input
          label="Nama Link"
          value={nama}
          onChange={(e) => onNama(e.target.value)}
          error={errors.nama_link}
          placeholder="Contoh: Foto Hari Pertama"
          required
        />
        <Input
          label="URL Google Drive"
          value={url}
          onChange={(e) => onUrl(e.target.value)}
          error={errors.url_drive}
          placeholder="https://drive.google.com/..."
          required
        />
      </form>
    </Modal>
  )
}
