import { useState, type FormEvent } from 'react'
import { addDays, todayISO } from '../lib/dates'
import { findTemplate } from '../lib/templates'
import { actions, useDB } from '../store'
import type { Product } from '../types'
import { DateLine } from './DateLine'
import { NameInput } from './NameInput'
import { Sheet } from './Sheet'
import { Stepper } from './Stepper'

export function ProductForm({ product, defaultLocation, onClose }: { product?: Product; defaultLocation?: string; onClose: () => void }) {
  const db = useDB()
  const editing = !!product
  const [name, setName] = useState(product?.name ?? '')
  const [location, setLocation] = useState(product?.location ?? defaultLocation ?? db.locations[0]?.id ?? 'fridge')
  const [quantity, setQuantity] = useState(product?.quantity || 1)
  const [measure, setMeasure] = useState<'pcs' | 'some'>(product?.measure ?? 'pcs')
  const [purchasedAt, setPurchasedAt] = useState(product?.purchasedAt ?? todayISO())
  const [expiresAt, setExpiresAt] = useState(product?.expiresAt ?? '')
  const [note, setNote] = useState(product?.note ?? '')
  const [touchedExp, setTouchedExp] = useState(editing)
  const [error, setError] = useState('')

  function applyTemplate(n: string) {
    const t = findTemplate(n, db.products)
    if (!t) return
    if (db.locations.some((l) => l.id === t.location)) setLocation(t.location)
    if (t.quantity) setQuantity(t.quantity)
    if (!touchedExp) setExpiresAt(t.days != null ? addDays(purchasedAt, t.days) : '')
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return setError('Как называется продукт?')
    const input = { name: name.trim(), location, quantity: measure === 'some' ? 1 : quantity, measure: measure === 'some' ? ('some' as const) : undefined, purchasedAt, expiresAt: expiresAt || undefined, note: note.trim() || undefined }
    if (product) actions.updateProduct(product.id, input)
    else actions.addProduct(input)
    onClose()
  }

  return (
    <Sheet title={editing ? 'Изменить' : 'В наличии'} onClose={onClose} action={{ label: editing ? 'Готово' : 'Добавить', form: 'product-form' }}>
      <form id="product-form" onSubmit={submit} className="form" autoComplete="off">
        <NameInput
          value={name}
          autoFocus={!editing}
          placeholder="Что положили? Например, «молоко»"
          onChange={(v) => {
            setName(v)
            setError('')
          }}
          onPick={(t) => applyTemplate(t.name)}
        />

        <div className="form-line">
          <div className="seg-mini">
            <button type="button" className={measure === 'pcs' ? 'on' : ''} onClick={() => setMeasure('pcs')}>штуки</button>
            <button type="button" className={measure === 'some' ? 'on' : ''} onClick={() => setMeasure('some')}>чуть-чуть</button>
          </div>
          {measure === 'pcs' && <Stepper value={quantity} min={1} onChange={setQuantity} />}
        </div>

        <div className="chips">
          {db.locations.map((l) => (
            <button type="button" key={l.id} className={`chip ${l.id === location ? 'on' : ''}`} onClick={() => setLocation(l.id)}>
              {l.emoji} {l.name}
            </button>
          ))}
        </div>

        <DateLine
          purchasedAt={purchasedAt}
          expiresAt={expiresAt}
          onPurchased={setPurchasedAt}
          onExpires={(v) => {
            setTouchedExp(true)
            setExpiresAt(v)
          }}
        />

        <textarea className="input" rows={2} placeholder="Заметка: «не трогай, это на торт»" value={note} onChange={(e) => setNote(e.target.value)} />

        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary btn-block">{editing ? 'Сохранить' : 'Добавить'}</button>
      </form>
    </Sheet>
  )
}
