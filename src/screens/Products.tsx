import { useMemo, useState } from 'react'
import { Fab } from '../components/Fab'
import { IconGear, IconSearch } from '../components/Icons'
import { MissingRow, ProductRow } from '../components/ProductRow'
import { daysUntil, expiryLevel } from '../lib/dates'
import { loadDemo } from '../lib/demo'
import { norm } from '../lib/templates'
import { GROUP_ORDER, groupOf } from '../data/catalog'
import { actions, useDB } from '../store'
import type { Product } from '../types'

export type Segment = 'have' | 'missing'

interface Props {
  segment: Segment
  onSegment: (s: Segment) => void
  onOpen: (id: string) => void
  onAdd: (location?: string) => void
  onAddMissing: () => void
  onSettings: () => void
}

const byExpiry = (a: Product, b: Product) =>
  (a.expiresAt ? daysUntil(a.expiresAt) : 1e9) - (b.expiresAt ? daysUntil(b.expiresAt) : 1e9) || a.name.localeCompare(b.name, 'ru')

export function Products({ segment, onSegment, onOpen, onAdd, onAddMissing, onSettings }: Props) {
  const db = useDB()
  const [location, setLocation] = useState('all')
  const [query, setQuery] = useState('')
  const q = norm(query)

  const active = useMemo(() => db.products.filter((p) => p.status === 'active'), [db.products])

  const missing = useMemo(() => {
    const have = new Set(active.map((p) => norm(p.name)))
    const seen = new Set<string>()
    return db.products
      .filter((p) => p.status !== 'active')
      .sort((a, b) => (b.closedAt ?? '').localeCompare(a.closedAt ?? '') || b.updatedAt - a.updatedAt)
      .filter((p) => {
        const n = norm(p.name)
        if (have.has(n) || seen.has(n)) return false
        seen.add(n)
        return true
      })
  }, [db.products, active])

  const warn = db.settings.warnDays
  const attention = active.filter((p) => ['expired', 'today', 'soon'].includes(expiryLevel(p.expiresAt, warn))).sort(byExpiry)
  const shown = (segment === 'have' ? active : missing).filter(
    (p) => (segment === 'missing' || location === 'all' || p.location === location) && (!q || norm(p.name).includes(q)),
  )
  const list = segment === 'have' ? [...shown].sort(byExpiry) : shown
  const showAttention = segment === 'have' && location === 'all' && !q && attention.length > 0
  const rest = showAttention ? list.filter((p) => !attention.includes(p)) : list

  return (
    <div className="screen">
      <header className="top">
        <h1>Холодильник</h1>
        <button type="button" className="icon-btn glass" onClick={onSettings} aria-label="Настройки">
          <IconGear width={20} height={20} />
        </button>
      </header>

      <div className="seg glass" role="tablist">
        <span className={`seg-thumb ${segment === 'missing' ? 'right' : ''}`} />
        <button type="button" role="tab" className={segment === 'have' ? 'on' : ''} onClick={() => onSegment('have')}>
          В наличии <span className="seg-count">{active.length}</span>
        </button>
        <button type="button" role="tab" className={segment === 'missing' ? 'on' : ''} onClick={() => onSegment('missing')}>
          Не хватает <span className="seg-count">{missing.length}</span>
        </button>
      </div>

      {(active.length > 0 || missing.length > 0) && (
        <div className="search glass">
          <IconSearch width={17} height={17} />
          <input placeholder="Поиск" value={query} onChange={(e) => setQuery(e.target.value)} type="search" />
        </div>
      )}

      {segment === 'have' && db.locations.length > 1 && active.length > 0 && (
        <div className="places">
          {db.locations.map((l) => {
            const n = active.filter((p) => p.location === l.id).length
            const on = location === l.id
            return (
              <button
                type="button"
                key={l.id}
                className={`place glass ${on ? 'on' : ''} ${n === 0 ? 'empty-place' : ''}`}
                onClick={() => setLocation(on ? 'all' : l.id)}
              >
                <span className="place-emoji">{l.emoji}</span>
                <span className="place-name">{l.name}</span>
                <span className="place-count">{n}</span>
              </button>
            )
          })}
        </div>
      )}

      {segment === 'have' && active.length === 0 && missing.length === 0 ? (
        <div className="empty">
          <div className="empty-emoji">🧊</div>
          <h3>Пока пусто</h3>
          <p>Добавь, что лежит в холодильнике и на полках — приложение подскажет, что съесть первым.</p>
          <button type="button" className="btn btn-primary" onClick={() => actions.loadMyList()}>Загрузить наш список продуктов</button>
          <button type="button" className="link" onClick={loadDemo}>Посмотреть на примере</button>
        </div>
      ) : (
        <>
          {showAttention && (
            <section>
              <h2 className="section-title">Съесть скорее</h2>
              <div className="list glass">
                {attention.map((p) => <ProductRow key={p.id} product={p} onOpen={onOpen} showLocation={db.locations.length > 1} />)}
              </div>
            </section>
          )}
          {rest.length > 0 ? (
            segment === 'have' ? (
              GROUP_ORDER.map((g) => {
                const items = rest.filter((p) => groupOf(p.category) === g)
                if (!items.length) return null
                return (
                  <section key={g}>
                    <h2 className="section-title">{g} <span className="section-count">{items.length}</span></h2>
                    <div className="list glass">
                      {items.map((p) => (
                        <ProductRow key={p.id} product={p} onOpen={onOpen} showLocation={location === 'all' && db.locations.length > 1} />
                      ))}
                    </div>
                  </section>
                )
              })
            ) : (
              <section>
                <div className="list glass">
                  {rest.map((p) => <MissingRow key={p.id} product={p} onOpen={onOpen} />)}
                </div>
              </section>
            )
          ) : (
            !showAttention && (
              <div className="list glass list-note">
                {q ? 'Ничего не нашлось' : segment === 'missing' ? 'Всё есть 🎉 Когда что-то закончится, оно появится здесь.' : 'Здесь пусто'}
              </div>
            )
          )}
        </>
      )}

      {segment === 'have' ? (
        <Fab label="Добавить продукт" onClick={() => onAdd(location !== 'all' ? location : undefined)} />
      ) : (
        <Fab label="Отметить, чего не хватает" onClick={onAddMissing} />
      )}
    </div>
  )
}
