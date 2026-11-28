/**
 * Локальное хранилище (этап 1). Весь доступ к данным — через `actions` и `useDB`,
 * чтобы на этапе 2 заменить реализацию на Firestore, не трогая экраны.
 */
import { useSyncExternalStore } from 'react'
import { categoryFor } from './data/catalog'
import { MY_PRODUCTS, placeFor } from './data/myProducts'
import { MY_RECIPES } from './data/myRecipes'
import { addDays, todayISO } from './lib/dates'
import { findTemplate, norm } from './lib/templates'
import type { Connection, Shared } from './cloud'
import { firebaseConfig } from './firebaseConfig'
import type { DB, Ingredient, Location, Product, ProductInput, Recipe, Settings, ShoppingItem } from './types'

const KEY = 'holodilnik.v1'
const MOVES_KEY = 'holodilnik.moves.v4'
const YULIA_KEY = 'holodilnik.yulia.v1'

export const DEFAULT_LOCATIONS: Location[] = [
  { id: 'fridge', name: 'Холодильник', emoji: '🧊' },
  { id: 'veg', name: 'Овощи и фрукты', emoji: '🥕' },
  { id: 'sweets', name: 'Сладкая полка', emoji: '🍫' },
  { id: 'grains', name: 'Крупы и макароны', emoji: '🍝' },
  { id: 'spices', name: 'Специи и соусы', emoji: '🧂' },
  { id: 'drinks', name: 'Напитки', emoji: '🧃' },
  { id: 'tea', name: 'Чай и кофе', emoji: '☕' },
  { id: 'household', name: 'Бытовое', emoji: '🧽' },
  { id: 'bathroom', name: 'Ванная', emoji: '🛁' },
]

const empty = (): DB => ({
  version: 1,
  products: [],
  locations: DEFAULT_LOCATIONS,
  shopping: [],
  recipes: [],
  settings: { userName: '', warnDays: 3 },
})

export function uid(): string {
  try {
    if ('randomUUID' in crypto) return crypto.randomUUID()
  } catch {
    /* не secure context */
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10)
}

/** Все стандартные места: добавляем недостающие в нужном порядке, свои места пользователя — в конце. */
function withListLocations(locations: Location[]): Location[] {
  const known = DEFAULT_LOCATIONS.map((d) => {
    const mine = locations.find((l) => l.id === d.id)
    return d.id === 'veg' ? d : (mine ?? d)
  })
  const custom = locations.filter((l) => !DEFAULT_LOCATIONS.some((d) => d.id === l.id))
  return [...known, ...custom]
}

/** Разовая раскладка: продукты списка — на их места, всё с общей полки — по тематическим полкам. */
function relocate(db: DB): DB {
  const target = new Map(MY_PRODUCTS.map(([name, , loc]) => [norm(name), loc]))
  const products = db.products.map((p) => {
    const loc = target.get(norm(p.name)) ?? placeFor(categoryFor(p.name), p.location)
    return loc === p.location ? p : { ...p, location: loc }
  })
  const stillOnShelf = products.some((p) => p.location === 'shelf')
  const locations = withListLocations(db.locations).filter((l) => l.id !== 'shelf' || stillOnShelf)
  return { ...db, products, locations }
}

function normalize(raw: Partial<DB>): DB {
  const db = { ...empty(), ...raw }
  const locations = db.locations.filter((l) => l.id !== 'freezer')
  const locIds = new Set(locations.map((l) => l.id))
  const fallback = locations[0]?.id ?? 'fridge'
  db.locations = locations.length ? locations : DEFAULT_LOCATIONS
  db.shopping = db.shopping ?? []
  db.recipes = db.recipes ?? []
  const RENAMES: Record<string, string> = { 'Макароны Барилла': 'Барилла паста' }
  db.products = db.products.map((p) => (RENAMES[p.name] ? { ...p, name: RENAMES[p.name] } : p)).map((p) => {
    const old = p as Product & { unit?: string; price?: number }
    const pieces = !old.unit || old.unit === 'шт' || old.unit === 'уп'
    const { unit: _u, price: _p, ...rest } = old
    void _u
    void _p
    return {
      ...rest,
      category: categoryFor(p.name),
      location: locIds.has(p.location) ? p.location : fallback,
      quantity: pieces ? Math.round(p.quantity) : p.quantity > 0 ? 1 : 0,
      initialQuantity: pieces ? Math.max(1, Math.round(p.initialQuantity)) : 1,
    }
  })
  return db
}

