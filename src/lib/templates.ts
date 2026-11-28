import { CATALOG } from '../data/catalog'
import type { Product } from '../types'
import { daysBetween } from './dates'

export interface Template {
  name: string
  category: string
  location: string
  quantity?: number
  days?: number
  fromHistory: boolean
}

export const norm = (s: string) => s.trim().toLowerCase().replace(/ё/g, 'е')

/** Шаблоны: история покупок важнее встроенного справочника. */
export function allTemplates(products: Product[]): Template[] {
  const byName = new Map<string, Template>()
  for (const c of CATALOG) byName.set(norm(c.name), { ...c, fromHistory: false })
  for (const p of [...products].sort((a, b) => a.createdAt - b.createdAt)) {
    byName.set(norm(p.name), {
      name: p.name,
      category: p.category,
      location: p.location,
      quantity: p.initialQuantity,
      days: p.expiresAt ? Math.max(0, daysBetween(p.purchasedAt, p.expiresAt)) : undefined,
      fromHistory: true,
    })
  }
  return [...byName.values()]
}

export const findTemplate = (name: string, products: Product[]) =>
  allTemplates(products).find((t) => norm(t.name) === norm(name))

export function suggest(query: string, products: Product[], limit = 5): Template[] {
  const q = norm(query)
  if (!q) return []
  const scored: [number, Template][] = []
  for (const t of allTemplates(products)) {
    const n = norm(t.name)
    if (n === q) continue
    let score = n.startsWith(q) ? 3 : n.split(/\s+/).some((w) => w.startsWith(q)) ? 2 : n.includes(q) ? 1 : -1
    if (score < 0) continue
    if (t.fromHistory) score += 2
    scored.push([score, t])
  }
  return scored
    .sort((a, b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name, 'ru'))
    .slice(0, limit)
    .map(([, t]) => t)
}
