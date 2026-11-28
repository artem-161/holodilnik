/**
 * Синхронизация через Firebase (грузится отдельно, только если задан firebaseConfig).
 *
 * households/{КОД}            — «дом»: участники и места хранения. Код дома = приглашение.
 * households/{КОД}/products   — продукты
 * households/{КОД}/shopping   — список покупок
 * households/{КОД}/recipes    — рецепты
 *
 * Вход анонимный: без паролей. Если телефон «забудет» вход, достаточно снова ввести код дома.
 */
import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth'
import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  initializeFirestore,
  onSnapshot,
  persistentLocalCache,
  persistentMultipleTabManager,
  setDoc,
  updateDoc,
  writeBatch,
  type Firestore,
} from 'firebase/firestore'
import { firebaseConfig } from './firebaseConfig'
import type { DB, Location, Product, Recipe, ShoppingItem } from './types'

export type Shared = Pick<DB, 'products' | 'shopping' | 'recipes' | 'locations'>
const COLLECTIONS = ['products', 'shopping', 'recipes'] as const
type Col = (typeof COLLECTIONS)[number]

const app = initializeApp(firebaseConfig!)
const auth = getAuth(app)
const fs: Firestore = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
  ignoreUndefinedProperties: true,
})

function user(): Promise<User> {
  return new Promise((resolve, reject) => {
    const off = onAuthStateChanged(auth, (u) => {
      off()
      if (u) resolve(u)
      else signInAnonymously(auth).then((c) => resolve(c.user), reject)
    })
  })
}

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
function newCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(12))
  return [...bytes].map((b) => ALPHABET[b % ALPHABET.length]).join('')
}

/** «ABCD-EFGH-JKLM» → «ABCDEFGHJKLM» */
export const cleanCode = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '')

async function upload(code: string, data: Shared, prev?: Shared) {
  const ops: ((b: ReturnType<typeof writeBatch>) => void)[] = []
  for (const col of COLLECTIONS) {
    const next = data[col] as { id: string }[]
    const old = new Map(((prev?.[col] ?? []) as { id: string }[]).map((x) => [x.id, JSON.stringify(x)]))
    for (const item of next) {
      if (old.get(item.id) === JSON.stringify(item)) continue
      ops.push((b) => b.set(doc(fs, 'households', code, col, item.id), item))
    }
    const ids = new Set(next.map((x) => x.id))
    for (const id of old.keys()) if (!ids.has(id)) ops.push((b) => b.delete(doc(fs, 'households', code, col, id)))
  }
  if (prev && JSON.stringify(prev.locations) !== JSON.stringify(data.locations)) {
    ops.push((b) => b.update(doc(fs, 'households', code), { locations: data.locations }))
  }
  // в одной пачке не больше 500 записей
  for (let i = 0; i < ops.length; i += 400) {
    const b = writeBatch(fs)
    ops.slice(i, i + 400).forEach((op) => op(b))
    await b.commit()
  }
}

/** Создать дом и выгрузить в него всё, что есть на этом телефоне. Возвращает код. */
export async function createHousehold(data: Shared): Promise<string> {
  const u = await user()
  const code = newCode()
  await setDoc(doc(fs, 'households', code), { members: [u.uid], createdAt: Date.now(), locations: data.locations })
  await upload(code, data)
  return code
}

/** Войти в дом по коду. */
export async function joinHousehold(raw: string): Promise<string> {
  const code = cleanCode(raw)
  if (code.length !== 12) throw new Error('Код — 12 букв и цифр')
  const u = await user()
  const snap = await getDoc(doc(fs, 'households', code))
  if (!snap.exists()) throw new Error('Дом с таким кодом не найден')
  if (!(snap.data().members as string[]).includes(u.uid)) {
    await updateDoc(doc(fs, 'households', code), { members: arrayUnion(u.uid) })
  }
  return code
}

export interface Connection {
  push(prev: Shared, next: Shared): void
  close(): void
}

/** Подписка на дом: onData — при любом изменении с любого телефона. */
export async function connect(
  code: string,
  onData: (data: Shared) => void,
  onStatus: (s: 'online' | 'offline' | 'error', error?: string) => void,
): Promise<Connection> {
  await user()
  const got: Partial<Shared> = {}
  const ready = () => got.products && got.shopping && got.recipes && got.locations
  const emit = () => ready() && onData(got as Shared)
  const fail = (e: Error) => onStatus('error', e.message)

  const offs = [
    onSnapshot(
      doc(fs, 'households', code),
      { includeMetadataChanges: true },
      (s) => {
        if (!s.exists()) return fail(new Error('Дом удалён'))
        got.locations = (s.data().locations as Location[]) ?? []
        onStatus(s.metadata.fromCache ? 'offline' : 'online')
        emit()
      },
      fail,
    ),
    ...COLLECTIONS.map((col: Col) =>
      onSnapshot(
        collection(fs, 'households', code, col),
        (s) => {
          const items = s.docs.map((d) => d.data())
          if (col === 'products') got.products = (items as Product[]).sort((a, b) => b.createdAt - a.createdAt)
          if (col === 'shopping') got.shopping = (items as ShoppingItem[]).sort((a, b) => b.createdAt - a.createdAt)
          if (col === 'recipes') got.recipes = (items as Recipe[]).sort((a, b) => a.createdAt - b.createdAt)
          emit()
        },
        fail,
      ),
    ),
  ]

  return {
    push: (prev, next) => void upload(code, next, prev).catch(fail),
    close: () => offs.forEach((off) => off()),
  }
}
