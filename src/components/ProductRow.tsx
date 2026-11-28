import { ProductIcon } from './ProductIcon'
import { expiryLabel, expiryLevel, formatShort } from '../lib/dates'
import { norm } from '../lib/templates'
import { actions, useDB } from '../store'
import type { Product } from '../types'
import { Stepper } from './Stepper'

export function ExpiryText({ product }: { product: Product }) {
  const { settings } = useDB()
  if (!product.expiresAt) return null
  const level = expiryLevel(product.expiresAt, settings.warnDays)
  return <span className={`exp exp-${level}`}>{expiryLabel(product.expiresAt)}</span>
}

export function ProductRow({ product, onOpen, showLocation }: { product: Product; onOpen: (id: string) => void; showLocation: boolean }) {
  const { locations } = useDB()
  const loc = locations.find((l) => l.id === product.location)
  return (
    <div className="row" onClick={() => onOpen(product.id)}>
      <ProductIcon name={product.name} category={product.category} />
      <span className="row-main">
        <span className="row-title">{product.name}</span>
        <span className="row-sub">
          <ExpiryText product={product} />
          {showLocation && loc && <span>{loc.emoji} {loc.name}</span>}
          {product.note && <span>💬</span>}
        </span>
      </span>
      {product.measure === 'some' ? (
        <span className="pill-btn some-pill">чуть-чуть</span>
      ) : (
        <Stepper size="sm" value={product.quantity} onChange={(n) => actions.setQuantity(product.id, n)} />
      )}
    </div>
  )
}

export function MissingRow({ product, onOpen }: { product: Product; onOpen: (id: string) => void }) {
  const { shopping } = useDB()
  const inList = shopping.some((s) => norm(s.name) === norm(product.name))
  return (
    <div className="row" onClick={() => onOpen(product.id)}>
      <ProductIcon name={product.name} category={product.category} dim />
      <span className="row-main">
        <span className="row-title">{product.name}</span>
        <span className="row-sub">
          <span>{product.status === 'discarded' ? 'выбросили' : 'закончилось'}{product.closedAt ? ` ${formatShort(product.closedAt)}` : ''}</span>
        </span>
      </span>
      <button
        type="button"
        className={`pill-btn ${inList ? 'done' : ''}`}
        disabled={inList}
        onClick={(e) => {
          e.stopPropagation()
          actions.addShopping(product.name)
        }}
      >
        {inList ? '✓ В покупках' : '+ В покупки'}
      </button>
    </div>
  )
}