/**
 * Разовая замена: общий «Творожок для Юли» и «Йогурт питьевой для Юли» → конкретные вкусы
 * (если старый был в наличии — новые тоже кладём в наличие по 1 шт). Заодно убираем «Стейк замороженный».
 */
function migrateYulia(db: DB): DB {
  const yulia = MY_PRODUCTS.filter(([, c]) => c === 'Для Юли').map(([n]) => n)
  const swaps: [string, string[]][] = [
    ['творожок для юли', yulia.filter((n) => n.startsWith('Творожок'))],
    ['йогурт питьевой для юли', yulia.filter((n) => n.startsWith('Йогурт'))],
  ]
  let products = db.products.filter((p) => !(norm(p.name).includes('стейк') && norm(p.name).includes('заморож')))
  const fridge = db.locations.some((l) => l.id === 'fridge') ? 'fridge' : (db.locations[0]?.id ?? 'fridge')
  const today = todayISO()
  const now = Date.now()
  for (const [old, names] of swaps) {
    const olds = products.filter((p) => norm(p.name) === old)
    if (!olds.length) continue
    products = products.filter((p) => norm(p.name) !== old)
    if (!olds.some((p) => p.status === 'active')) continue
    const have = new Set(products.filter((p) => p.status === 'active').map((p) => norm(p.name)))
    for (const name of names.filter((n) => !have.has(norm(n))).reverse()) {
      products.unshift({
        id: uid(), name, category: categoryFor(name), location: fridge, quantity: 1, initialQuantity: 1,
        purchasedAt: today, status: 'active', createdBy: db.settings.userName || 'я', createdAt: now, updatedAt: now,
      })
    }
  }
  return { ...db, products }
}

/** Стабильный id записи-«заглушки» для продукта из нашего списка: оба телефона создают один и тот же документ. */
function listId(name: string): string {
  let h = 0
  for (const ch of norm(name)) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0
  return `list-${h.toString(36)}`
}

/**
 * Всё из нашего списка, о чём нет ни одной записи, попадает в «Не хватает».
 * Так «Не хватает» всегда показывает весь список минус то, что есть дома, — и после сброса тоже.
 */
/** Разовые переносы мест (флаг — чтобы потом можно было переложить вручную). */
const FIX_KEY = 'holodilnik.fix.sgushenka'
function applyFixes(db: DB): DB {
  if (localStorage.getItem(FIX_KEY) || !db.products.length) return db
  localStorage.setItem(FIX_KEY, '1')
  const fridge = db.locations.some((l) => l.id === 'fridge') ? 'fridge' : null
  if (!fridge) return db
  let changed = false
  const products = db.products.map((p) => {
    if (!norm(p.name).startsWith('сгущ') || p.location === fridge) return p
    changed = true
    return { ...p, location: fridge, category: categoryFor(p.name), updatedAt: Date.now() }
  })
  return changed ? { ...db, products } : db
}

function ensureList(db: DB): DB {
  const known = new Set(db.products.map((p) => norm(p.name)))
  const ids = new Set(db.locations.map((l) => l.id))
  const fallback = db.locations[0]?.id ?? 'fridge'
  const now = Date.now()
  const added: Product[] = MY_PRODUCTS.filter(([name]) => !known.has(norm(name))).map(([name, , loc]) => ({
    id: listId(name), name, category: categoryFor(name), location: ids.has(loc) ? loc : fallback,
    quantity: 0, initialQuantity: 0, purchasedAt: todayISO(), status: 'finished', baseline: true, archived: true,
    createdBy: db.settings.userName || 'я', createdAt: now, updatedAt: now,
  }))
  return added.length ? { ...db, products: [...db.products, ...added] } : db
}

