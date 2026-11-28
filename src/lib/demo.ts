import { CATALOG } from '../data/catalog'
import { actions } from '../store'
import { addDays, todayISO } from './dates'

/** Пример данных, чтобы посмотреть, как выглядит заполненное приложение. */
export function loadDemo() {
  const t = todayISO()
  // название, штук, куплено N дней назад, годен ещё N дней
  const items: [string, number, number, number][] = [
    ['Молоко', 1, 3, 2], ['Творог', 2, 4, 0], ['Йогурт', 4, 2, 9], ['Куриное филе', 1, 2, -1],
    ['Сыр', 1, 7, 20], ['Яйца', 10, 5, 18], ['Помидоры', 5, 3, 3], ['Бананы', 3, 2, 1],
    ['Хлеб', 1, 1, 3], ['Гречка', 1, 30, 330], ['Кетчуп', 1, 20, 70],
  ]
  for (const [name, q, ago, left] of items.reverse()) {
    const c = CATALOG.find((x) => x.name === name)!
    actions.addProduct({
      name, quantity: q, location: c.location,
      purchasedAt: addDays(t, -ago), expiresAt: addDays(t, left),
      note: name === 'Сыр' ? 'Не трогай, это на пиццу в субботу 🍕' : undefined,
    })
  }
  actions.addMissing('Сметана')
  actions.addMissing('Масло сливочное')
  actions.addShopping('Чипсы', 2, 'Хочу вот эти, с крабом 🥺')
  actions.addShopping('Бананы', 1)
}
