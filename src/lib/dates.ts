export function toISO(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function parseISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const todayISO = () => toISO(new Date())

export function addDays(iso: string, n: number): string {
  const d = parseISO(iso)
  d.setDate(d.getDate() + n)
  return toISO(d)
}

export function daysBetween(a: string, b: string): number {
  return Math.round((parseISO(b).getTime() - parseISO(a).getTime()) / 86_400_000)
}

export const daysUntil = (iso: string) => daysBetween(todayISO(), iso)

export function plural(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n) % 100
  const b = a % 10
  if (a > 10 && a < 20) return many
  if (b > 1 && b < 5) return few
  if (b === 1) return one
  return many
}

export const days = (n: number) => `${n} ${plural(n, 'день', 'дня', 'дней')}`

export function formatShort(iso: string): string {
  return parseISO(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
}

export type ExpiryLevel = 'expired' | 'today' | 'soon' | 'ok' | 'none'

export function expiryLevel(expiresAt: string | undefined, warnDays: number): ExpiryLevel {
  if (!expiresAt) return 'none'
  const n = daysUntil(expiresAt)
  if (n < 0) return 'expired'
  if (n === 0) return 'today'
  if (n <= warnDays) return 'soon'
  return 'ok'
}

export function expiryLabel(expiresAt: string): string {
  const n = daysUntil(expiresAt)
  if (n < -1) return `${days(-n)} назад`
  if (n === -1) return 'вчера'
  if (n === 0) return 'сегодня'
  if (n === 1) return 'завтра'
  if (n <= 14) return `${days(n)}`
  return `до ${formatShort(expiresAt)}`
}
