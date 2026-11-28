import { useEffect, type ReactNode } from 'react'

interface Props {
  title: string
  onClose: () => void
  /** Кнопка справа в шапке (например «Готово») */
  action?: { label: string; form?: string; onClick?: () => void; disabled?: boolean }
  children: ReactNode
}

export function Sheet({ title, onClose, action, children }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [onClose])

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grabber" />
        <header className="sheet-head">
          <button type="button" className="link" onClick={onClose}>
            Отмена
          </button>
          <h2>{title}</h2>
          {action ? (
            <button
              type={action.form ? 'submit' : 'button'}
              form={action.form}
              className="link strong"
              onClick={action.onClick}
              disabled={action.disabled}
            >
              {action.label}
            </button>
          ) : (
            <span className="sheet-head-spacer" />
          )}
        </header>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  )
}
