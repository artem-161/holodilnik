export type Status = 'active' | 'finished' | 'discarded'

export interface Location {
  id: string
  name: string
  emoji: string
}

export interface Product {
  id: string
  name: string
  /** Подбирается автоматически по названию — только для значка */
  category: string
  location: string
  /** Штук */
  quantity: number
  /** Как считаем: штуками (по умолчанию) или «чуть-чуть» — есть/нет, без счёта */
  measure?: 'pcs' | 'some'
  initialQuantity: number
  purchasedAt: string // YYYY-MM-DD
  expiresAt?: string
  note?: string
  status: Status
  /** Стартовый запас (загрузили список / инвентаризация) — не считается покупкой в анализе */
  baseline?: boolean
  /** Закрыт до «Начать учёт с нуля» (или просто отмечен «не хватает») — в «Не хватает» виден, в анализе не считается */
  archived?: boolean
  closedAt?: string
  createdBy: string
  createdAt: number
  updatedAt: number
}

export interface ShoppingItem {
  id: string
  name: string
  quantity: number
  note?: string
  createdBy: string
  createdAt: number
}

/**
 * Ингредиент рецепта.
 * pcs — списывается N штук (яйца, творожки, стейк).
 * some — «по чуть-чуть» (молоко, мука, макароны): не списывается автоматически,
 *        после готовки можно одним касанием отметить, что упаковка закончилась.
 */
export interface Ingredient {
  name: string
  mode: 'pcs' | 'some'
  qty: number
}

export interface Recipe {
  id: string
  name: string
  emoji: string
  ingredients: Ingredient[]
  steps?: string
  cookedCount: number
  lastCookedAt?: string
  createdBy: string
  createdAt: number
}

export interface Settings {
  userName: string
  warnDays: number
}

export interface DB {
  version: 1
  products: Product[]
  locations: Location[]
  shopping: ShoppingItem[]
  recipes: Recipe[]
  settings: Settings
}

export type ProductInput = Pick<Product, 'name' | 'location' | 'quantity' | 'purchasedAt' | 'expiresAt' | 'note'> & Partial<Pick<Product, 'measure'>>
