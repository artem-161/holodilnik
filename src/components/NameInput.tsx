import { useMemo, useState } from 'react'
import { ProductIcon } from './ProductIcon'
import { days } from '../lib/dates'
import { suggest, type Template } from '../lib/templates'
import { useDB } from '../store'

/** Поле названия с подсказками из истории и справочника. */
export function NameInput(props: { value: string; onChange: (v: string) => void; onPick?: (t: Template) => void; autoFocus?: boolean; placeholder?: string }) {
  const db = useDB()
  const [focused, setFocused] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const list = useMemo(
    () => (focused && props.value !== picked ? suggest(props.value, db.products) : []),
    [focused, props.value, picked, db.products],
  )
  return (
    <div className="name-field">
      <input
        className="input input-lg"
        placeholder={props.placeholder ?? 'Название'}
        value={props.value}
        autoFocus={props.autoFocus}
        onChange={(e) => props.onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        enterKeyHint="done"
      />
      {list.length > 0 && (
        <ul className="suggestions glass">
          {list.map((t) => (
            <li key={t.name}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setPicked(t.name)
                  props.onChange(t.name)
                  props.onPick?.(t)
                }}
              >
                <ProductIcon name={t.name} category={t.category} size="sm" />
                <span className="sug-name">{t.name}</span>
                <span className="sug-meta">{t.days != null ? days(t.days) : ''}{t.fromHistory ? ' · ранее' : ''}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
