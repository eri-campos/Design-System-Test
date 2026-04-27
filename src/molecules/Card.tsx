import type { ReactNode } from 'react'

export type CardStyle = 'elevated' | 'outlined' | 'interactive' | 'selected'

export type CardProps = {
  title?: string
  body?: ReactNode
  footer?: ReactNode
  image?: ReactNode
  showImage?: boolean
  style?: CardStyle
  children?: ReactNode
  onClick?: () => void
  className?: string
}

const styleClasses: Record<CardStyle, string> = {
  elevated: 'bg-input-bg-default shadow-card',
  outlined: 'bg-input-bg-default border border-card-border',
  interactive: 'bg-input-bg-default border-2 border-dashed border-input-border-focus',
  selected: 'bg-input-bg-default border-2 border-input-border-focus',
}

export function Card({
  title,
  body,
  footer,
  image,
  showImage = true,
  style = 'elevated',
  children,
  onClick,
  className = '',
}: CardProps) {
  const renderImage = showImage && image
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={[
        'flex flex-col items-stretch overflow-hidden rounded-lg w-[240px] text-left',
        styleClasses[style],
        onClick ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
    >
      {renderImage && <div className="h-[140px] w-full bg-card-divider overflow-hidden">{image}</div>}
      {(renderImage || title || body) && <div className="h-px w-full bg-card-divider" />}
      {children ?? (
        <>
          {(title || body) && (
            <div className="flex flex-col gap-4 p-6">
              {title && (
                <p className="text-base leading-[25px] font-bold font-body text-card-title">
                  {title}
                </p>
              )}
              {body && (
                <div className="text-sm leading-[18px] font-medium font-body text-card-body">
                  {body}
                </div>
              )}
            </div>
          )}
          {footer && (
            <div className="p-6 text-xs leading-[15px] font-medium font-body text-card-caption">
              {footer}
            </div>
          )}
        </>
      )}
    </Tag>
  )
}
