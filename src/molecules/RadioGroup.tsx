import { useId } from 'react'
import { Radio } from '../components/Radio'

export type RadioOption = {
  value: string
  label: string
  disabled?: boolean
}

export type RadioGroupProps = {
  name?: string
  options: RadioOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  layout?: 'vertical' | 'horizontal'
  className?: string
}

export function RadioGroup({
  name,
  options,
  value,
  defaultValue,
  onChange,
  layout = 'vertical',
  className = '',
}: RadioGroupProps) {
  const autoName = useId()
  const groupName = name ?? autoName
  return (
    <div
      role="radiogroup"
      className={[
        'flex',
        layout === 'horizontal' ? 'gap-6 items-center' : 'flex-col gap-2 items-start',
        className,
      ].join(' ')}
    >
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name={groupName}
          value={opt.value}
          label={opt.label}
          disabled={opt.disabled}
          defaultChecked={defaultValue === opt.value}
          checked={value !== undefined ? value === opt.value : undefined}
          onChange={() => onChange?.(opt.value)}
        />
      ))}
    </div>
  )
}
