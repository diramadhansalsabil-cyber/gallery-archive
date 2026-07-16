import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  children: ReactNode
}

const variants = {
  primary:
    'bg-ink text-pearl hover:bg-brand-800 border border-ink shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]',
  secondary:
    'bg-white/80 text-ink border border-platinum hover:border-brand-300 hover:bg-white',
  danger: 'bg-red-700 text-white hover:bg-red-800 border border-red-800',
  ghost: 'bg-transparent text-ink/70 hover:bg-brand-50 hover:text-ink',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium tracking-wide transition duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
