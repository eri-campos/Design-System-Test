import { useState, type ReactNode } from 'react'

export type TooltipProps = {
  text: string
  position?: 'top' | 'bottom' | 'left' | 'right'
  children: ReactNode
  className?: string
}

export function Tooltip({ text, position = 'top', children, className = '' }: TooltipProps) {
  const [open, setOpen] = useState(false)

  const bubblePos = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-1.5',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-1.5',
    left: 'right-full top-1/2 -translate-y-1/2 mr-1.5',
    right: 'left-full top-1/2 -translate-y-1/2 ml-1.5',
  }[position]

  const arrowPos = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t-tooltip-bg border-l-transparent border-r-transparent border-b-0 border-x-[6px] border-t-[6px]',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-tooltip-bg border-l-transparent border-r-transparent border-t-0 border-x-[6px] border-b-[6px]',
    left: 'left-full top-1/2 -translate-y-1/2 border-l-tooltip-bg border-t-transparent border-b-transparent border-r-0 border-y-[6px] border-l-[6px]',
    right: 'right-full top-1/2 -translate-y-1/2 border-r-tooltip-bg border-t-transparent border-b-transparent border-l-0 border-y-[6px] border-r-[6px]',
  }[position]

  return (
    <span
      className={['relative inline-flex', className].join(' ')}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={['absolute z-50 whitespace-nowrap', bubblePos].join(' ')}
        >
          <span className="relative inline-block bg-tooltip-bg text-tooltip-text text-xs leading-[15px] font-body font-medium px-2 py-1 rounded-sm">
            {text}
          </span>
          <span className={['absolute w-0 h-0 border-solid', arrowPos].join(' ')} aria-hidden />
        </span>
      )}
    </span>
  )
}
