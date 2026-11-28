import { ProductIcon } from '../components/ProductIcon'
import { todayISO } from '../lib/dates'
import { useDB } from '../store'

function top(names: string[], n = 5): [string, number][] {
  const m = new Map<string, number>()
  for (const x of names) m.set(x, (m.get(x) ?? 0) + 1)
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n)
}

export function Stats() {
  const db = useDB()
  const month = todayISO().slice(0, 7)
  // стартовый запас (загруженный список, инвентаризация) — не покупка
  const purchases = db.products.filter((p) => !p.baseline && p.initialQuantity > 0)
  const bought = purchases.filter((p) => p.purchasedAt.startsWith(month))
  // закрытое до «Начать учёт с нуля» и просто отмеченное «не хватает» — не съедено и не выброшено
  const closed = db.products.filter((p) => !p.archived && p.initialQuantity > 0)
  const eaten = closed.filter((p) => p.status === 'finished' && p.closedAt?.startsWith(month))
  const thrown = closed.filter((p) => p.status === 'discarded' && p.closedAt?.startsWith(month))
  const thrownTop = top(closed.filter((p) => p.status === 'discarded').map((p) => p.name))
  const boughtTop = top(purchases.map((p) => p.name))
  const max = boughtTop[0]?.[1] ?? 1

  return (
    <div className="screen">
      <header className="top">
        <h1>Анализ</h1>
      </header>
      <p className="kicker">{new Date().toLocaleDateString('ru-RU', { month: 'long' })}</p>
      <div className="tiles">
        <div className="tile glass"><span className="tile-value">{bought.length}</span><span className="tile-label">куплено</span></div>
        <div className="tile glass"><span className="tile-value">{eaten.length}</span><span className="tile-label">съедено</span></div>
        <div className="tile glass"><span className="tile-value danger">{thrown.length}</span><span className="tile-label">выброшено</span></div>
      </div>

      <section>
        <h2 className="section-title">Чаще всего покупаем</h2>
        {boughtTop.length ? (
          <div className="list glass bars">
            {boughtTop.map(([name, v]) => (
              <div className="bar-row" key={name}>
                <span className="bar-label"><ProductIcon name={name} size="sm" /><span className="bar-name">{name}</span></span>
                <span className="bar-track"><span className="bar-fill" style={{ width: `${(v / max) * 100}%` }} /></span>
                <span className="bar-value">{v}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="list glass list-note">Пока нет данных</div>
        )}
      </section>

      {thrownTop.length > 0 && (
        <section>
          <h2 className="section-title">Чаще всего выбрасываем</h2>
          <div className="list glass">
            {thrownTop.map(([name, v]) => (
              <div className="row static" key={name}>
                <ProductIcon name={name} size="sm" />
                <span className="row-main"><span className="row-title">{name}</span></span>
                <span className="row-count">{v}×</span>
              </div>
            ))}
          </div>
          <p className="footnote">Может, стоит покупать это реже или меньше.</p>
        </section>
      )}
    </div>
  )
}
