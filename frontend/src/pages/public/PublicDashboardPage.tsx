import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { publicApi } from '@/api/services'
import type { Folder, LinkFoto, SearchResult } from '@/types'
import { SearchInput } from '@/components/ui/SearchInput'
import { FolderSkeleton } from '@/components/ui/Skeleton'
import { useDebounce } from '@/hooks/useDebounce'
import { PublicLayout } from '@/layouts/PublicLayout'

export default function PublicDashboardPage() {
  const [folders, setFolders] = useState<Folder[]>([])
  const [selected, setSelected] = useState<Folder | null>(null)
  const [links, setLinks] = useState<LinkFoto[]>([])
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search)
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [detailLoading, setDetailLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const data = await publicApi.dashboard()
        setFolders(data.folders)
      } catch {
        setError('Gagal memuat data. Pastikan API berjalan.')
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [])

  useEffect(() => {
    const runSearch = async () => {
      if (!debouncedSearch.trim()) {
        setSearchResult(null)
        return
      }
      try {
        const result = await publicApi.search(debouncedSearch)
        setSearchResult(result)
      } catch {
        setSearchResult(null)
      }
    }
    void runSearch()
  }, [debouncedSearch])

  const openFolder = async (folder: Folder) => {
    setDetailLoading(true)
    setSelected(folder)
    setSearch('')
    setSearchResult(null)
    try {
      const detail = await publicApi.folder(folder.id)
      setSelected(detail)
      setLinks(detail.links ?? [])
    } catch {
      setLinks([])
    } finally {
      setDetailLoading(false)
    }
  }

  const isSearching = Boolean(debouncedSearch.trim() && searchResult)
  const headerTitle = selected ? selected.nama_folder : 'Gallery Archive'
  const headerEyebrow = selected ? 'Folder' : 'Manajemen'

  return (
    <PublicLayout title={headerTitle} eyebrow={headerEyebrow}>
      <div className="space-y-8 animate-fade-up">
        {selected ? (
          <>
            <div>
              <button
                type="button"
                onClick={() => {
                  setSelected(null)
                  setLinks([])
                }}
                className="mb-6 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-600 transition hover:text-ink"
              >
                <ChevronLeft size={14} />
                Kembali ke daftar folder
              </button>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Folder
              </p>
              <h2 className="heading-lux mt-2 text-3xl sm:text-4xl">{selected.nama_folder}</h2>
              {selected.deskripsi && (
                <p className="mt-2 max-w-2xl text-sm text-ink/50">{selected.deskripsi}</p>
              )}
              <p className="mt-2 text-sm text-ink/45">
                Buka tautan Google Drive untuk melihat atau mengunduh foto.
              </p>
            </div>

            {detailLoading ? (
              <FolderSkeleton />
            ) : links.length === 0 ? (
              <EmptyNote text="Belum ada link di folder ini." />
            ) : (
              <LinkTable links={links} />
            )}
          </>
        ) : (
          <>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Library
              </p>
              <h2 className="heading-lux mt-2 text-3xl sm:text-4xl">Folder</h2>
              <p className="mt-2 text-sm text-ink/50">
                Buka folder untuk melihat link Google Drive di dalamnya.
              </p>
            </div>

            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Cari nama folder atau link…"
            />

            {error && (
              <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {loading ? (
              <FolderSkeleton />
            ) : isSearching ? (
              <div className="space-y-10">
                <div>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                    Hasil folder
                  </p>
                  {searchResult!.folders.length === 0 ? (
                    <EmptyNote text="Tidak ada folder yang cocok." />
                  ) : (
                    <FolderTable
                      folders={searchResult!.folders}
                      onOpen={(folder) => void openFolder(folder)}
                    />
                  )}
                </div>
                <div>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                    Hasil link
                  </p>
                  {searchResult!.links.length === 0 ? (
                    <EmptyNote text="Tidak ada link yang cocok." />
                  ) : (
                    <LinkTable links={searchResult!.links} showFolder />
                  )}
                </div>
              </div>
            ) : folders.length === 0 ? (
              <EmptyNote text="Belum ada folder tersedia." />
            ) : (
              <FolderTable folders={folders} onOpen={(folder) => void openFolder(folder)} />
            )}
          </>
        )}
      </div>
    </PublicLayout>
  )
}

function EmptyNote({ text }: { text: string }) {
  return (
    <div className="border border-dashed border-platinum bg-white/60 px-6 py-12 text-center text-sm text-ink/45">
      {text}
    </div>
  )
}

function FolderTable({
  folders,
  onOpen,
}: {
  folders: Folder[]
  onOpen: (folder: Folder) => void
}) {
  return (
    <div className="overflow-hidden border border-platinum bg-white/80">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-platinum bg-pearl/80 text-[11px] uppercase tracking-[0.14em] text-ink/45">
          <tr>
            <th className="px-4 py-3.5 font-semibold">Nama Folder</th>
            <th className="hidden px-4 py-3.5 font-semibold md:table-cell">Deskripsi</th>
            <th className="px-4 py-3.5 font-semibold">Link</th>
            <th className="px-4 py-3.5 font-semibold text-right">Buka</th>
          </tr>
        </thead>
        <tbody>
          {folders.map((folder) => (
            <tr
              key={folder.id}
              className="group cursor-pointer border-b border-platinum/70 transition last:border-0 hover:bg-brand-50/40"
              onClick={() => onOpen(folder)}
            >
              <td className="px-4 py-3.5 font-medium text-ink">{folder.nama_folder}</td>
              <td className="hidden max-w-xs truncate px-4 py-3.5 text-ink/50 md:table-cell">
                {folder.deskripsi || '—'}
              </td>
              <td className="px-4 py-3.5 text-ink/60">{folder.links_count ?? 0}</td>
              <td className="px-4 py-3.5">
                <div className="flex justify-end">
                  <ChevronRight
                    size={16}
                    className="text-ink/25 transition group-hover:text-brand-700"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function LinkTable({ links, showFolder = false }: { links: LinkFoto[]; showFolder?: boolean }) {
  return (
    <div className="overflow-hidden border border-platinum bg-white/80">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-platinum bg-pearl/80 text-[11px] uppercase tracking-[0.14em] text-ink/45">
          <tr>
            <th className="px-4 py-3.5 font-semibold">Nama Link</th>
            {showFolder && (
              <th className="hidden px-4 py-3.5 font-semibold md:table-cell">Folder</th>
            )}
            <th className="hidden px-4 py-3.5 font-semibold lg:table-cell">URL Drive</th>
            <th className="px-4 py-3.5 font-semibold text-right">Buka</th>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <tr key={link.id} className="border-b border-platinum/70 last:border-0 hover:bg-brand-50/40">
              <td className="px-4 py-3.5 font-medium text-ink">{link.nama_link}</td>
              {showFolder && (
                <td className="hidden px-4 py-3.5 text-ink/50 md:table-cell">
                  {link.folder?.nama_folder ?? '—'}
                </td>
              )}
              <td className="hidden max-w-md truncate px-4 py-3.5 text-brand-700 lg:table-cell">
                {link.url_drive}
              </td>
              <td className="px-4 py-3.5">
                <div className="flex justify-end">
                  <a
                    href={link.url_drive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 p-2 text-ink/40 transition hover:bg-pearl hover:text-brand-700"
                    title="Buka Google Drive"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
