import { IconPlus } from './Icons'

export function Fab({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" className="fab" onClick={onClick} aria-label={label}>
      <IconPlus width={26} height={26} strokeWidth={2.4} />
    </button>
  )
}
