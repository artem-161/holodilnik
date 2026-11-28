import type { ReactNode } from 'react'
import { artFor } from '../lib/art'
import { norm } from '../lib/templates'
import { SHAPES } from './art/shapes'
import type { Recipe } from '../types'

/** Иллюстрации блюд в том же стиле, что и продукты. Холст 48×48. */

const Plate = ({ children }: { children: ReactNode }) => (
  <>
    <ellipse cx="24" cy="30" rx="21" ry="12" fill="#e3e9ee" />
    <ellipse cx="24" cy="28.5" rx="21" ry="12" fill="#fff" />
    <ellipse cx="24" cy="28.5" rx="14" ry="7.5" fill="#f3f6f8" />
    {children}
  </>
)

const Pasta = ({ color = '#f0c45a' }: { color?: string }) => (
  <>
    <path d="M12 28c3-6 9-8 14-6s8 6 4 9-10 3-13 0 0-7 6-7 8 3 6 5" stroke={color} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M14 31c4 2 10 3 16 0M16 25c4-3 10-3 15 0" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M13 28c3-6 9-8 14-6" stroke="#c9952a" strokeWidth=".7" fill="none" opacity=".6" />
  </>
)

const Cup = ({ tea, tag, children }: { tea: string; tag?: string; children?: ReactNode }) => (
  <>
    <path d="M17 9c-2 2 2 4 0 6M23 7c-2 2 2 4 0 6M29 9c-2 2 2 4 0 6" stroke="#c9d3dc" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <ellipse cx="22" cy="41" rx="18" ry="4" fill="#e3e9ee" />
    <path d="M38 22a5 5 0 0 1 0 10" stroke="#fff" strokeWidth="3.4" fill="none" />
    <path d="M38 22a5 5 0 0 1 0 10" stroke="#d5dde5" strokeWidth="1" fill="none" />
    <path d="M8 18h28l-2.5 16a7 7 0 0 1-7 6h-9a7 7 0 0 1-7-6Z" fill="#fff" />
    <path d="M8 18h28l-2.5 16a7 7 0 0 1-7 6h-9a7 7 0 0 1-7-6Z" fill="none" stroke="#d5dde5" strokeWidth="1" />
    <ellipse cx="22" cy="18.5" rx="14" ry="3.2" fill={tea} />
    <ellipse cx="18" cy="18" rx="5" ry="1" fill="#fff" opacity=".25" />
    {tag && (
      <>
        <path d="M30 18c3-3 5-1 7 3" stroke="#b8a888" strokeWidth=".9" fill="none" />
        <rect x="35" y="21" width="7" height="8" rx="1" fill={tag} transform="rotate(12 38 25)" />
      </>
    )}
    {children}
  </>
)

