import { artFor } from '../lib/art'
import { productTint } from '../lib/icons'
import { SHAPES } from './art/shapes'

/** Собственная иконка-упаковка продукта на цветной подложке группы. */
export function ProductIcon({ name, category, size = 'md', dim }: { name: string; category?: string; size?: 'sm' | 'md' | 'lg'; dim?: boolean }) {
  const { shape, paint } = artFor(name)
  return (
    <span className={`picon picon-${size} ${dim ? 'dim' : ''}`} style={{ background: productTint(name, category) }}>
      <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden>
        {SHAPES[shape](paint)}
      </svg>
    </span>
  )
}
