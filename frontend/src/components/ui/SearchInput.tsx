import { Search } from 'lucide-react'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  variant?: 'hero' | 'light'
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Cari folder atau nama link…',
  variant = 'light',
}: SearchInputProps) {
  const isHero = variant === 'hero'

  return (
    <div className="group relative">
      <Search
        size={18}
        className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition ${
          isHero
            ? 'text-white/40 group-focus-within:text-gold-light'
            : 'text-ink/35 group-focus-within:text-brand-600'
        }`}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={
          isHero
            ? 'w-full rounded-md border border-white/20 bg-white/10 py-4 pl-12 pr-4 text-sm text-white outline-none backdrop-blur-md transition duration-300 placeholder:text-white/45 focus:border-gold-light/50 focus:bg-white/15 focus:ring-1 focus:ring-gold/30'
            : 'w-full rounded-md border border-platinum bg-white/90 py-3.5 pl-12 pr-4 text-sm text-ink outline-none transition duration-300 placeholder:text-ink/35 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/25'
        }
      />
    </div>
  )
}
