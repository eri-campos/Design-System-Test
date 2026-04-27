import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'
type Size = 'sm' | 'md' | 'lg' | 'xl'

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  icon: ReactNode
  badge?: number
  'aria-label': string
}

const sizeClasses: Record<Size, string> = {
  sm: 'w-8 h-8 rounded-full',
  md: 'w-10 h-10 rounded-full',
  lg: 'w-12 h-12 rounded-full',
  xl: 'w-14 h-14 rounded-full',
}

const iconSize: Record<Size, string> = {
  sm: 'w-4 h-4',
  md: 'w-[18px] h-[18px]',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8',
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-button-primary-bg text-button-primary-text hover:bg-button-primary-bg-hover active:bg-button-primary-bg-pressed ' +
    'disabled:bg-button-primary-bg-disabled disabled:text-button-primary-text-disabled',
  secondary:
    'bg-button-secondary-bg text-button-secondary-text border border-input-border-default ' +
    'hover:bg-button-secondary-bg-hover active:bg-button-secondary-bg-pressed ' +
    'disabled:bg-button-secondary-bg-disabled disabled:text-button-secondary-text-disabled',
}

export function IconButton({
  variant = 'primary',
  size = 'md',
  icon,
  badge,
  className = '',
  ...props
}: IconButtonProps) {
  return (
    <button
      className={[
        'relative inline-flex items-center justify-center transition-colors',
        'disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-input-ring-focus',
        sizeClasses[size],
        variantClasses[variant],
        className,
      ].join(' ')}
      {...props}
    >
      <span className={iconSize[size]}>{icon}</span>
      {badge !== undefined && badge > 0 && (
        <span
          className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-button-destructive-bg border-2 border-white text-button-destructive-text text-[10px] font-bold leading-3 inline-flex items-center justify-center"
          aria-label={`${badge} notifications`}
        >
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </button>
  )
}
