import { Fab } from '../components/Fab'
import { Stepper } from '../components/Stepper'
import { ProductIcon } from '../components/ProductIcon'
import { norm } from '../lib/templates'
import { actions, useDB } from '../store'

export function Shopping({ onAdd }: { onAdd: () => void }) {
  const db = useDB()
  const inList = new Set(db.shopping.map((s) => norm(s.name)))
  const have = new Set(db.products.filter((p) => p.status === 'active').map((p) => norm(p.name)))
  const ideas = [
    ...new Set(
      db.products
        .filter((p) => p.status !== 'active' && !have.has(norm(p.name)) && !inList.has(norm(p.name)))
        .sort((a, b) => (b.closedAt ?? '').localeCompare(a.closedAt ?? ''))
        .map((p) => p.name),
    ),
  ].slice(0, 8)

  return (
    <div className="screen">
      <header className="top">
        <h1>Покупки</h1>
      </header>

      {db.shopping.length ? (
        <div className="list glass">
          {db.shopping.map((s) => (
            <div className="row" key={s.id}>
              <button type="button" className="check" aria-label="Купили" title="Купили — перенести в наличие" onClick={() => actions.buyShopping(s.id)} />
              <ProductIcon name={s.name} size="sm" />
              <span className="row-main">
                <span className="row-title">{s.name}</span>
                <span className="row-sub">
                  {s.note && <span className="wish">«{s.note}»</span>}
                  <span>{s.createdBy}</span>
                </span>
              </span>
              <Stepper size="sm" value={s.quantity} onChange={(n) => (n <= 0 ? actions.removeShopping(s.id) : actions.updateShopping(s.id, { quantity: n }))} />
            </div>
          ))}
        </div>
      ) : (
        <div className="list glass list-note">Список пуст. Нажми «+», чтобы добавить, что купить — или попросить 🙂</div>
      )}
      {db.shopping.length > 0 && <p className="footnote">Кружок слева — «купили»: продукт сразу переедет в «В наличии».</p>}

      {ideas.length > 0 && (
        <section>
          <h2 className="section-title">Не хватает дома</h2>
          <div className="chips">
            {ideas.map((n) => (
              <button type="button" key={n} className="chip" onClick={() => actions.addShopping(n)}>
                + {n}
              </button>
            ))}
          </div>
        </section>
      )}

      <Fab label="Добавить в покупки" onClick={onAdd} />
    </div>
  )
}
