import type { Ingredient } from '../types'

/** Наши рецепты. pcs — списывается N штук, some — «по чуть-чуть». */
type R = { name: string; emoji: string; ingredients: Ingredient[]; steps?: string }

const pcs = (name: string, qty = 1): Ingredient => ({ name, mode: 'pcs', qty })
const some = (name: string): Ingredient => ({ name, mode: 'some', qty: 0 })

export const MY_RECIPES: R[] = [
  {
    name: 'Паста карбонара',
    emoji: '🍝',
    ingredients: [some('Барилла паста'), some('Бекон'), some('Сливки'), some('Сыр Брест-Литовск'), some('Приправа Котани чеснок, травы, соль')],
  },
  {
    name: 'Паста болоньезе',
    emoji: '🍝',
    ingredients: [
      some('Барилла трубочки'), some('Фарш'), some('Томатная паста'), some('Сыр плавленый Хохланд'), some('Сметана'),
      some('Приправа Котани чеснок, травы, соль'),
    ],
  },
  { name: 'Фриттата', emoji: '🍳', ingredients: [pcs('Яйца', 2), pcs('Помидоры', 1), some('Бекон'), some('Сыр Брест-Литовск')] },
  { name: 'Фриттата L', emoji: '🍳', ingredients: [pcs('Яйца', 3), pcs('Помидоры', 1), some('Бекон'), some('Сыр Брест-Литовск')] },
  {
    name: 'Стейк с картошкой фри',
    emoji: '🥩',
    ingredients: [pcs('Стейк Мираторг', 1), pcs('Картофель', 2), some('Приправа Котани для картофеля'), some('Паприка'), some('Масло оливковое')],
  },
  { name: 'Биг Бон Вок курица', emoji: '🍜', ingredients: [pcs('Биг Бон Вок курица', 1)] },
  { name: 'Биг Бон Вок говядина', emoji: '🍜', ingredients: [pcs('Биг Бон Вок острая говядина', 1)] },
  {
    name: 'Нарезка',
    emoji: '🧀',
    ingredients: [some('Миндаль'), some('Кешью'), some('Суджук'), some('Колбаса'), some('Сыр твёрдый'), some('Сыр Брест-Литовск'), some('Мёд')],
  },
  {
    name: 'Вафли',
    emoji: '🧇',
    ingredients: [some('Смесь для вафель'), some('Молоко'), pcs('Яйца', 1), some('Разрыхлитель'), some('Ваниль')],
  },
  {
    name: 'Пирог брауни',
    emoji: '🍰',
    ingredients: [
      some('Мука'), pcs('Яйца', 2), some('Молоко'), some('Разрыхлитель'), some('Корица'), pcs('Бананы', 1), some('Ваниль'),
      some('Шоколадные шарики'), some('Шоколадная посыпка'),
    ],
  },
  {
    name: 'Салат фирменный',
    emoji: '🥗',
    ingredients: [
      pcs('Помидоры', 1), pcs('Огурцы', 1), some('Огурцы солёные «Дядя Ваня»'), some('Кешью'), some('Миндаль'), some('Сметана'),
      some('Приправа Котани чеснок, травы, соль'),
    ],
  },
  { name: 'Рис с тунцом', emoji: '🍚', ingredients: [some('Рис в пакетиках'), pcs('Тунец', 1)] },
  {
    name: 'Мясо по-корейски',
    emoji: '🥘',
    ingredients: [some('Индейка'), some('Соевый соус'), some('Мука'), pcs('Яйца', 1), some('Мёд')],
    steps: 'Аэрогриль, режим «Куриные крылья»: 160 °C, 15 минут\nЗатем на сковороде 5 минут',
  },
  {
    name: 'Кофе',
    emoji: '☕',
    ingredients: [pcs('Капсулы', 1), some('Сливки'), some('Сироп карамельный')],
  },
  { name: 'Чай Гринфилд', emoji: '🍵', ingredients: [some('Чай Гринфилд')] },
  { name: 'Чай Джулиус Майнл', emoji: '🍵', ingredients: [some('Чай Джулиус Майнл')] },
  { name: 'Чай ромашковый', emoji: '🌼', ingredients: [some('Чай ромашковый')] },
  { name: 'Чай листовой', emoji: '🍃', ingredients: [some('Чай листовой'), some('Пакетики для заваривания')] },
]
