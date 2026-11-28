import { addDays, days, daysBetween } from '../lib/dates'

const QUICK = [3, 7, 14, 30]

/** Компактная строка «куплено · годен до» + быстрые сроки. */
export function DateLine(props: {
  purchasedAt: string
  expiresAt: string
  onPurchased: (v: string) => void
  onExpires: (v: string) => void
}) {
  const { purchasedAt, expiresAt } = props
  const life = expiresAt ? daysBetween(purchasedAt, expiresAt) : null
  return (
    <div className="dates">
      <div className="dates-row">
        <label>
          <span>куплено</span>
          <input type="date" value={purchasedAt} onChange={(e) => e.target.value && props.onPurchased(e.target.value)} />
        </label>
        <label>
          <span>годен до{life != null && life >= 0 ? ` · ${days(life)}` : ''}</span>
          <input type="date" value={expiresAt} onChange={(e) => props.onExpires(e.target.value)} />
        </label>
      </div>
      <div className="dates-quick">
        {QUICK.map((d) => {
          const v = addDays(purchasedAt, d)
          return (
            <button type="button" key={d} className={expiresAt === v ? 'on' : ''} onClick={() => props.onExpires(v)}>
              +{d} дн
            </button>
          )
        })}
        <button type="button" className={!expiresAt ? 'on' : ''} onClick={() => props.onExpires('')}>
          без срока
        </button>
      </div>
    </div>
  )
}
