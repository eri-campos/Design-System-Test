import type { ReactNode } from 'react'
import { Button } from '../components/Button'
import { XIcon } from '../components/icons'

export type ModalProps = {
  open?: boolean
  title: string
  children?: ReactNode
  variant?: 'default' | 'destructive'
  confirmLabel?: string
  cancelLabel?: string
  onConfirm?: () => void
  onCancel?: () => void
  onClose?: () => void
  className?: string
}

export function Modal({
  open = true,
  title,
  children,
  variant = 'default',
  confirmLabel,
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  onClose,
  className = '',
}: ModalProps) {
  if (!open) return null

  const primaryLabel = confirmLabel ?? (variant === 'destructive' ? 'Delete' : 'Confirm')

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className={[
        'flex flex-col bg-input-bg-default rounded-lg w-[480px]',
        'shadow-[0px_8px_32px_0px_rgba(0,0,0,0.2)]',
        className,
      ].join(' ')}
    >
      <div className="flex flex-col gap-2 px-6 pt-6 pb-2">
        <div className="flex items-center justify-end">
          <button
            type="button"
            aria-label="Close"
            onClick={onClose ?? onCancel}
            className="w-5 h-5 inline-flex items-center justify-center text-input-icon-default cursor-pointer"
          >
            <XIcon width={16} height={16} />
          </button>
        </div>
        <h2
          id="modal-title"
          className="text-base leading-[25px] font-bold font-body text-input-text-value"
        >
          {title}
        </h2>
      </div>
      <div className="px-6 pb-6 text-sm leading-[18px] font-medium font-body text-text-secondary">
        {children}
      </div>
      <div className="h-px w-full bg-input-border-default" />
      <div className="flex items-center justify-end gap-2 px-6 py-2">
        <Button variant="secondary" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button
          variant={variant === 'destructive' ? 'destructive' : 'primary'}
          onClick={onConfirm}
        >
          {primaryLabel}
        </Button>
      </div>
    </div>
  )
}
