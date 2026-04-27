import { AlertIcon, CheckIcon, XIcon } from '../components/icons'

export type AlertType = 'info' | 'success' | 'warning' | 'error'

export type AlertProps = {
  type?: AlertType
  title: string
  description?: string
  onClose?: () => void
  className?: string
}

const styles: Record<AlertType, { bg: string; border: string; body: string; icon: string }> = {
  info: { bg: 'bg-alert-info-bg', border: 'border-alert-info-border', body: 'text-alert-info-body', icon: 'text-alert-info-border' },
  success: { bg: 'bg-alert-success-bg', border: 'border-alert-success-border', body: 'text-alert-success-body', icon: 'text-alert-success-border' },
  warning: { bg: 'bg-alert-warning-bg', border: 'border-alert-warning-border', body: 'text-alert-warning-body', icon: 'text-alert-warning-border' },
  error: { bg: 'bg-alert-error-bg', border: 'border-alert-error-border', body: 'text-alert-error-body', icon: 'text-alert-error-border' },
}

export function Alert({ type = 'info', title, description, onClose, className = '' }: AlertProps) {
  const s = styles[type]
  const Icon = type === 'success' ? CheckIcon : AlertIcon
  return (
    <div
      role="alert"
      className={[
        'flex items-start gap-2 p-4 rounded border border-l-4 w-[400px]',
        s.bg,
        s.border,
        className,
      ].join(' ')}
    >
      <span className={['w-6 h-6 shrink-0 inline-flex items-center justify-center', s.icon].join(' ')}>
        <Icon width={20} height={20} />
      </span>
      <div className="flex-1 min-w-0 flex flex-col gap-0.5 font-body font-medium">
        <p className="text-sm leading-[18px] text-card-title">{title}</p>
        {description && <p className={['text-xs leading-[15px]', s.body].join(' ')}>{description}</p>}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onClose}
          className="w-4 h-4 shrink-0 inline-flex items-center justify-center text-text-subtle hover:text-text-primary cursor-pointer"
        >
          <XIcon width={14} height={14} />
        </button>
      )}
    </div>
  )
}
