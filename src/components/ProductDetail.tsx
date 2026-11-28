import { ProductIcon } from './ProductIcon'
import { formatShort } from '../lib/dates'
import { norm } from '../lib/templates'
import { actions, useDB } from '../store'
import { ExpiryText } from './ProductRow'
import { Sheet } from './Sheet'
import { Stepper } from './Stepper'

export function ProductDetail({ id, onClose, onEdit }: { id: string; onClose: () => void; onEdit: (id: string) => void }) {
  const db = useDB()
  const p = db.products.find((x) => x.id === id)
  if (!p) return null
  const loc = db.locations.find((l) => l.id === p.location)
  const active = p.status === 'active'
  const inList = db.shopping.some((s) => norm(s.name) === norm(p.name))
  const run = (fn: () => void) => () => {
    fn()
    onClose()
  }

  return (
    <Sheet title="" onClose={onClose} action={active ? { label: 'Изменить', onClick: () => onEdit(p.id) } : undefined}>
      <div className="detail-head">
        <ProductIcon name={p.name} category={p.category} size="lg" />
        <div className="detail-titles">
          <h3>{p.name}</h3>
          <div className="detail-sub">
            {loc && `${loc.emoji} ${loc.name}`}
            {active && p.expiresAt && <> · <ExpiryText product={p} /></>}
          </div>
        </div>
        {active && p.measure !== 'some' && <Stepper value={p.quantity} onChange={(n) => (n <= 0 ? run(() => actions.setQuantity(p.id, 0))() : actions.setQuantity(p.id, n))} />}
      </div>

      {active && (
        <div className="measure-line">
          <span>Сколько осталось</span>
          <div className="seg-mini">
            <button type="button" className={p.measure !== 'some' ? 'on' : ''} onClick={() => actions.setMeasure(p.id, 'pcs')}>
              {p.measure !== 'some' ? `${p.quantity} шт` : 'штуки'}
            </button>
            <button type="button" className={p.measure === 'some' ? 'on' : ''} onClick={() => actions.setMeasure(p.id, 'some')}>чуть-чуть</button>
          </div>
        </div>
      )}

      {p.note && <div className="note">💬 {p.note}</div>}

      <p className="meta">
        куплено {formatShort(p.purchasedAt)}
        {p.expiresAt && ` · годен до ${formatShort(p.expiresAt)}`}
        {` · добавил(а) ${p.createdBy}`}
        {!active && p.closedAt && ` · ${p.status === 'finished' ? 'закончилось' : 'выбросили'} ${formatShort(p.closedAt)}`}
      </p>

      {active ? (
        <div className="actions-2">
          <button type="button" className="btn" onClick={run(() => actions.finish(p.id))}>✅ Закончилось</button>
          <button type="button" className="btn btn-warn" onClick={run(() => actions.discard(p.id))}>🗑️ Выбросили</button>
        </div>
      ) : (
        <div className="actions-2">
          <button type="button" className="btn" disabled={inList} onClick={() => actions.addShopping(p.name)}>
            {inList ? '✓ В покупках' : '🛒 В покупки'}
          </button>
          <button type="button" className="btn" onClick={run(() => actions.restore(p.id))}>↩︎ Снова есть</button>
        </div>
      )}

      <button
        type="button"
        className="btn btn-ghost-danger btn-block"
        onClick={() => confirm(`Удалить «${p.name}» совсем?`) && run(() => actions.deleteProduct(p.id))()}
      >
        Удалить запись
      </button>
    </Sheet>
  )
}
