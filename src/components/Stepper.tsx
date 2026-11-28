interface Props {
  value: number
  onChange: (n: number) => void
  min?: number
  size?: 'sm' | 'md'
}

/** Количество в штуках с быстрыми кнопками − / +. */
export function Stepper({ value, onChange, min = 0, size = 'md' }: Props) {
  return (
    <span className={`stepper stepper-${size}`} onClick={(e) => e.stopPropagation()}>
      <button type="button" aria-label="Меньше" disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <span className="stepper-value">{value}</span>
      <button type="button" aria-label="Больше" onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  )
}
