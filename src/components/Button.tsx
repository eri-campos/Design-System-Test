import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'destructive'
type Size = 'sm' | 'md' | 'lg'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  iconLeft?: ReactNode
  iconRight?: ReactNode
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs leading-[15px]',
  md: 'px-4 py-2.5 text-sm leading-[18px]',
  lg: 'px-5 py-3 text-sm leading-[18px]',
}

const iconSize: Record<Size, string> = {
  sm: 'w-4 h-4',
  md: 'w-4 h-4',
  lg: 'w-[18px] h-[18px]',
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-button-primary-bg text-button-primary-text hover:bg-button-primary-bg-hover active:bg-button-primary-bg-pressed ' +
    'disabled:bg-button-primary-bg-disabled disabled:text-button-primary-text-disabled',
  secondary:
    'bg-button-secondary-bg text-button-secondary-text border border-button-secondary-border ' +
    'hover:bg-button-secondary-bg-hover hover:border-button-secondary-border-hover ' +
    'active:bg-button-secondary-bg-pressed active:border-button-secondary-border-pressed ' +
    'disabled:bg-button-secondary-bg-disabled disabled:text-button-secondary-text-disabled disabled:border-button-secondary-border-disabled',
  destructive:
    'bg-button-destructive-bg text-button-destructive-text hover:bg-button-destructive-bg-hover active:bg-button-destructive-bg ' +
    'disabled:bg-button-destructive-bg-disabled disabled:text-button-destructive-text-disabled',
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2 rounded font-medium font-body transition-colors',
        'disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-input-ring-focus',
        sizeClasses[size],
        variantClasses[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {iconLeft && <span className={iconSize[size]}>{iconLeft}</span>}
      {children}
      {iconRight && <span className={iconSize[size]}>{iconRight}</span>}
    </button>
  )
}
