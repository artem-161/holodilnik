import { useState } from 'react'
import { formatShort } from '../lib/dates'
import { actions, stockCount, useDB } from '../store'
import { ProductIcon } from './ProductIcon'
import { RecipeIcon } from './RecipeIcon'
import { Sheet } from './Sheet'

export function RecipeDetail({ id, onClose, onEdit }: { id: string; onClose: () => void; onEdit: (id: string) => void }) {
  const db = useDB()
  const r = db.recipes.find((x) => x.id === id)
  const [cooking, setCooking] = useState(false)
  const [finished, setFinished] = useState<string[]>([])
  const [toast, setToast] = useState('')
  const [step, setStep] = useState<number | null>(null)
  if (!r) return null
  const steps = (r.steps ?? '').split('\n').map((x) => x.trim()).filter(Boolean)

  if (step != null && steps.length) {
    const last = step === steps.length - 1
    return (
      <Sheet title={r.name} onClose={() => setStep(null)}>
        <div className="step-dots">
          {steps.map((_, i) => <span key={i} className={i === step ? 'on' : i < step ? 'done' : ''} />)}
        </div>
        <div className="step-card glass">
          <div className="step-num">Шаг {step + 1} из {steps.length}</div>
          <div className="step-text">{steps[step]}</div>
        </div>
        <div className="actions-2 step-nav">
          <button type="button" className="btn" disabled={step === 0} onClick={() => setStep(step - 1)}>← Назад</button>
          {last ? (
            <button type="button" className="btn btn-primary" onClick={() => { setStep(null); setCooking(true) }}>🍳 Готово</button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setStep(step + 1)}>Дальше →</button>
          )}
        </div>
      </Sheet>
    )
  }

  const rows = r.ingredients.map((i) => {
    const have = stockCount(i.name, db.products)
    const ok = i.mode === 'pcs' ? have >= i.qty : have > 0
    return { ...i, have, ok }
  })
  const missing = rows.filter((x) => !x.ok)
  const pcs = rows.filter((x) => x.mode === 'pcs' && x.have > 0)
  const some = rows.filter((x) => x.mode === 'some' && x.have > 0)

  if (cooking) {
    return (
      <Sheet title="Приготовили" onClose={() => setCooking(false)}>
        <div className="detail-head">
          <span className="detail-emoji glass"><RecipeIcon recipe={r} size={50} /></span>
          <div className="detail-titles"><h3>{r.name}</h3></div>
        </div>
        {pcs.length > 0 && (
          <>
            <div className="label-plain">Спишется из наличия</div>
            <div className="list glass">
              {pcs.map((i) => (
                <div className="row static" key={i.name}>
                  <ProductIcon name={i.name} size="sm" />
                  <span className="row-main"><span className="row-title">{i.name}</span></span>
                  <span className="row-count"><b>−{Math.min(i.qty, i.have)}</b>&nbsp;из {i.have}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {some.length > 0 && (
          <>
            <div className="label-plain">Что-то закончилось? Отметь</div>
            <div className="list glass">
              {some.map((i) => {
                const on = finished.includes(i.name)
                return (
                  <button
                    type="button"
                    key={i.name}
                    className="row check-row"
                    onClick={() => setFinished((f) => (on ? f.filter((x) => x !== i.name) : [...f, i.name]))}
                  >
                    <span className={`check ${on ? 'checked' : ''}`} />
                    <ProductIcon name={i.name} size="sm" />
                    <span className="row-main"><span className="row-title">{i.name}</span></span>
                    {on && <span className="ing-some">закончилось</span>}
                  </button>
                )
              })}
            </div>
          </>
        )}
        {pcs.length === 0 && some.length === 0 && <p className="hint">Из этого рецепта дома ничего нет — списывать нечего.</p>}
        <button
          type="button"
          className="btn btn-primary btn-block cook-done"
          onClick={() => {
            actions.cook(r.id, finished)
            onClose()
          }}
        >
          Готово
        </button>
      </Sheet>
    )
  }

  return (
    <Sheet title="" onClose={onClose} action={{ label: 'Изменить', onClick: () => onEdit(r.id) }}>
      <div className="detail-head">
        <span className="detail-emoji glass"><RecipeIcon recipe={r} size={50} /></span>
        <div className="detail-titles">
          <h3>{r.name}</h3>
          <div className="detail-sub">
            {missing.length ? `не хватает: ${missing.length}` : 'всё есть ✓'}
            {r.cookedCount > 0 && ` · готовили ${r.cookedCount}×${r.lastCookedAt ? `, последний раз ${formatShort(r.lastCookedAt)}` : ''}`}
          </div>
        </div>
      </div>

      <div className="list glass">
        {rows.map((i) => (
          <div className={`row ${i.ok ? '' : 'missing'}`} key={i.name}>
            <ProductIcon name={i.name} size="sm" />
            <span className="row-main">
              <span className="row-title">{i.name}</span>
              <span className="row-sub">
                <span>{i.mode === 'pcs' ? `нужно ${i.qty} шт` : 'чуть-чуть'}</span>
                <span className={i.ok ? 'exp-ok' : 'exp-expired'}>{i.have ? `дома ${i.have}` : 'нет дома'}</span>
              </span>
            </span>
          </div>
        ))}
      </div>

      {steps.length > 0 && (
        <>
          <div className="label-plain">Как готовить</div>
          <ol className="steps-list glass">
            {steps.map((t, i) => <li key={i}>{t}</li>)}
          </ol>
          <button type="button" className="btn btn-block step-start" onClick={() => setStep(0)}>▶ Готовить по шагам</button>
        </>
      )}

      <button type="button" className="btn btn-primary btn-block cook-btn" onClick={() => setCooking(true)}>
        🍳 Приготовили
      </button>
      {missing.length > 0 && (
        <button
          type="button"
          className="btn btn-block"
          onClick={() => {
            const n = actions.missingToShopping(r.id)
            setToast(n ? `Добавлено в покупки: ${n}` : 'Всё уже есть')
          }}
        >
          🛒 Недостающее в покупки
        </button>
      )}
      {toast && <p className="hint center">{toast}</p>}
      <button
        type="button"
        className="btn btn-ghost-danger btn-block"
        onClick={() => {
          if (confirm(`Удалить рецепт «${r.name}»?`)) {
            actions.deleteRecipe(r.id)
            onClose()
          }
        }}
      >
        Удалить рецепт
      </button>
    </Sheet>
  )
}