// prettier-ignore
const DISHES: [string[], () => ReactNode][] = [
  [['карбонар'], () => (
    <Plate>
      <ellipse cx="24" cy="28" rx="13" ry="7" fill="#f3dfa8" />
      <path d="M12 28c2-6 9-8.5 14-7s9 5 6 8.5-10 4-13.5.8 0-7.3 6.5-6.8 8 3.4 5.4 5.5" stroke="#f2c766" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M13.5 31c4 2.6 11 3.4 17.5.2M15 24.6c4.5-3.4 11-3.4 16.5-.2M17 33c3 1 8 1.2 11 0" stroke="#efc160" strokeWidth="2.3" fill="none" strokeLinecap="round" />
      <path d="M12 28c2-6 9-8.5 14-7M14 31.4c4 2.4 10 3 16 .4" stroke="#fff4d6" strokeWidth=".8" fill="none" strokeLinecap="round" opacity=".9" />
      <path d="M13.5 31c4 2.6 11 3.4 17.5.2" stroke="#c99a3a" strokeWidth=".6" fill="none" opacity=".5" />
      {[[14.5, 25, 20], [30, 23.5, -15], [19.5, 32, 35], [31.5, 30, 10], [27, 32.5, -30], [17, 22, -10]].map(([x, y, r]) => (
        <g key={`${x}${y}`} transform={`rotate(${r} ${x} ${y})`}>
          <rect x={x - 2.4} y={y - 1.5} width="4.8" height="3" rx=".9" fill="#c9503f" />
          <rect x={x - 2.4} y={y - 1.5} width="4.8" height="1.1" rx=".5" fill="#f4c9b8" />
        </g>
      ))}
      <circle cx="24" cy="26.5" r="4.3" fill="#f39c12" />
      <circle cx="24" cy="26.5" r="4.3" fill="none" stroke="#e08a0b" strokeWidth=".8" />
      <ellipse cx="22.6" cy="25" rx="1.6" ry="1" fill="#fff" opacity=".7" />
      {[[20.5, 21, 0], [28, 27.5, 30], [16.5, 29, -20]].map(([x, y, r]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="3.2" height="1.6" rx=".4" fill="#fbf3dc" stroke="#e6d6a8" strokeWidth=".4" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {[[18, 27], [29, 25.5], [22, 31], [26, 21.5], [33, 28.5], [15, 27.5]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r=".55" fill="#3a3a3a" />)}
      <path d="M31.5 20.5c1.4-1.6 3.4-1.6 4 0-1.4 1.4-3 1.2-4 0Z" fill="#3c9a40" />
      <path d="M31.5 20.5h4" stroke="#2c7a30" strokeWidth=".4" />
    </Plate>
  )],
  [['болоньез'], () => (
    <Plate>
      <Pasta />
      <path d="M17 26c2-4 9-5 13-2 3 2 1 6-4 7-5 1-11-1-9-5Z" fill="#c0392b" />
      {[[20, 26], [25, 25], [27, 28]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="#8a2416" />)}
      <path d="M22 23c1-1 3-1 3 0" stroke="#3c9a40" strokeWidth="1.2" fill="none" />
    </Plate>
  )],
  [['нарезк'], () => (
    <>
      <rect x="3" y="18" width="36" height="22" rx="5" fill="#b07a45" />
      <rect x="3" y="18" width="36" height="20" rx="5" fill="#c99159" />
      <rect x="38" y="25" width="8" height="6" rx="3" fill="#b07a45" />
      <path d="M7 24h28M7 30h28" stroke="#b07a45" strokeWidth=".8" opacity=".5" />
      <path d="M8 34 16 22l6 12Z" fill="#f6c945" /><path d="M8 34l8-12" stroke="#c99a12" strokeWidth=".8" />
      {[[25, 25], [31, 26], [28, 31]].map(([x, y]) => (
        <g key={`${x}${y}`}><circle cx={x} cy={y} r="4" fill="#b0413e" /><circle cx={x - 1} cy={y - 1} r=".8" fill="#f2c6b6" /><circle cx={x + 1.4} cy={y + .8} r=".7" fill="#f2c6b6" /></g>
      ))}
      <ellipse cx="19" cy="34" rx="2.2" ry="1.4" fill="#e8d3a7" /><ellipse cx="22" cy="35.5" rx="2" ry="1.3" fill="#b5763f" />
      <path d="M34 34c0-2 2-4 2-4s2 2 2 4a2 2 0 0 1-4 0Z" fill="#f2a81d" />
    </>
  )],
  [['брауни'], () => (
    <>
      <ellipse cx="24" cy="38" rx="20" ry="5" fill="#e3e9ee" />
      <path d="M7 24 19 18l22 6-12 7Z" fill="#6b3f26" />
      <path d="M7 24v10l22 7v-10Z" fill="#4e2c1a" />
      <path d="M29 31v10l12-7V24Z" fill="#3d2214" />
      <path d="M7 24 19 18l22 6-12 7Z" fill="#7a4a2c" />
      <path d="M10 24c3-1 5 1 8 0s5 1 8 0 5 1 8 0" stroke="#4e2c1a" strokeWidth="1" fill="none" opacity=".6" />
      {[[15, 23], [22, 21], [27, 25], [20, 26]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="2.4" height="1.6" rx=".5" fill="#e8d3a7" transform={`rotate(20 ${x} ${y})`} />)}
      {[[12, 30], [18, 33], [24, 35]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r=".8" fill="#2a160c" />)}
    </>
  )],
  [['салат'], () => (
    <>
      <ellipse cx="24" cy="40" rx="18" ry="3.5" fill="#e3e9ee" />
      <path d="M4 22h40c0 10-8.5 18-20 18S4 32 4 22Z" fill="#f4f7f9" />
      <path d="M33 22h11c0 10-8.5 18-20 18 7-3 9-10 9-18Z" fill="#dde4ea" />
      <ellipse cx="24" cy="22" rx="20" ry="6" fill="#f4f7f9" />
      <ellipse cx="24" cy="22" rx="18" ry="4.8" fill="#eaf0e2" />
      {[[13, 20], [27, 18.5], [21, 23.5]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="3.6" fill="#e5452f" />
          <circle cx={x} cy={y} r="2.3" fill="#f2826e" />
          {[[-0.9, -0.6], [0.9, -0.6], [0, 1]].map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r=".45" fill="#f9e0a2" />)}
        </g>
      ))}
      {[[19, 18], [32, 21], [15, 24.5], [29, 24]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="3" fill="#3f9b3a" />
          <circle cx={x} cy={y} r="2.2" fill="#c9e59a" />
          <circle cx={x} cy={y} r=".9" fill="#e9f5d4" />
        </g>
      ))}
      <path d="M33.5 17.4c1.2-1 2.6-1 3.6 0l-.4 2.6c-1 .5-2 .5-2.8 0Z" fill="#6f9440" />
      <path d="M8.6 21.4c1-1 2.4-1 3.4 0l-.3 2.4c-1 .5-1.9.5-2.7 0Z" fill="#6f9440" />
      <path d="M22 19c1.2-1 3-1.2 4.2-.6.4 1.4-.6 2.6-2 2.8-1.4.2-2.4-.8-2.2-2.2Z" fill="#efdcae" />
      <path d="M35.5 22.6c.6-1.6 2.4-2 3.4-1.2-.2 1.4-1.6 2.3-3.4 1.2Z" fill="#efdcae" />
      <ellipse cx="11" cy="18.6" rx="1.8" ry="1.1" fill="#b5763f" transform="rotate(-20 11 18.6)" />
      <ellipse cx="25" cy="25.6" rx="1.8" ry="1.1" fill="#b5763f" transform="rotate(25 25 25.6)" />
      <path d="M20.5 15.6c1.6-2 5.4-2.2 7 0 .6 1.2-.4 2-3.5 2s-4.2-.8-3.5-2Z" fill="#fbfaf5" />
      <path d="M22 15.4c1-1 3-1.1 4 0" stroke="#fff" strokeWidth=".7" fill="none" />
      {[[23, 16.4], [25.6, 16.2], [17, 22], [30, 19.5], [24.4, 21]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r=".45" fill="#2e7d32" />)}
      <path d="M8 27c3 4 8 7 14 8" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".7" strokeLinecap="round" />
    </>
  )],
  [['рис с тунц', 'тунц'], () => (
    <>
      <path d="M5 24h38c0 10-8 17-19 17S5 34 5 24Z" fill="#2f6fb6" />
      <path d="M5 24h38c0 2-.5 3.5-1 5H6c-.5-1.5-1-3-1-5Z" fill="#1f5aa6" />
      <path d="M8 24c0-6 7-10 16-10s16 4 16 10Z" fill="#fff" />
      {[[13, 21], [18, 18], [24, 17], [30, 19], [34, 22], [16, 23], [27, 22]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="1.4" ry=".8" fill="#e6ecf1" />)}
      <path d="M20 19c2-3 8-3 10 0-1 3-8 4-10 0Z" fill="#e9b7a0" />
      <path d="M22 19c2-1 4-1 6 0" stroke="#c9876b" strokeWidth=".8" fill="none" />
      <path d="M31 17l3-3M33 18l3-2" stroke="#3c9a40" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8 27c4 2 10 3 16 3" stroke="#fff" strokeWidth="1.2" fill="none" opacity=".3" />
    </>
  )],
  [['фриттата'], () => (
    <>
      <rect x="35" y="21" width="12" height="4" rx="2" fill="#3a3f46" transform="rotate(-20 35 23)" />
      <circle cx="21" cy="26" r="17" fill="#3a3f46" />
      <circle cx="21" cy="26" r="14" fill="#f6cf5a" />
      <circle cx="21" cy="26" r="14" fill="none" stroke="#e0a832" strokeWidth="1.5" />
      {[[15, 21], [26, 30], [24, 19]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="3" fill="#e5452f" /><circle cx={x} cy={y} r="1.6" fill="#f08a76" /></g>)}
      {[[13, 30], [28, 24], [19, 33]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="3.6" height="2" rx=".7" fill="#d86a5a" />)}
      {[[18, 26], [24, 25], [16, 17]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}l1.5-1.5`} stroke="#3c9a40" strokeWidth="1.2" strokeLinecap="round" />)}
    </>
  )],
  [['стейк'], () => (
    <>
      <ellipse cx="22" cy="38" rx="20" ry="5" fill="#e3e9ee" />
      <text x="17" y="34" fontSize="24" textAnchor="middle">🥩</text>
      <path d="M32 24h12l-2 16h-8Z" fill="#d8342b" />
      <path d="M32 24h12l-.5 3H32.4Z" fill="#a8241c" />
      {[33.5, 36, 38.5, 41].map((x, i) => <rect key={x} x={x} y={14 + (i % 2) * 3} width="2" height="12" rx=".8" fill="#f6c845" transform={`rotate(${(i - 1.5) * 6} ${x} 24)`} />)}
      <path d="M33 30c2 1 7 1 9 0" stroke="#fff" strokeWidth="1.2" fill="none" />
    </>
  )],
  [['ромашк'], () => (
    <Cup tea="#e9c45a">
      <g transform="translate(22 18)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <ellipse key={r} cx="0" cy="-3.6" rx="1.3" ry="2.6" fill="#fff" transform={`rotate(${r})`} />)}
        <circle r="2" fill="#f6b21b" />
      </g>
    </Cup>
  )],
  [['листов'], () => (
    <>
      <ellipse cx="22" cy="42" rx="17" ry="3.5" fill="#e3e9ee" />
      <path d="M36 22c5-1 8 2 8 5" stroke="#cfe3ef" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M7 24c0 0-3-3-3-6" stroke="#cfe3ef" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M8 22c0-5 6-9 14-9s14 4 14 9v10c0 5-6 9-14 9S8 37 8 32Z" fill="#e8f3f8" opacity=".9" />
      <path d="M9 27h26v5c0 4.5-6 8-13 8s-13-3.5-13-8Z" fill="#8a4f1f" opacity=".85" />
      <path d="M16 31c1-3 4-4 6-3-1 3-4 4-6 3ZM24 34c1-3 4-4 6-3-1 3-4 4-6 3Z" fill="#4e8a3a" />
      <rect x="18" y="9" width="8" height="4" rx="2" fill="#cfe3ef" />
      <path d="M11 23c2-4 6-6 10-6" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".6" strokeLinecap="round" />
    </>
  )],
  [['гринфилд'], () => <Cup tea="#5a2e14" tag="#1e6b45" />],
  [['джулиус', 'майнл'], () => <Cup tea="#4a2410" tag="#8b1d2c" />],
  [['чай'], () => <Cup tea="#5a2e14" tag="#c0392b" />],
  [['кофе'], () => (
    <Cup tea="#c8935a">
      <path d="M12 18.5c3-1 5 1 8 0s5 1 8 0 4 1 6 0" stroke="#8a4f1f" strokeWidth="1.3" fill="none" />
      <path d="M40 34h7l-1.5 6a2 2 0 0 1-2 1.5h-0a2 2 0 0 1-2-1.5Z" fill="#c8742c" />
      <ellipse cx="43.5" cy="34" rx="3.6" ry="1.2" fill="#d5dce3" />
    </Cup>
  )],
]

/** Блюда «из упаковки» рисуем самой упаковкой: Биг Бон — та же миска, полоска по вкусу (курица — зелёная, говядина — красная). */
const PACKAGED = ['биг бон']

export function recipeArt(name: string): (() => ReactNode) | null {
  const n = norm(name)
  if (PACKAGED.some((k) => n.includes(k))) {
    const { shape, paint } = artFor(name)
    return () => SHAPES[shape](paint)
  }
  return DISHES.find(([keys]) => keys.some((k) => n.includes(k)))?.[1] ?? null
}

/** Иконка рецепта: своя иллюстрация, если она есть, иначе выбранный эмодзи. Фриттата L — с плашкой «L». */
export function RecipeIcon({ recipe, size = 40 }: { recipe: Pick<Recipe, 'name' | 'emoji'>; size?: number }) {
  const art = recipeArt(recipe.name)
  const big = /(^|\s)l$/i.test(recipe.name.trim())
  if (!art) return <span className="recipe-emoji">{recipe.emoji}</span>
  return (
    <span className="recipe-art" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden>
        {art()}
        {big && (
          <g>
            <circle cx="40" cy="9" r="7.5" fill="#1fa588" stroke="#fff" strokeWidth="1.5" />
            <text x="40" y="12.6" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff" fontFamily="-apple-system, system-ui, sans-serif">L</text>
          </g>
        )}
      </svg>
    </span>
  )
}