/** В режиме синхронизации разовые правки делаем по данным из облака, а не по локальной копии. */
const sync0 = () => !!firebaseConfig && !!localStorage.getItem('holodilnik.household')

function load(): DB {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as DB
      if (parsed?.version === 1 && Array.isArray(parsed.products)) {
        let db = normalize(parsed)
        if (!localStorage.getItem(YULIA_KEY)) {
          db = migrateYulia(db)
          localStorage.setItem(KEY, JSON.stringify(db))
          localStorage.setItem(YULIA_KEY, '1')
        }
        const listed = ensureList(sync0() ? db : applyFixes(db))
        if (listed !== db) {
          db = listed
          localStorage.setItem(KEY, JSON.stringify(db))
        }
        // разовый перенос по нашему списку — потом места, выбранные вручную, не трогаем
        if (localStorage.getItem(MOVES_KEY)) return db
        const moved = relocate(db)
        localStorage.setItem(KEY, JSON.stringify(moved))
        localStorage.setItem(MOVES_KEY, '1')
        return moved
      }
    }
  } catch {
    /* повреждённые данные */
  }
  return ensureList(empty())
}

let state: DB = load()
const listeners = new Set<() => void>()

const shared = (db: DB): Shared => ({ products: db.products, shopping: db.shopping, recipes: db.recipes, locations: db.locations })

function save(next: DB) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* приватный режим */
  }
  listeners.forEach((l) => l())
}

function commit(next: DB) {
  const prev = state
  save(next)
  conn?.push(shared(prev), shared(next))
}

// ---------- Синхронизация (Firebase) ----------
const HOUSEHOLD_KEY = 'holodilnik.household'

export interface SyncState {
  /** Есть ли настройки Firebase в сборке */
  configured: boolean
  household: string | null
  status: 'off' | 'connecting' | 'online' | 'offline' | 'error'
  error?: string
}

let conn: Connection | null = null
let sync: SyncState = {
  configured: !!firebaseConfig,
  household: localStorage.getItem(HOUSEHOLD_KEY),
  status: 'off',
}
const syncListeners = new Set<() => void>()
function setSync(patch: Partial<SyncState>) {
  sync = { ...sync, ...patch }
  syncListeners.forEach((l) => l())
}
export const useSync = () =>
  useSyncExternalStore(
    (l) => {
      syncListeners.add(l)
      return () => syncListeners.delete(l)
    },
    () => sync,
  )

async function startSync(code: string) {
  conn?.close()
  conn = null
  setSync({ household: code, status: 'connecting', error: undefined })
  try {
    const cloud = await import('./cloud')
    conn = await cloud.connect(
      code,
      (data) => {
        save({ ...state, ...data })
        const listed = ensureList(conn ? applyFixes(state) : state)
        if (conn && listed !== state) commit(listed)
      },
      (status, error) => setSync({ status, error }),
    )
  } catch (e) {
    setSync({ status: 'error', error: e instanceof Error ? e.message : String(e) })
  }
}

export const syncActions = {
  /** Создать общий дом из данных этого телефона. Возвращает код-приглашение. */
  async create(): Promise<string> {
    const cloud = await import('./cloud')
    const code = await cloud.createHousehold(shared(state))
    localStorage.setItem(HOUSEHOLD_KEY, code)
    await startSync(code)
    return code
  },
  /** Войти в дом по коду: данные этого телефона заменятся общими. */
  async join(raw: string) {
    const cloud = await import('./cloud')
    const code = await cloud.joinHousehold(raw)
    localStorage.setItem(HOUSEHOLD_KEY, code)
    await startSync(code)
  },
  /** Отключиться: данные остаются на телефоне, но больше не синхронизируются. */
  leave() {
    conn?.close()
    conn = null
    localStorage.removeItem(HOUSEHOLD_KEY)
    setSync({ household: null, status: 'off', error: undefined })
  },
  retry() {
    if (sync.household) void startSync(sync.household)
  },
}

