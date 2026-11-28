import { useState, type FormEvent } from 'react'
import { NameInput } from './NameInput'
import { Sheet } from './Sheet'
import { Stepper } from './Stepper'

/** Короткая форма: название (+ штуки и пожелание) — для «Не хватает» и «Покупок». */
export function QuickAdd(props: {
  title: string
  placeholder: string
  withQuantity?: boolean
  withNote?: boolean
  onSubmit: (name: string, quantity: number, note?: string) => void
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    props.onSubmit(name.trim(), quantity, note.trim() || undefined)
    props.onClose()
  }

  return (
    <Sheet title={props.title} onClose={props.onClose} action={{ label: 'Добавить', form: 'quick-form', disabled: !name.trim() }}>
      <form id="quick-form" className="form" onSubmit={submit} autoComplete="off">
        <NameInput value={name} onChange={setName} autoFocus placeholder={props.placeholder} />
        {props.withQuantity && (
          <div className="form-line">
            <span className="form-line-label">Штук</span>
            <Stepper value={quantity} min={1} onChange={setQuantity} />
          </div>
        )}
        {props.withNote && (
          <textarea className="input" rows={2} placeholder="Пожелание: «вот эти, с крабом»" value={note} onChange={(e) => setNote(e.target.value)} />
        )}
        <button type="submit" className="btn btn-primary btn-block" disabled={!name.trim()}>Добавить</button>
      </form>
    </Sheet>
  )
}
