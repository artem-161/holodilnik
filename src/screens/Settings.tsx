import { useRef, useState } from 'react'
import { IconTrash } from '../components/Icons'
import { SyncSection } from '../components/SyncSection'
import { todayISO } from '../lib/dates'
import { actions, useDB } from '../store'

export function Settings({ onBack }: { onBack: () => void }) {
  const db = useDB()
  const [newName, setNewName] = useState('')
  const [newEmoji, setNewEmoji] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true

  function exportJSON() {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `holodilnik-${todayISO()}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  async function importJSON(file: File) {
    try {
      const data = JSON.parse(await file.text())
      if (!confirm('Заменить все текущие данные данными из файла?')) return
      actions.importDB(data)
      alert('Готово')
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Не удалось прочитать файл')
    }
  }

  return (
    <div className="screen">
      <header className="top">
        <button type="button" className="link back" onClick={onBack}>
          ‹ Назад
        </button>
      </header>
      <h1 className="h1-standalone">Настройки</h1>

      <section>
        <h2 className="section-title">Профиль</h2>
        <div className="list glass">
          <label className="info-row">
            <span>Имя</span>
            <input
              className="inline-input"
              placeholder="Как тебя подписывать"
              value={db.settings.userName}
              onChange={(e) => actions.updateSettings({ userName: e.target.value })}
            />
          </label>
        </div>
        <p className="footnote">Подписывает продукты и заявки, которые добавляешь ты.</p>
      </section>

      <SyncSection />

      <section>
        <h2 className="section-title">Сроки годности</h2>
        <div className="list glass">
          <div className="info-row">
            <span>Предупреждать за</span>
            <span className="stepper stepper-sm">
              <button
                type="button"
                onClick={() => actions.updateSettings({ warnDays: Math.max(1, db.settings.warnDays - 1) })}
              >
                −
              </button>
              <span>{db.settings.warnDays} дн</span>
              <button
                type="button"
                onClick={() => actions.updateSettings({ warnDays: Math.min(14, db.settings.warnDays + 1) })}
              >
                +
              </button>
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="section-title">Места хранения</h2>
        <div className="list glass">
          {db.locations.map((l) => {
            const used = db.products.some((p) => p.location === l.id && p.status === 'active')
            return (
              <div className="info-row" key={l.id}>
                <input
                  className="emoji-input"
                  value={l.emoji}
                  onChange={(e) => actions.updateLocation(l.id, { emoji: e.target.value })}
                  aria-label="Значок"
                />
                <input
                  className="inline-input left"
                  value={l.name}
                  onChange={(e) => actions.updateLocation(l.id, { name: e.target.value })}
                />
                <button
                  type="button"
                  className="icon-btn danger"
                  disabled={used || db.locations.length <= 1}
                  title={used ? 'Сначала перенеси или убери продукты отсюда' : 'Удалить'}
                  onClick={() => confirm(`Удалить «${l.name}»?`) && actions.removeLocation(l.id)}
                >
                  <IconTrash width={18} height={18} />
                </button>
              </div>
            )
          })}
          <form
            className="info-row"
            onSubmit={(e) => {
              e.preventDefault()
              if (!newName.trim()) return
              actions.addLocation(newName.trim(), newEmoji.trim())
              setNewName('')
              setNewEmoji('')
            }}
          >
            <input
              className="emoji-input"
              placeholder="📦"
              value={newEmoji}
              onChange={(e) => setNewEmoji(e.target.value)}
              aria-label="Значок"
            />
            <input
              className="inline-input left"
              placeholder="Новое место"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <button type="submit" className="link strong" disabled={!newName.trim()}>
              Добавить
            </button>
          </form>
        </div>
      </section>

      {!standalone && (
        <section>
          <h2 className="section-title">Установка на iPhone</h2>
          <div className="list glass list-note left">
            <ol className="steps">
              <li>Открой этот сайт в <b>Safari</b>.</li>
              <li>Нажми «Поделиться» <span className="kbd">⬆︎</span> внизу экрана.</li>
              <li>Выбери «<b>На экран „Домой“</b>» → «Добавить».</li>
              <li>Запускай с иконки — откроется как обычное приложение.</li>
            </ol>
          </div>
        </section>
      )}

      <section>
        <h2 className="section-title">Данные</h2>
        <div className="list glass">
          <button
            type="button"
            className="row-btn"
            onClick={() => {
              const n = actions.loadMyList()
              alert(n ? `Добавлено в «В наличии»: ${n}` : 'Всё из списка уже есть в наличии')
            }}
          >
            Загрузить наш список продуктов
          </button>
          <button
            type="button"
            className="row-btn"
            onClick={() => {
              const n = actions.loadMyRecipes()
              alert(n ? `Добавлено рецептов: ${n}` : 'Все наши рецепты уже есть')
            }}
          >
            Загрузить наши рецепты
          </button>
          <button type="button" className="row-btn" onClick={exportJSON}>
            Сохранить резервную копию
          </button>
          <button type="button" className="row-btn" onClick={() => fileRef.current?.click()}>
            Восстановить из копии…
          </button>
          <button
            type="button"
            className="row-btn"
            onClick={() => {
              if (!confirm('Начать учёт с нуля?\n\nВсё, что сейчас в наличии, станет стартовым запасом (не покупкой). Анализ обнулится, а всё, чего нет дома, останется в «Не хватает». Покупки и рецепты не трогаются.')) return
              actions.startFresh()
              alert('Готово: анализ начинается с нуля')
            }}
          >
            Начать учёт с нуля
          </button>
          <button
            type="button"
            className="row-btn danger"
            onClick={() => confirm('Удалить все продукты? Это нельзя отменить.') && actions.reset()}
          >
            Удалить все продукты
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) importJSON(f)
            e.target.value = ''
          }}
        />
        <p className="footnote">
          «Начать учёт с нуля» — после инвентаризации: то, что сейчас дома, не будет считаться покупками в анализе.
        </p>
      </section>
      <p className="version">Холодильник · версия {__APP_VERSION__}</p>
    </div>
  )
}
