import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export function Textarea({ label, error, className = '', id, ...props }: TextareaProps) {
  const inputId = id || props.name
  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/50"
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={`w-full rounded-md border border-platinum bg-white/90 px-3.5 py-3 text-sm text-ink outline-none transition duration-300 placeholder:text-ink/30 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 ${error ? 'border-red-400' : ''} ${className}`}
        rows={3}
        {...props}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
