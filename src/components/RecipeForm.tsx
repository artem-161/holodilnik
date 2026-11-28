import { useState, type FormEvent } from 'react'
import { ProductIcon } from './ProductIcon'
import { actions, useDB } from '../store'
import type { Ingredient, Recipe } from '../types'
import { NameInput } from './NameInput'
import { Sheet } from './Sheet'
import { Stepper } from './Stepper'

const EMOJIS = ['🍳', '🥞', '🧇', '🍝', '🍲', '🥗', '🍕', '🥪', '🍛', '🍜', '🥘', '🌮', '🍰', '🧁', '🍪', '🥤']

export function RecipeForm({ recipe, onClose }: { recipe?: Recipe; onClose: (savedId?: string) => void }) {
  const db = useDB()
  const [name, setName] = useState(recipe?.name ?? '')
  const [emoji, setEmoji] = useState(recipe?.emoji ?? '🍳')
  const [items, setItems] = useState<Ingredient[]>(recipe?.ingredients ?? [])
  const [steps, setSteps] = useState(recipe?.steps ?? '')
  const [draft, setDraft] = useState('')
  const [mode, setMode] = useState<Ingredient['mode']>('pcs')
  const [qty, setQty] = useState(1)

  function addIngredient() {
    const n = draft.trim()
    if (!n) return
    setItems((list) => [...list.filter((i) => i.name !== n), { name: n, mode, qty: mode === 'pcs' ? qty : 0 }])
    setDraft('')
    setQty(1)
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    const all = draft.trim() ? [...items, { name: draft.trim(), mode, qty: mode === 'pcs' ? qty : 0 }] : items
    const id = actions.saveRecipe({ name: name.trim(), emoji, ingredients: all, steps: steps.trim() || undefined }, recipe?.id)
    onClose(id)
  }

  return (
    <Sheet title={recipe ? 'Изменить рецепт' : 'Новый рецепт'} onClose={() => onClose()} action={{ label: 'Сохранить', form: 'recipe-form', disabled: !name.trim() }}>
      <form id="recipe-form" className="form" onSubmit={submit} autoComplete="off">
        <input className="input input-lg" placeholder="Название, например «Сырники»" value={name} autoFocus={!recipe} onChange={(e) => setName(e.target.value)} />
        <div className="emoji-pick">
          {EMOJIS.map((e) => (
            <button type="button" key={e} className={e === emoji ? 'on' : ''} onClick={() => setEmoji(e)}>{e}</button>
          ))}
        </div>

        <div className="label-plain">Продукты</div>
        {items.length > 0 && (
          <div className="list glass">
            {items.map((i, idx) => (
              <div className="row ing-row" key={i.name}>
                <ProductIcon name={i.name} size="sm" />
                <span className="row-main"><span className="row-title">{i.name}</span></span>
                {i.mode === 'pcs' ? (
                  <Stepper size="sm" min={1} value={i.qty} onChange={(n) => setItems((l) => l.map((x, j) => (j === idx ? { ...x, qty: n } : x)))} />
                ) : (
                  <span className="ing-some">чуть-чуть</span>
                )}
                <button type="button" className="ing-remove" aria-label="Убрать" onClick={() => setItems((l) => l.filter((_, j) => j !== idx))}>×</button>
              </div>
            ))}
          </div>
        )}

        <div className="ing-add glass">
          <NameInput value={draft} onChange={setDraft} placeholder="Добавить продукт" />
          <div className="ing-add-line">
            <div className="seg-mini">
              <button type="button" className={mode === 'pcs' ? 'on' : ''} onClick={() => setMode('pcs')}>штуки</button>
              <button type="button" className={mode === 'some' ? 'on' : ''} onClick={() => setMode('some')}>чуть-чуть</button>
            </div>
            {mode === 'pcs' && <Stepper size="sm" min={1} value={qty} onChange={setQty} />}
            <button type="button" className="pill-btn" disabled={!draft.trim()} onClick={addIngredient}>Добавить</button>
          </div>
          <p className="hint">
            <b>Штуки</b> — спишутся при готовке (2 яйца, 1 творожок). <b>Чуть-чуть</b> — молоко, мука, макароны: не списываются, а после
            готовки можно отметить, если упаковка закончилась.
          </p>
        </div>
        {db.products.length === 0 && <p className="hint">Подсказки берутся из твоего списка продуктов.</p>}

        <textarea className="input" rows={4} placeholder="Как готовить: каждый шаг с новой строки (по желанию)" value={steps} onChange={(e) => setSteps(e.target.value)} />
        <button type="submit" className="btn btn-primary btn-block" disabled={!name.trim()}>Сохранить</button>
      </form>
    </Sheet>
  )
}
