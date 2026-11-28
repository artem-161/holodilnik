import { useState } from 'react'
import { syncActions, useSync } from '../store'

const pretty = (code: string) => code.match(/.{1,4}/g)?.join('-') ?? code

const STATUS: Record<string, string> = {
  connecting: 'подключаюсь…',
  online: '● синхронизировано',
  offline: '○ нет сети — изменения отправятся позже',
  error: 'ошибка',
}

/** Общий «дом» в Firebase: создать, войти по коду, поделиться кодом. */
export function SyncSection() {
  const sync = useSync()
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(fn: () => Promise<unknown>) {
    setBusy(true)
    setError('')
    try {
      await fn()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Не получилось')
    } finally {
      setBusy(false)
    }
  }

  if (!sync.configured) {
    return (
      <section>
        <h2 className="section-title">Общий доступ</h2>
        <div className="list glass list-note left">Синхронизация между телефонами ещё не настроена — данные хранятся только на этом устройстве.</div>
      </section>
    )
  }

  if (sync.household) {
    const shareText = `Код нашего Холодильника: ${pretty(sync.household)}\nОткрой приложение → Настройки → Общий доступ → «Войти по коду».`
    return (
      <section>
        <h2 className="section-title">Общий доступ</h2>
        <div className="list glass">
          <div className="info-row">
            <span>Код дома</span>
            <b className="house-code">{pretty(sync.household)}</b>
          </div>
          <div className="info-row">
            <span>Статус</span>
            <span className={`sync-status ${sync.status}`}>{STATUS[sync.status] ?? ''}</span>
          </div>
          <button
            type="button"
            className="row-btn"
            onClick={() =>
              navigator.share ? navigator.share({ text: shareText }).catch(() => {}) : navigator.clipboard?.writeText(shareText).then(() => alert('Скопировано'))
            }
          >
            Пригласить — отправить код
          </button>
          {sync.status === 'error' && (
            <button type="button" className="row-btn" onClick={syncActions.retry}>
              Переподключиться
            </button>
          )}
          <button
            type="button"
            className="row-btn danger"
            onClick={() => confirm('Отключить этот телефон от общего дома? Данные останутся здесь, но перестанут синхронизироваться.') && syncActions.leave()}
          >
            Отключиться от дома
          </button>
        </div>
        {sync.error && <p className="footnote error">{sync.error}</p>}
        <p className="footnote">Все, у кого есть код, видят и меняют одни и те же продукты, покупки и рецепты.</p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">Общий доступ</h2>
      <div className="list glass">
        <button
          type="button"
          className="row-btn"
          disabled={busy}
          onClick={() => confirm('Создать общий дом из данных этого телефона?') && run(syncActions.create)}
        >
          Создать общий дом
        </button>
        <form
          className="info-row"
          onSubmit={(e) => {
            e.preventDefault()
            if (!code.trim()) return
            if (!confirm('Войти в дом? Продукты, покупки и рецепты на этом телефоне заменятся общими.')) return
            void run(() => syncActions.join(code))
          }}
        >
          <input
            className="inline-input left"
            placeholder="Код дома: XXXX-XXXX-XXXX"
            value={code}
            autoCapitalize="characters"
            autoCorrect="off"
            onChange={(e) => setCode(e.target.value)}
          />
          <button type="submit" className="link strong" disabled={busy || !code.trim()}>
            Войти
          </button>
        </form>
      </div>
      {busy && <p className="footnote">Подключаюсь…</p>}
      {error && <p className="footnote error">{error}</p>}
      <p className="footnote">
        Один телефон создаёт дом и отправляет код, второй входит по коду. Делать это нужно в приложении с экрана «Домой», а не в Safari: у них раздельная память.
      </p>
    </section>
  )
}
