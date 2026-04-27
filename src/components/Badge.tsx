import type { HTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'neutral'

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: Variant
  subtle?: boolean
  icon?: ReactNode
}

const filledClasses: Record<Variant, string> = {
  primary: 'bg-badge-primary-bg text-text-on-color',
  secondary: 'bg-badge-secondary-bg text-text-on-color',
  success: 'bg-badge-success-bg text-badge-success-text',
  error: 'bg-badge-error-bg text-badge-error-text',
  warning: 'bg-badge-warning-bg text-text-on-color',
  neutral: 'bg-badge-neutral-bg text-text-on-color',
}

const subtleClasses: Record<Variant, string> = {
  primary: 'bg-input-bg-default text-button-primary-bg-pressed border border-button-primary-bg-hover',
  secondary: 'bg-input-bg-default text-badge-secondary-bg border border-badge-secondary-bg',
  success: 'bg-input-bg-default text-badge-success-text border border-badge-success-border',
  error: 'bg-input-bg-default text-badge-error-text border border-badge-error-border',
  warning: 'bg-input-bg-default text-badge-warning-text border border-badge-warning-border',
  neutral: 'bg-input-bg-default text-badge-neutral-text border border-badge-neutral-border',
}

export function Badge({
  variant = 'primary',
  subtle = false,
  icon,
  children,
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-2 px-2 py-1 rounded-xl font-body font-medium text-xs leading-[15px] whitespace-nowrap',
        subtle ? subtleClasses[variant] : filledClasses[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {icon && <span className="w-3 h-3 inline-flex shrink-0">{icon}</span>}
      {children}
    </span>
  )
}
