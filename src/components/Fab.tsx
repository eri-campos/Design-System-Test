import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

export type FabProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  icon: ReactNode
  'aria-label': string
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-fab-primary-bg text-fab-text-primary hover:bg-fab-primary-bg-hover',
  secondary: 'bg-fab-secondary-bg text-fab-text-secondary hover:bg-fab-secondary-bg-hover',
}

export function Fab({ variant = 'primary', icon, className = '', ...props }: FabProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center w-14 h-14 rounded-full shadow-fab transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-input-ring-focus',
        variantClasses[variant],
        className,
      ].join(' ')}
      {...props}
    >
      <span className="w-7 h-7">{icon}</span>
    </button>
  )
}