if (sync.configured && sync.household) void startSync(sync.household)

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

window.addEventListener('storage', (e) => {
  if (conn) return // при синхронизации данные приходят из Firebase
  if (e.key === KEY) {
    state = load()
    listeners.forEach((l) => l())
  }
})

export const useDB = () => useSyncExternalStore(subscribe, () => state)
export const getDB = () => state

const me = () => state.settings.userName || 'я'

function patchProduct(id: string, patch: Partial<Product>) {
  commit({
    ...state,
    products: state.products.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: Date.now() } : p)),
  })
}

function makeProduct(input: ProductInput): Product {
  const now = Date.now()
  return {
    ...input,
    id: uid(),
    category: categoryFor(input.name),
    initialQuantity: input.quantity,
    status: 'active',
    createdBy: me(),
    createdAt: now,
    updatedAt: now,
  }
}

/** Что из «В наличии» подходит под ингредиент: «Молоко» ↔ «Молоко Агрокомплекс». Сначала то, что раньше испортится. */
export function stockFor(ingredient: string, products: Product[]): Product[] {
  const n = norm(ingredient)
  if (!n) return []
  const active = products.filter((p) => p.status === 'active')
  // Сначала точные совпадения, потом «начинается с», и только потом «содержит» —
  // чтобы «Ваниль» не находила «Капсулы Неспрессо ваниль»
  const tiers = [
    (pn: string) => pn === n,
    (pn: string) => pn.startsWith(n + ' ') || pn.startsWith(n),
    (pn: string) => pn.split(/[\s«»"-]+/).some((w) => w.startsWith(n)) || n.startsWith(pn),
    (pn: string) => pn.includes(n),
  ]
  for (const t of tiers) {
    const hit = active.filter((p) => t(norm(p.name)))
    if (hit.length) return hit.sort((a, b) => (a.expiresAt ?? '9999').localeCompare(b.expiresAt ?? '9999'))
  }
  return []
}

export const stockCount = (ingredient: string, products: Product[]) =>
  stockFor(ingredient, products).reduce((s, p) => s + p.quantity, 0)

export const actions = {
  addProduct(input: ProductInput): Product {
    const p = makeProduct(input)
    commit({ ...state, products: [p, ...state.products] })
    return p
  },

  updateProduct(id: string, input: Partial<ProductInput>) {
    patchProduct(id, input.name ? { ...input, category: categoryFor(input.name) } : input)
  },

  /** Количество в штуках. Дошли до нуля — продукт закончился. */
  setQuantity(id: string, n: number) {
    if (n <= 0) patchProduct(id, { quantity: 0, status: 'finished', closedAt: todayISO(), archived: undefined })
    else patchProduct(id, { quantity: n })
  },

  /** Переключить «штуки» ↔ «чуть-чуть». */
  setMeasure(id: string, measure: 'pcs' | 'some') {
    const p = state.products.find((x) => x.id === id)
    if (!p) return
    patchProduct(id, measure === 'some' ? { measure: 'some', quantity: p.quantity > 0 ? 1 : 0 } : { measure: undefined, quantity: Math.max(1, p.quantity) })
  },

  finish(id: string) {
    patchProduct(id, { status: 'finished', closedAt: todayISO(), archived: undefined })
  },

  discard(id: string) {
    patchProduct(id, { status: 'discarded', closedAt: todayISO(), archived: undefined })
  },

  restore(id: string) {
    const p = state.products.find((x) => x.id === id)
    if (p) patchProduct(id, { status: 'active', closedAt: undefined, quantity: Math.max(1, p.quantity) })
  },

  deleteProduct(id: string) {
    commit({ ...state, products: state.products.filter((p) => p.id !== id) })
  },

  /** Отметить, что чего-то нет дома, без истории покупки. */
  addMissing(name: string) {
    const p = makeProduct({ name, location: state.locations[0]?.id ?? 'fridge', quantity: 0, purchasedAt: todayISO() })
    commit({ ...state, products: [{ ...p, status: 'finished', closedAt: todayISO(), archived: true }, ...state.products] })
  },

  /** Загрузить наш список в «В наличии» (по 1 шт, без срока). Возвращает, сколько добавлено. */
  loadMyList(): number {
    const have = new Set(state.products.filter((p) => p.status === 'active').map((p) => norm(p.name)))
    state = { ...state, locations: withListLocations(state.locations) }
    const ids = new Set(state.locations.map((l) => l.id))
    const today = todayISO()
    const added = MY_PRODUCTS.filter(([name]) => !have.has(norm(name))).map(([name, , loc]) => ({
      ...makeProduct({ name, location: ids.has(loc) ? loc : (state.locations[0]?.id ?? 'fridge'), quantity: 1, purchasedAt: today }),
      baseline: true,
    }))
    commit({ ...state, products: [...added, ...state.products] })
    return added.length
  },

  // ---------- Покупки ----------
  addShopping(name: string, quantity = 1, note?: string) {
    const existing = state.shopping.find((s) => norm(s.name) === norm(name))
    if (existing) {
      commit({
        ...state,
        shopping: state.shopping.map((s) => (s.id === existing.id ? { ...s, quantity: s.quantity + quantity, note: note ?? s.note } : s)),
      })
      return
    }
    const item: ShoppingItem = { id: uid(), name, quantity, note, createdBy: me(), createdAt: Date.now() }
    commit({ ...state, shopping: [item, ...state.shopping] })
  },

  updateShopping(id: string, patch: Partial<Omit<ShoppingItem, 'id'>>) {
    commit({ ...state, shopping: state.shopping.map((s) => (s.id === id ? { ...s, ...patch } : s)) })
  },

  removeShopping(id: string) {
    commit({ ...state, shopping: state.shopping.filter((s) => s.id !== id) })
  },

  /** Купили — переносим в «В наличии» с типичным сроком годности. */
  buyShopping(id: string) {
    const item = state.shopping.find((s) => s.id === id)
    if (!item) return
    const t = findTemplate(item.name, state.products)
    const today = todayISO()
    const p = makeProduct({
      name: item.name,
      location: t && state.locations.some((l) => l.id === t.location) ? t.location : (state.locations[0]?.id ?? 'fridge'),
      quantity: item.quantity,
      purchasedAt: today,
      expiresAt: t?.days != null ? addDays(today, t.days) : undefined,
    })
    commit({ ...state, shopping: state.shopping.filter((s) => s.id !== id), products: [p, ...state.products] })
  },

  // ---------- Рецепты ----------
  saveRecipe(input: Pick<Recipe, 'name' | 'emoji' | 'ingredients' | 'steps'>, id?: string): string {
    if (id) {
      commit({ ...state, recipes: state.recipes.map((r) => (r.id === id ? { ...r, ...input } : r)) })
      return id
    }
    const r: Recipe = { ...input, id: uid(), cookedCount: 0, createdBy: me(), createdAt: Date.now() }
    commit({ ...state, recipes: [r, ...state.recipes] })
    return r.id
  },

  /** Загрузить наши рецепты (те, что уже есть по названию, не дублируются). */
  loadMyRecipes(): number {
    const have = new Set(state.recipes.map((r) => norm(r.name)))
    const now = Date.now()
    const added: Recipe[] = MY_RECIPES.filter((r) => !have.has(norm(r.name))).map((r, i) => ({
      ...r,
      id: uid(),
      cookedCount: 0,
      createdBy: me(),
      createdAt: now - i,
    }))
    commit({ ...state, recipes: [...state.recipes, ...added] })
    return added.length
  },

  deleteRecipe(id: string) {
    commit({ ...state, recipes: state.recipes.filter((r) => r.id !== id) })
  },

  /**
   * Приготовили: «штучные» ингредиенты списываются (сначала то, что раньше испортится),
   * из «по чуть-чуть» закрываются только отмеченные как закончившиеся.
   */
  cook(recipeId: string, finished: string[]) {
    const recipe = state.recipes.find((r) => r.id === recipeId)
    if (!recipe) return
    const today = todayISO()
    const products = state.products.map((p) => ({ ...p }))
    const close = (p: Product) => Object.assign(p, { quantity: 0, status: 'finished', closedAt: today, archived: undefined, updatedAt: Date.now() })
    for (const ing of recipe.ingredients as Ingredient[]) {
      if (ing.mode === 'pcs') {
        let left = ing.qty
        for (const p of stockFor(ing.name, products)) {
          if (left <= 0) break
          if (p.measure === 'some') { left = 0; break }
          const take = Math.min(left, p.quantity)
          left -= take
          if (p.quantity - take <= 0) close(p)
          else Object.assign(p, { quantity: p.quantity - take, updatedAt: Date.now() })
        }
      } else if (finished.includes(ing.name)) {
        stockFor(ing.name, products).slice(0, 1).forEach(close)
      }
    }
    commit({
      ...state,
      products,
      recipes: state.recipes.map((r) => (r.id === recipeId ? { ...r, cookedCount: r.cookedCount + 1, lastCookedAt: today } : r)),
    })
  },

  /** Недостающее для рецепта — в покупки. Возвращает, сколько добавлено. */
  missingToShopping(recipeId: string): number {
    const recipe = state.recipes.find((r) => r.id === recipeId)
    if (!recipe) return 0
    let n = 0
    for (const ing of recipe.ingredients) {
      const have = stockCount(ing.name, state.products)
      const need = ing.mode === 'pcs' ? ing.qty : 1
      if (have < need) {
        actions.addShopping(ing.name, need - have)
        n++
      }
    }
    return n
  },

  // ---------- Места и настройки ----------
  addLocation(name: string, emoji: string) {
    commit({ ...state, locations: [...state.locations, { id: uid(), name, emoji: emoji || '📦' }] })
  },
  updateLocation(id: string, patch: Partial<Omit<Location, 'id'>>) {
    commit({ ...state, locations: state.locations.map((l) => (l.id === id ? { ...l, ...patch } : l)) })
  },
  removeLocation(id: string) {
    commit({ ...state, locations: state.locations.filter((l) => l.id !== id) })
  },
  updateSettings(patch: Partial<Settings>) {
    commit({ ...state, settings: { ...state.settings, ...patch } })
  },
  importDB(db: DB) {
    if (db?.version !== 1 || !Array.isArray(db.products) || !Array.isArray(db.locations)) {
      throw new Error('Файл не похож на резервную копию Холодильника')
    }
    commit(normalize(db))
  },
  /**
   * Начать учёт с нуля: всё, что сейчас в наличии, становится стартовым запасом (не покупкой),
   * всё закрытое остаётся в «Не хватает», но в анализе больше не считается. Счётчики рецептов обнуляются.
   */
  startFresh() {
    const now = Date.now()
    commit(ensureList({
      ...state,
      products: state.products.map((p) =>
        p.status === 'active'
          ? { ...p, baseline: true, initialQuantity: p.quantity, updatedAt: now }
          : { ...p, baseline: true, archived: true, updatedAt: now },
      ),
      recipes: state.recipes.map((r) => ({ ...r, cookedCount: 0, lastCookedAt: undefined })),
    }))
  },
  reset() {
    commit(ensureList({ ...empty(), settings: state.settings, locations: state.locations }))
  },
}
