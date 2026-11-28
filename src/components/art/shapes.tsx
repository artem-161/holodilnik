/**
 * Собственные иконки продуктов. Холст 48×48, плоский стиль с мягким объёмом:
 * основной цвет, тень справа, блик слева, подпись на этикетке.
 */
import type { ReactNode } from 'react'

export interface Paint {
  main: string
  dark: string
  light: string
  accent: string
  label?: string
  ink: string
}

const Label = ({ x = 24, y, text, ink, size = 9 }: { x?: number; y: number; text?: string; ink: string; size?: number }) =>
  text ? (
    <text x={x} y={y} textAnchor="middle" fontSize={text.length > 3 ? size - 2.5 : text.length > 2 ? size - 1.5 : size} fontWeight="800" fill={ink} fontFamily="-apple-system, system-ui, sans-serif">
      {text}
    </text>
  ) : null

const Shine = ({ d, o = 0.45 }: { d: string; o?: number }) => <path d={d} fill="#fff" opacity={o} />
const SILVER = '#d5dce3'
const SILVER_D = '#9aa6b2'

/* ---------- пасты Барилла: коробка с окошком и рисунком ---------- */
const PastaBox = (p: Paint, glyph: ReactNode) => (
  <>
    <path d="M10 13 15 8h24l-5 5Z" fill={p.light} />
    <path d="M34 13 39 8v28l-5 5Z" fill={p.dark} />
    <rect x="10" y="13" width="24" height="28" rx="1.5" fill={p.main} />
    <rect x="13" y="17" width="18" height="17" rx="3" fill="#fff" />
    <g>{glyph}</g>
    <rect x="13" y="36" width="18" height="3" rx="1.5" fill={p.accent} />
  </>
)

/* ---------- пакетик специй ---------- */
const Sachet = (p: Paint, picture?: ReactNode) => (
  <>
    <rect x="11" y="7" width="26" height="36" rx="2" fill={p.main} />
    <path d="M11 7h26v5l-2.2-1.5-2.2 1.5-2.2-1.5-2.2 1.5-2.2-1.5-2.2 1.5-2.2-1.5-2.2 1.5-2.2-1.5-2.2 1.5-2.4-1.5Z" fill={p.dark} />
    <path d="M31 7h6v36h-6Z" fill={p.dark} opacity=".2" />
    <rect x="11" y="15" width="26" height="9" fill={p.accent} />
    <Label y={22} text={p.label} ink="#fff" size={7.5} />
    {picture ?? <circle cx="24" cy="33" r="5" fill={p.light} />}
    <Shine d="M13 14h1.4v26H13Z" />
  </>
)

/* ---------- выдавливающийся дой-пак (кетчуп, майонез, сгущёнка) ---------- */
const Squeeze = (p: Paint) => (
  <>
    <path d="M13 13 31 9l5 6v25a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V16a3 3 0 0 1 1-3Z" fill={p.main} />
    <rect x="30" y="4" width="7" height="8" rx="2" fill={p.accent} transform="rotate(35 33 8)" />
    <path d="M30 15h6v25a3 3 0 0 1-3 3h-3Z" fill={p.dark} opacity=".25" />
    <rect x="14" y="23" width="20" height="12" rx="2" fill={p.accent} />
    <Label y={32} text={p.label} ink="#fff" size={8} />
    <Shine d="M14 17h1.5v22H14Z" />
  </>
)

/* ---------- стеклянная бутылка, сужающаяся кверху ---------- */
const Glass = (p: Paint, w = 9) => (
  <>
    <rect x="21" y="2" width="6" height="4" rx="1" fill={p.accent} />
    <path d={`M21.5 6h5v8c0 3 ${w - 2.5} 5 ${w - 2.5} 10v18a2 2 0 0 1-2 2H${24 - w + 2}a2 2 0 0 1-2-2V24c0-5 ${w - 2.5}-7 ${w - 2.5}-10Z`} fill={p.main} />
    <path d={`M26.5 14c0 3 ${w - 2.5} 5 ${w - 2.5} 10v18a2 2 0 0 1-2 2h-2Z`} fill={p.dark} opacity=".3" />
    <rect x={24 - w} y="27" width={w * 2} height="10" fill={p.accent} />
    <Label y={34.5} text={p.label} ink="#fff" size={7} />
    <Shine d={`M${24 - w + 2} 24h1.4v17h-1.4Z`} o={0.55} />
  </>
)

/* ---------- пластиковая бутылка воды ---------- */
const Water = (p: Paint, x0: number, w: number, top: number) => (
  <>
    <rect x={24 - 3} y={top - 5} width="6" height="4" rx="1" fill={p.accent} />
    <path d={`M${24 - 2.5} ${top - 1}h5v3c${w / 2 - 2.5} 1 ${w / 2 - 2.5} 3 ${w / 2 - 2.5} 6v${42 - top - 8}a2 2 0 0 1-2 2H${x0 + 2}a2 2 0 0 1-2-2V${top + 8}c0-3 0-5 ${w / 2 - 2.5}-6Z`} fill={p.main} />
    <path d={`M${x0} ${top + 10}h${w}M${x0} ${top + 36 - top / 2}h${w}`} stroke={p.dark} strokeWidth="1" opacity=".35" />
    <rect x={x0} y={(top + 44) / 2 - 1} width={w} height="7" fill={p.accent} />
    <Label y={(top + 44) / 2 + 4.8} text={p.label} ink="#fff" size={6.5} />
    <Shine d={`M${x0 + 1.5} ${top + 8}h1.2v${42 - top - 10}h-1.2Z`} o={0.6} />
  </>
)

/* ---------- плоский пакет-брикет (мука, смеси) ---------- */
const Brick = (p: Paint) => (
  <>
    <path d="M12 9h24l-2 4H14Z" fill={p.dark} />
    <rect x="12" y="13" width="24" height="30" rx="2" fill={p.main} />
    <path d="M30 13h6v28a2 2 0 0 1-2 2h-4Z" fill={p.dark} opacity=".2" />
    <rect x="12" y="17" width="24" height="9" fill={p.accent} />
    <Label y={24.2} text={p.label} ink="#fff" size={7.5} />
    <circle cx="24" cy="34" r="4.5" fill={p.light} />
    <Shine d="M14 15h1.4v25H14Z" />
  </>
)

export const SHAPES = {
  /* ===== молочка ===== */
  carton: (p: Paint) => (
    <>
      <path d="M14 17 19 8h10l5 9Z" fill={p.light} />
      <path d="M19 8h10V5H19Z" fill={p.dark} />
      <rect x="14" y="17" width="20" height="26" rx="2" fill={p.main} />
      <path d="M28 17h6v24a2 2 0 0 1-2 2h-4Z" fill={p.dark} opacity=".25" />
      <rect x="14" y="24" width="20" height="12" fill={p.accent} />
      <Label y={33} text={p.label} ink="#fff" />
      <Shine d="M15.5 19h1.5v20h-1.5Z" />
    </>
  ),
  cupLow: (p: Paint) => (
    <>
      <path d="M8 23h32l-2.5 14a3 3 0 0 1-3 2.5h-21a3 3 0 0 1-3-2.5Z" fill={p.main} />
      <path d="M32 23h8l-2.5 14a3 3 0 0 1-3 2.5H32Z" fill={p.dark} opacity=".2" />
      <rect x="6" y="18" width="36" height="6" rx="3" fill={p.accent} />
      <rect x="6" y="18" width="36" height="2.2" rx="1.1" fill="#fff" opacity=".35" />
      <Label y={34.5} text={p.label} ink={p.ink} size={9} />
      <Shine d="M10.5 26h1.5l1.4 10h-1.5Z" />
    </>
  ),
  cup: (p: Paint) => (
    <>
      <path d="M11 17h26l-3 24a3 3 0 0 1-3 2.6H17a3 3 0 0 1-3-2.6Z" fill={p.main} />
      <path d="M30 17h7l-3 24a3 3 0 0 1-3 2.6h-2Z" fill={p.dark} opacity=".25" />
      <rect x="9" y="12" width="30" height="6" rx="3" fill={p.accent} />
      <Label y={34} text={p.label} ink={p.ink} size={10} />
      <Shine d="M13.5 20h1.6l2 19h-1.6Z" />
    </>
  ),
  drink: (p: Paint) => (
    <>
      <rect x="20" y="2" width="8" height="5" rx="1.5" fill={p.accent} />
      <path d="M20.5 7h7v3c2.5 1 3.5 3 3.5 5.5V42a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2V15.5c0-2.5 1-4.5 3.5-5.5Z" fill={p.main} />
      <path d="M27.5 10c2.5 1 3.5 3 3.5 5.5V42a2 2 0 0 1-2 2h-1.5Z" fill={p.dark} opacity=".25" />
      <rect x="17" y="22" width="14" height="13" fill={p.accent} />
      <Label y={31} text={p.label} ink="#fff" size={7} />
      <Shine d="M18.5 16h1.3v24h-1.3Z" />
    </>
  ),
  wheel: (p: Paint) => (
    <>
      <path d="M6 22v10c0 4 8 7 18 7s18-3 18-7V22Z" fill={p.accent} />
      <path d="M6 22v10c0 4 8 7 18 7V29Z" fill={p.dark} opacity=".15" />
      <ellipse cx="24" cy="22" rx="18" ry="7" fill={p.main} />
      <path d="M24 22 42 22c0 2-2 3.6-5 5L24 22Z" fill={p.light} />
      <path d="M24 22l13 5v9l-13-5Z" fill={p.main} />
      <path d="M24 22l13 5" stroke={p.dark} strokeWidth=".8" opacity=".5" />
      <ellipse cx="24" cy="22" rx="18" ry="7" fill="none" stroke={p.accent} strokeWidth="1.5" />
      <Label x={15} y={33} text={p.label} ink="#fff" size={6.5} />
    </>
  ),
  tubRect: (p: Paint) => (
    <>
      <rect x="5" y="20" width="38" height="17" rx="2.5" fill={p.main} />
      <path d="M37 20h3.5a2.5 2.5 0 0 1 2.5 2.5v12a2.5 2.5 0 0 1-2.5 2.5H37Z" fill={p.dark} opacity=".2" />
      <rect x="4" y="15" width="40" height="7" rx="2" fill={p.accent} />
      <rect x="4" y="15" width="40" height="2.4" rx="1.2" fill="#fff" opacity=".35" />
      <Label y={33.5} text={p.label} ink={p.ink} size={9} />
    </>
  ),
  bar: (p: Paint) => (
    <g transform="rotate(-12 24 24)">
      <rect x="6" y="16" width="36" height="17" rx="3" fill={p.main} />
      <rect x="6" y="16" width="7" height="17" rx="2" fill={p.dark} />
      <rect x="35" y="16" width="7" height="17" rx="2" fill={p.dark} />
      <rect x="15" y="19" width="18" height="11" rx="2" fill={p.accent} />
      <Label y={27.5} text={p.label} ink="#fff" size={8} />
    </g>
  ),
  block: (p: Paint) => (
    <>
      <path d="M8 18 14 12h26l-6 6Z" fill={p.light} />
      <path d="M34 18 40 12v18l-6 6Z" fill={p.dark} />
      <rect x="8" y="18" width="26" height="18" rx="2" fill={p.main} />
      <rect x="8" y="18" width="26" height="6" rx="2" fill={p.accent} />
      <Label x={21} y={33} text={p.label} ink={p.ink} size={8} />
    </>
  ),

  /* ===== мясное и рыба ===== */
  eggs: (p: Paint) => (
    <>
      {[12, 24, 36].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={i === 1 ? 19 : 21} rx="5.4" ry="7.2" fill="#f6e7cf" />
          <path d={`M${x + 1.5} ${i === 1 ? 12.2 : 14.2}a5.4 7.2 0 0 1 3.9 ${i === 1 ? 6.8 : 6.8}c0 4-2.4 7.2-5.4 7.2`} fill="#e2c9a4" opacity=".55" />
          <ellipse cx={x} cy={i === 1 ? 19 : 21} rx="5.4" ry="7.2" fill="none" stroke="#c9ad85" strokeWidth=".9" />
          <ellipse cx={x - 2} cy={i === 1 ? 15.5 : 17.5} rx="1.4" ry="2.4" fill="#fff" opacity=".85" />
        </g>
      ))}
      <path d="M4 25c2.5 0 3 3 8 3s5.5-3 6-3h12c.5 0 1 3 6 3s5.5-3 8-3l-2 12a3 3 0 0 1-3 2.5H9a3 3 0 0 1-3-2.5Z" fill={p.main} />
      <path d="M38 27.6c3-.4 3.6-2.6 6-2.6l-2 12a3 3 0 0 1-3 2.5h-1Z" fill={p.dark} opacity=".3" />
      <path d="M4 25c2.5 0 3 3 8 3s5.5-3 6-3h12c.5 0 1 3 6 3s5.5-3 8-3" stroke={p.dark} strokeWidth="1.2" fill="none" />
      <Label y={36.2} text={p.label} ink="#fff" size={7} />
    </>
  ),
  baconPack: (p: Paint) => (
    <g transform="rotate(-8 24 24)">
      <rect x="3" y="15" width="42" height="18" rx="3" fill="#eef2f5" />
      <path d="M6 19c4-2 6 2 10 0s6 2 10 0 6 2 10 0 4 1 6 0" stroke={p.main} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M6 25c4-2 6 2 10 0s6 2 10 0 6 2 10 0 4 1 6 0" stroke={p.main} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M6 19c4-2 6 2 10 0s6 2 10 0 6 2 10 0 4 1 6 0M6 25c4-2 6 2 10 0s6 2 10 0 6 2 10 0 4 1 6 0" stroke="#fff" strokeWidth="1" fill="none" opacity=".8" />
      <rect x="3" y="29" width="42" height="4" rx="2" fill={p.accent} />
      <rect x="3" y="15" width="42" height="2" rx="1" fill="#fff" opacity=".7" />
    </g>
  ),
  slices: (p: Paint) => (
    <>
      <rect x="5" y="13" width="38" height="25" rx="4" fill="#dfe6ec" />
      <rect x="7" y="15" width="34" height="21" rx="3" fill="#f4f7f9" />
      {[12, 18, 24, 30, 36].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="25" rx="6" ry="8.5" fill={p.main} />
          <ellipse cx={x} cy="25" rx="6" ry="8.5" fill="none" stroke={p.dark} strokeWidth=".8" opacity=".5" />
          <ellipse cx={x - 1.5} cy="22" rx="2" ry="3" fill="#fff" opacity=".35" />
        </g>
      ))}
      <rect x="13" y="36" width="22" height="6" rx="2" fill={p.accent} />
      <Label y={40.8} text={p.label} ink="#fff" size={6} />
    </>
  ),
  sausage: (p: Paint) => (
    <g transform="rotate(-28 24 24)">
      <rect x="4" y="18.5" width="40" height="11" rx="5.5" fill={p.main} />
      <rect x="6" y="20" width="36" height="2.2" rx="1.1" fill="#fff" opacity=".3" />
      <rect x="4" y="26" width="40" height="3.5" rx="1.75" fill={p.dark} opacity=".35" />
      {[12, 19, 27, 34].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 22.5 : 25} r="1.1" fill={p.light} />)}
      <rect x="1" y="22" width="4" height="4" rx="1" fill={p.accent} />
      <rect x="43" y="22" width="4" height="4" rx="1" fill={p.accent} />
    </g>
  ),
  sujuk: (p: Paint) => (
    <g transform="rotate(-10 24 24)">
      <path d="M41 18.5H15a5.5 5.5 0 0 0 0 11h26" stroke={p.dark} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M41 18.5H15a5.5 5.5 0 0 0 0 11h26" stroke={p.main} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M13 24h28" stroke={p.dark} strokeWidth="1.3" />
      <path d="M41 18.5H15a5.5 5.5 0 0 0 0 11h26" stroke={p.light} strokeWidth="1.1" fill="none" strokeDasharray="0.8 2.8" opacity=".7" />
      <path d="M40 15.6H15.5" stroke="#fff" strokeWidth="1.3" fill="none" opacity=".35" strokeLinecap="round" />
      <path d="M43 16v5M43 27v5" stroke={p.accent} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M44 18.5c2 0 3 1 3.5 2.5M44 29.5c2 0 3-1 3.5-2.5" stroke="#d9c7a6" strokeWidth="1" fill="none" strokeLinecap="round" />
    </g>
  ),
  steakEmoji: () => (
    <text x="24" y="37" fontSize="34" textAnchor="middle">🥩</text>
  ),
  cutlets: (p: Paint) => (
    <>
      <rect x="4" y="14" width="40" height="25" rx="4" fill="#dfe6ec" />
      <rect x="6" y="16" width="36" height="21" rx="3" fill="#f4f7f9" />
      {[[14, 24], [26, 22.5], [36, 26], [19, 31.5], [31, 32]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <ellipse cx={x} cy={y + 1} rx="6.4" ry="4.6" fill={p.dark} />
          <ellipse cx={x} cy={y} rx="6.4" ry="4.4" fill={p.main} />
          {[[-2.5, -1], [1.5, -1.6], [2.8, 1], [-1, 1.4], [0, -.1]].map(([dx, dy]) => (
            <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r=".6" fill={p.light} opacity=".8" />
          ))}
          <ellipse cx={x - 2} cy={y - 2} rx="2.4" ry="1" fill="#fff" opacity=".3" />
        </g>
      ))}
      <rect x="13" y="37" width="22" height="6" rx="2" fill={p.accent} />
      <Label y={41.8} text={p.label} ink="#fff" size={6} />
    </>
  ),
  steak: (p: Paint) => (
    <>
      <path d="M6 22c0-6 5-10 12-10 5 0 7 2 11 2 6 0 13 3 13 10 0 9-9 14-20 14C12 38 6 32 6 22Z" fill="#f5e6d3" />
      <path d="M9 22c0-4.5 4-7.5 9.5-7.5 4.5 0 6.5 2 10.5 2 5 0 10.5 2.5 10.5 7.5 0 7-7.5 11-17.5 11C13.5 35 9 30.5 9 22Z" fill={p.main} />
      <path d="M13 20c3 0 4 2 7 1M24 18c2 1 5 0 7 2M15 28c3-1 5 1 8 0M27 27c2 0 4 1 6 0" stroke="#f5d6c6" strokeWidth="1.1" fill="none" strokeLinecap="round" opacity=".75" />
      <path d="M24 20c3 1 5 4 4 8" stroke={p.dark} strokeWidth="1.2" fill="none" opacity=".5" />
      <path d="M26 31c4 1 9 0 12-3" stroke={p.dark} strokeWidth="2.4" fill="none" opacity=".35" strokeLinecap="round" />
      <Shine d="M11 19c2-3 5-4 8-4-3 1-5 3-7 5Z" o={0.3} />
    </>
  ),
  fishSteak: (p: Paint) => (
    <>
      <path d="M8 16c0-5 5-8 10-6 3 1 4 3 6 3s3-2 6-3c5-2 10 1 10 6 0 9-6 19-16 22C14 35 8 25 8 16Z" fill={p.main} />
      <path d="M8 16c0-5 5-8 10-6 3 1 4 3 6 3s3-2 6-3c5-2 10 1 10 6 0 9-6 19-16 22C14 35 8 25 8 16Z" fill="none" stroke="#6c7a86" strokeWidth="2" />
      <path d="M12 15c3 1 5 4 5 8M36 15c-3 1-5 4-5 8M14 24c3 1 5 4 6 7M34 24c-3 1-5 4-6 7M17 12c2 1 4 3 4 6M31 12c-2 1-4 3-4 6" stroke="#fff" strokeWidth="1.3" fill="none" opacity=".7" />
      <path d="M24 13v6" stroke="#f3efe6" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  shrimp: (p: Paint) => (
    <>
      <path d="M34 14C26 6 10 10 10 22c0 8 6 12 13 12" stroke={p.main} strokeWidth="9" fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={['M30 9.5c1 3 0 6-2 8', 'M22 8.5c0 3-1 6-3 8', 'M14 13c1 3 2 5 4 6', 'M10.5 22c2 1 5 1 7 0'][i]} stroke={p.dark} strokeWidth="1.1" fill="none" opacity=".55" />
      ))}
      <path d="M22 31l-7 7 9-1 1-6Z" fill={p.dark} />
      <path d="M36 12c4-2 8-1 10 2M36 14c4 0 7 2 8 5" stroke={p.dark} strokeWidth="1" fill="none" />
      <circle cx="34" cy="15" r="1.3" fill="#222" />
    </>
  ),
  dumpling: (_p: Paint) => (
    <>
      {[[15, 30, -15], [33, 30, 15], [24, 18, 0]].map(([x, y, r]) => (
        <g key={`${x}${y}`} transform={`rotate(${r} ${x} ${y})`}>
          <path d={`M${x - 9} ${y}c0-6 4-9 9-9s9 3 9 9c0 3-4 5-9 5s-9-2-9-5Z`} fill="#fbf4e6" />
          <path d={`M${x - 9} ${y}c0-6 4-9 9-9s9 3 9 9c0 3-4 5-9 5s-9-2-9-5Z`} fill="none" stroke="#dcc9a8" strokeWidth="1" />
          <path d={`M${x - 7} ${y + 1}c2-2 5-2 7 0 2-2 5-2 7 0`} stroke="#dcc9a8" strokeWidth="1.2" fill="none" />
          <ellipse cx={x - 3} cy={y - 4} rx="2.5" ry="1.2" fill="#fff" />
        </g>
      ))}
    </>
  ),
  vareniki: (p: Paint) => (
    <>
      {[[16, 31, -12], [32, 31, 12], [24, 19, 0]].map(([x, y, r]) => (
        <g key={`${x}${y}`} transform={`rotate(${r} ${x} ${y})`}>
          <path d={`M${x - 11} ${y + 3}c0-8 5-12 11-12s11 4 11 12Z`} fill="#fbf4e6" />
          <path d={`M${x - 11} ${y + 3}c0-8 5-12 11-12s11 4 11 12`} fill="none" stroke="#dcc9a8" strokeWidth="1" />
          <path d={`M${x - 10} ${y + 2.4}c0-7 4.6-10.6 10-10.6s10 3.6 10 10.6`} fill="none" stroke="#e6d3b0" strokeWidth="1.6" strokeDasharray="1.2 1.4" />
          <path d={`M${x - 11} ${y + 3}h22`} stroke="#dcc9a8" strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx={x - 4} cy={y - 4} rx="3" ry="1.3" fill="#fff" />
        </g>
      ))}
      <g transform="translate(37 8)">
        <path d="M-6 0a6 4.5 0 0 1 12 0Z" fill={p.main} />
        <rect x="-2" y="-.4" width="4" height="5" rx="1.4" fill={p.light} />
        <circle cx="-2.5" cy="-1.6" r=".9" fill="#fff" opacity=".5" />
      </g>
    </>
  ),
  bellPepper: (p: Paint) => (
    <>
      <path d="M24 13c-2-1-6-1.6-9 .4C10 16.6 9.6 25 11 31c1.4 6 5 10 8 10 2 0 3.2-1.4 5-1.4s3 1.4 5 1.4c3 0 6.6-4 8-10 1.4-6 1-14.4-4-17.6-3-2-7-1.4-9-.4Z" fill={p.main} />
      <path d="M24 14c-1.6 4-1.8 18 0 25.6" stroke={p.dark} strokeWidth="1.2" fill="none" opacity=".45" />
      <path d="M33 13.4c5 3.2 5.4 11.6 4 17.6-1.4 6-5 10-8 10 3-3 5.4-8.6 5.6-14.4.2-5-.6-10.2-1.6-13.2Z" fill={p.dark} opacity=".35" />
      <path d="M14 19c-1.4 3.4-1.4 8-.6 11.6" stroke="#fff" strokeWidth="1.8" fill="none" opacity=".5" strokeLinecap="round" />
      <path d="M18 14c2-1.6 4-2 6-1.6s4 .2 6 1.6c-2 .8-4 1-6 .4s-4 0-6-.4Z" fill={p.accent} />
      <path d="M24 13c0-3 1-5.4 3.4-7" stroke={p.accent} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </>
  ),
  mandarin: (p: Paint) => (
    <>
      <ellipse cx="24" cy="27" rx="16" ry="14" fill={p.main} />
      <path d="M34 15.6c5 3 7 8 6 13-1.6 7.4-8 11.6-15 12.4 7-3 11-8 11.2-14 .2-4-1-8-2.2-11.4Z" fill={p.dark} opacity=".3" />
      {[[17, 22], [22, 30], [29, 24], [15, 31], [31, 33], [24, 21]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r=".7" fill={p.dark} opacity=".35" />)}
      <path d="M12 23c1-4 4-7 8-8" stroke="#fff" strokeWidth="2" fill="none" opacity=".45" strokeLinecap="round" />
      <circle cx="24" cy="13.6" r="1.6" fill={p.dark} />
      <path d="M24.6 13c3-4.6 8-5.4 11-4-2.4 3.6-6.6 5-11 4Z" fill={p.accent} />
      <path d="M25 12.8c3-2 6-2.8 9-3.2" stroke={p.dark} strokeWidth=".6" fill="none" opacity=".4" />
    </>
  ),
  potato: (p: Paint) => (
    <>
      <path d="M8 27c-1-8 6-15 15-15 10 0 17 5 17 12 0 9-7 14-16 14S9 34 8 27Z" fill={p.main} />
      <path d="M32 14c5 2 8 6 8 10 0 9-7 14-16 14 9-3 13-10 8-24Z" fill={p.dark} opacity=".3" />
      {[[16, 20], [27, 18], [20, 30], [33, 27]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="1.4" ry=".9" fill={p.dark} />)}
      {[[13, 26], [24, 24], [29, 32]].map(([x, y]) => <circle key={x} cx={x} cy={y} r=".7" fill={p.light} />)}
      <ellipse cx="15" cy="19" rx="3.5" ry="2" fill="#fff" opacity=".3" transform="rotate(-25 15 19)" />
    </>
  ),
  round: (p: Paint) => (
    <>
      <circle cx="24" cy="27" r="15" fill={p.main} />
      <path d="M33 16a15 15 0 0 1 0 22 15 15 0 0 1-12 3c8-2 13-9 12-25Z" fill={p.dark} opacity=".3" />
      <ellipse cx="18" cy="21" rx="4" ry="2.6" fill="#fff" opacity=".5" transform="rotate(-35 18 21)" />
      <path d="M24 12c0-3 1-5 3-6" stroke="#6b4a2b" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M26 10c3-3 7-3 9-1-3 2-6 3-9 1Z" fill={p.accent} />
    </>
  ),
  apple: (p: Paint) => (
    <>
      <path d="M24 15c-4-3-14-3-15 8-1 9 5 19 10 19 2 0 3-1 5-1s3 1 5 1c5 0 11-10 10-19-1-11-11-11-15-8Z" fill={p.main} />
      <path d="M33 14c5 2 7 6 6 12-1 7-5 15-10 16 6-6 8-16 4-28Z" fill={p.dark} opacity=".3" />
      <ellipse cx="16" cy="22" rx="3" ry="4.5" fill="#fff" opacity=".45" transform="rotate(20 16 22)" />
      <path d="M24 15c0-4 1-7 3-9" stroke="#6b4a2b" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M26 10c3-3 8-3 10 0-3 2-7 2-10 0Z" fill={p.accent} />
    </>
  ),
  lemon: (p: Paint) => (
    <>
      <path d="M5 25c1-2 3-3 4-3 3-7 9-10 15-10s12 3 15 10c1 0 3 1 4 3-1 2-3 3-4 3-3 7-9 10-15 10S12 35 9 28c-1 0-3-1-4-3Z" fill={p.main} />
      <path d="M30 13c5 2 8 6 9 9 1 0 3 1 4 3-1 2-3 3-4 3-3 7-9 10-15 10 8-4 11-14 6-25Z" fill={p.dark} opacity=".25" />
      {[[16, 20], [22, 30], [30, 19], [33, 29], [19, 25]].map(([x, y]) => <circle key={x} cx={x} cy={y} r=".7" fill={p.dark} opacity=".4" />)}
      <ellipse cx="17" cy="19" rx="4" ry="2" fill="#fff" opacity=".5" transform="rotate(-20 17 19)" />
    </>
  ),
  carrot: (p: Paint) => (
    <g transform="rotate(35 24 24)">
      <path d="M18 14h12c0 10-2 22-5 29-.5 1-1.5 1-2 0-3-7-5-19-5-29Z" fill={p.main} />
      <path d="M26 14h4c0 10-2 22-5 29Z" fill={p.dark} opacity=".25" />
      <path d="M19 20h3M20 27h3M21 34h2.5M26 23h2M25 31h2" stroke={p.dark} strokeWidth="1.1" strokeLinecap="round" opacity=".5" />
      <path d="M24 14c-1-5-4-9-7-10 1 4 3 7 7 10Zm0 0c0-6 1-10 3-12 1 4 0 8-3 12Zm0 0c2-4 5-7 9-7-2 3-5 6-9 7Z" fill={p.accent} />
    </g>
  ),
  cucumber: (p: Paint) => (
    <g transform="rotate(-30 24 24)">
      <path d="M5 24c0-4 3-7 7-7h24c4 0 7 3 7 7s-3 7-7 7H12c-4 0-7-3-7-7Z" fill={p.main} />
      <path d="M8 28c4 2 26 2 32 0-1 2-3 3-4 3H12c-2 0-3-1-4-3Z" fill={p.dark} opacity=".35" />
      {[[11, 21], [17, 23], [23, 20.5], [29, 23], [35, 21], [14, 27], [26, 27], [33, 26.5]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill={p.light} />
      ))}
      <rect x="9" y="19" width="26" height="1.6" rx=".8" fill="#fff" opacity=".3" />
      <path d="M43 24h3" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  onion: (p: Paint) => (
    <>
      <path d="M24 8c-1 4-2 5-6 8-6 4-9 9-9 15 0 8 7 13 15 13s15-5 15-13c0-6-3-11-9-15-4-3-5-4-6-8Z" fill={p.main} />
      <path d="M24 12c-2 6-6 10-6 18s3 12 6 14M24 12c2 6 6 10 6 18s-3 12-6 14" stroke={p.dark} strokeWidth="1.2" fill="none" opacity=".5" />
      <path d="M24 8V3" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="16" cy="28" rx="2" ry="5" fill="#fff" opacity=".35" />
    </>
  ),
  garlic: (p: Paint) => (
    <>
      <path d="M24 9c-2 5-14 10-14 21 0 8 6 12 14 12s14-4 14-12c0-11-12-16-14-21Z" fill={p.main} />
      <path d="M24 13c-4 6-6 12-6 18 0 6 3 10 6 11M24 13c4 6 6 12 6 18 0 6-3 10-6 11" stroke={p.dark} strokeWidth="1.3" fill="none" opacity=".45" />
      <path d="M24 9V4" stroke={p.dark} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  banana: (p: Paint) => (
    <>
      <path d="M8 16c2 14 14 22 30 18-1 4-6 8-14 8C13 42 6 30 8 16Z" fill={p.main} />
      <path d="M8 16c3 10 12 18 30 18" stroke={p.dark} strokeWidth="1.5" fill="none" opacity=".45" />
      <path d="M12 18c4 9 12 15 24 16-1 2-4 3-8 3-10 0-16-8-16-19Z" fill="#fff" opacity=".25" />
      <path d="M7 15l2-4 3 3Z" fill="#5d4523" />
    </>
  ),
  leaf: (p: Paint) => (
    <>
      <path d="M24 44V20" stroke={p.dark} strokeWidth="2" strokeLinecap="round" />
      <path d="M24 26c-10 0-15-7-15-16 9 0 15 6 15 16Zm0 6c9 0 14-6 14-14-8 0-14 5-14 14Z" fill={p.main} />
    </>
  ),

  /* ===== соусы и специи ===== */
  squeeze: Squeeze,
  sachet: (p: Paint) => Sachet(p),
  kotanyi: (p: Paint) =>
    Sachet(p, (
      <>
        <rect x="14" y="27" width="20" height="12" rx="2" fill="#fff" />
        <circle cx="24" cy="33" r="4" fill={p.light} />
        <circle cx="24" cy="33" r="4" fill="none" stroke={p.dark} strokeWidth=".8" />
      </>
    )),
  saltShaker: (_p: Paint) => (
    <>
      <path d="M16 13c0-5 3.5-8 8-8s8 3 8 8Z" fill={SILVER} />
      {[[21, 9], [24, 8], [27, 9], [22.5, 11], [25.5, 11]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r=".8" fill={SILVER_D} />)}
      <rect x="15" y="12.5" width="18" height="3" rx="1" fill={SILVER_D} />
      <path d="M15.5 15.5h17l-2 26a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2Z" fill="#e8f2f8" opacity=".9" />
      <path d="M16.5 27h15l-1.2 14.5a2 2 0 0 1-2 2h-8.6a2 2 0 0 1-2-2Z" fill="#fff" />
      {[[20, 31], [24, 34], [28, 30], [22, 39], [27, 38]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r=".9" fill="#c9d6e0" />)}
      <path d="M18 17h1.4l1.5 23h-1.4Z" fill="#fff" />
    </>
  ),
  dip: (p: Paint) => (
    <>
      <path d="M9 21h30l-2.5 17a2 2 0 0 1-2 1.7H13.5a2 2 0 0 1-2-1.7Z" fill={p.main} />
      <path d="M33 21h6l-2.5 17a2 2 0 0 1-2 1.7H33Z" fill={p.dark} opacity=".25" />
      <path d="M11 26h26M11.6 30h24.8M12.2 34h23.6" stroke={p.dark} strokeWidth=".8" opacity=".35" />
      <rect x="6" y="17" width="36" height="5" rx="1.5" fill={SILVER} />
      <path d="M33 17h9v5h-3l-6-5Z" fill="#fff" />
      <path d="M36 17c3-4 7-5 9-4l-3 5Z" fill={SILVER} stroke={SILVER_D} strokeWidth=".6" />
      <rect x="14" y="25" width="20" height="9" rx="2" fill="#fff" />
      <Label y={32.3} text={p.label} ink={p.dark} size={7.5} />
    </>
  ),
  jarSlim: (p: Paint) => (
    <>
      <rect x="15" y="6" width="18" height="6" rx="1.5" fill={SILVER} />
      <path d="M15 9h18" stroke={SILVER_D} strokeWidth=".8" />
      <path d="M16 12h16a2 2 0 0 1 2 2v26a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V14a2 2 0 0 1 2-2Z" fill="#eef5f8" opacity=".9" />
      <path d="M15.5 16h17v24a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3Z" fill={p.main} />
      <rect x="14" y="22" width="20" height="12" fill={p.accent} />
      <Label y={30.5} text={p.label} ink="#fff" size={8} />
      <Shine d="M16.5 14h1.4v26h-1.4Z" o={0.7} />
    </>
  ),
  tall: (p: Paint) => (
    <>
      <rect x="21" y="2" width="6" height="4" rx="1" fill={p.accent} />
      <rect x="21.5" y="6" width="5" height="10" fill={p.main} />
      <path d="M18 18c0-1.5 1.5-2.5 3.5-2.5h5c2 0 3.5 1 3.5 2.5v24a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2Z" fill={p.main} />
      <path d="M26 15.5c2 0 4 1 4 2.5v24a2 2 0 0 1-2 2h-2Z" fill={p.dark} opacity=".3" />
      <rect x="18" y="25" width="12" height="12" fill={p.accent} />
      <Label y={33.5} text={p.label} ink="#fff" size={6.5} />
      <Shine d="M19.5 19h1.2v21h-1.2Z" />
    </>
  ),
  slim: (p: Paint) => (
    <>
      <rect x="21" y="3" width="6" height="5" rx="1.5" fill={p.accent} />
      <path d="M21 8h6v6c3 1.5 4 3.5 4 6v21a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V20c0-2.5 1-4.5 4-6Z" fill={p.main} />
      <path d="M27 14c3 1.5 4 3.5 4 6v21a3 3 0 0 1-3 3h-1Z" fill={p.dark} opacity=".3" />
      <rect x="17" y="24" width="14" height="13" fill={p.accent} />
      <rect x="17" y="24" width="14" height="2" fill="#fff" opacity=".5" />
      {p.label ? <Label y={33.5} text={p.label} ink="#fff" size={7.5} /> : <circle cx="24" cy="31" r="3.2" fill="#fff" opacity=".85" />}
      <Shine d="M18.5 21h1.4v17h-1.4Z" />
    </>
  ),
  bottle: (p: Paint) => (
    <>
      <rect x="20" y="4" width="8" height="5" rx="1.5" fill={p.accent} />
      <path d="M20 9h8v5c5 2 7 5 7 9v18a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V23c0-4 2-7 7-9Z" fill={p.main} />
      <path d="M29 15c4 2 6 5 6 8v18a3 3 0 0 1-3 3h-3Z" fill={p.dark} opacity=".3" />
      <rect x="13" y="25" width="22" height="12" fill={p.accent} />
      <Label y={34} text={p.label} ink="#fff" />
      <Shine d="M15.5 22h1.6v17h-1.6Z" />
    </>
  ),
  jar: (p: Paint) => (
    <>
      <rect x="13" y="7" width="22" height="7" rx="2" fill={p.accent} />
      <rect x="11" y="14" width="26" height="30" rx="6" fill={p.main} />
      <path d="M30 14h1a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-1Z" fill={p.dark} opacity=".3" />
      <rect x="11" y="22" width="26" height="13" fill="#fff" opacity=".9" />
      <Label y={31.5} text={p.label} ink={p.ink} />
      <Shine d="M13.5 17h1.6v24h-1.6Z" />
    </>
  ),

  /* ===== напитки ===== */
  glass: (p: Paint) => Glass(p, 9),
  glassTall: (p: Paint) => Glass(p, 8),
  soda: (p: Paint) => (
    <>
      <path d="M15 9c0-2 4-3 9-3s9 1 9 3v2H15Z" fill={SILVER} />
      <ellipse cx="24" cy="9" rx="6" ry="1.5" fill={SILVER_D} />
      <path d="M15 11h18l1 3v25l-1 3c0 1.5-4 2.5-9 2.5S15 43.5 15 42l-1-3V14Z" fill={p.main} />
      <path d="M28 11h5l1 3v25l-1 3c0 1-2 2-5 2.3Z" fill={p.dark} opacity=".2" />
      <rect x="14" y="20" width="20" height="14" fill={p.accent} />
      <Label y={30} text={p.label} ink="#fff" size={9} />
      <Shine d="M16.5 14h1.4v26h-1.4Z" />
    </>
  ),
  waterSmall: (p: Paint) => Water(p, 19, 10, 16),
  waterMid: (p: Paint) => Water(p, 16.5, 15, 12),
  jug: (p: Paint) => (
    <>
      <rect x="11" y="6" width="7" height="5" rx="1.5" fill={p.accent} />
      <path d="M26 7h9a4 4 0 0 1 4 4v5h-5v-4h-8Z" fill={p.main} />
      <path d="M8 14c0-2 2-4 4-4h3v1h3v-1h18c2 0 4 2 4 4v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4Z" fill={p.main} />
      <path d="M8 22h32M8 30h32" stroke={p.dark} strokeWidth="1" opacity=".3" />
      <rect x="8" y="24" width="32" height="8" fill={p.accent} />
      <Label y={30.6} text={p.label} ink="#fff" size={8} />
      <Shine d="M10.5 14h1.6v26h-1.6Z" o={0.6} />
    </>
  ),
  wine: (p: Paint) => (
    <>
      <rect x="21" y="2" width="6" height="9" rx="1" fill={p.accent} />
      <path d="M21 11h6v4c4 3 5 6 5 10v16a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V25c0-4 1-7 5-10Z" fill={p.main} />
      <path d="M27 15c4 3 5 6 5 10v16a3 3 0 0 1-3 3h-2Z" fill={p.dark} opacity=".35" />
      <rect x="16" y="28" width="16" height="9" fill={p.accent} opacity=".9" />
      <Label y={35} text={p.label} ink="#fff" size={7.5} />
    </>
  ),
  capsule: (p: Paint) => (
    <>
      <path d="M11 20h26l-4 15a4 4 0 0 1-4 3H19a4 4 0 0 1-4-3Z" fill={p.main} />
      <path d="M30 20h7l-4 15a4 4 0 0 1-4 3Z" fill={p.dark} opacity=".3" />
      <path d="M13 26h22" stroke={p.light} strokeWidth="1" opacity=".6" />
      <ellipse cx="24" cy="20" rx="15" ry="4.5" fill={SILVER} />
      <ellipse cx="24" cy="19.5" rx="11" ry="3" fill="#eef2f6" />
      <ellipse cx="24" cy="19.5" rx="11" ry="3" fill="none" stroke={SILVER_D} strokeWidth=".8" />
      <Label y={33} text={p.label} ink="#fff" size={8} />
      <Shine d="M15 23h1.4l2.5 11h-1.4Z" o={0.3} />
    </>
  ),
  teaPouch: (p: Paint) => (
    <>
      <path d="M15 4h18v4H15Z" fill={p.dark} />
      <path d="M15 4h18" stroke={p.dark} strokeWidth="1.5" strokeDasharray="1.5 1.5" />
      <path d="M14 8h20l1 34a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2Z" fill={p.main} />
      <path d="M29 8h5l1 34a2 2 0 0 1-2 2h-3Z" fill={p.dark} opacity=".2" />
      <rect x="17" y="16" width="14" height="14" rx="2" fill="#f3efe0" />
      <path d="M21 26c0-5 3-8 7-8-1 5-3 7-7 8Zm0 0-2 2" stroke="#3f7d3a" strokeWidth="1.3" fill="#7fb36a" />
      <Label y={39} text={p.label} ink="#fff" size={6.5} />
    </>
  ),
  box: (p: Paint) => (
    <>
      <path d="M10 15 16 9h26l-6 6Z" fill={p.light} />
      <path d="M36 15 42 9v26l-6 6Z" fill={p.dark} />
      <rect x="10" y="15" width="26" height="26" rx="1.5" fill={p.main} />
      <rect x="13" y="21" width="20" height="13" rx="2" fill="#fff" opacity=".92" />
      <Label x={23} y={30.5} text={p.label} ink={p.ink} />
    </>
  ),
  teabag: (p: Paint) => (
    <>
      <rect x="17" y="2" width="14" height="7" rx="1.5" fill={p.accent} />
      <path d="M24 9v9" stroke="#9a8a70" strokeWidth="1.2" />
      <path d="M14 18h20l1.5 22a3 3 0 0 1-3 3H15.5a3 3 0 0 1-3-3Z" fill={p.main} />
      <path d="M14 18h20v3H14Z" fill={p.dark} opacity=".35" />
      <path d="M18 25h12M18 30h12M18 35h12" stroke={p.dark} strokeWidth=".8" opacity=".25" />
    </>
  ),

  /* ===== заморозка ===== */
  popsicle: (p: Paint) => (
    <>
      <rect x="21.5" y="32" width="5" height="13" rx="2.5" fill="#d9a35f" />
      <path d="M14 14a10 10 0 0 1 20 0v18a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2Z" fill={p.main} />
      <path d="M14 14a10 10 0 0 1 20 0v4c-3-2-7-1-10 1-3-2-7-3-10-1Z" fill={p.accent} />
      <rect x="16.5" y="15" width="2" height="15" rx="1" fill="#fff" opacity=".4" />
    </>
  ),
  macaron: (p: Paint) => (
    <>
      <path d="M8 21c0-6 7-10 16-10s16 4 16 10Z" fill={p.main} />
      <path d="M8 21h32c0 1-1 2-2 2H10c-1 0-2-1-2-2Z" fill={p.dark} opacity=".4" />
      <path d="M9 23c1 1 2 1 3 0 1 1 2 1 3 0 1 1 2 1 3 0 1 1 2 1 3 0 1 1 2 1 3 0 1 1 2 1 3 0 1 1 2 1 3 0 1 1 2 1 3 0 1 1 2 1 3 0" stroke={p.dark} strokeWidth="1" fill="none" opacity=".5" />
      <rect x="9" y="24" width="30" height="6" rx="3" fill={p.accent} />
      <path d="M9 31c1-1 2-1 3 0 1-1 2-1 3 0 1-1 2-1 3 0 1-1 2-1 3 0 1-1 2-1 3 0 1-1 2-1 3 0 1-1 2-1 3 0 1-1 2-1 3 0 1-1 2-1 3 0" stroke={p.dark} strokeWidth="1" fill="none" opacity=".5" />
      <path d="M8 32c0 5 7 8 16 8s16-3 16-8Z" fill={p.main} />
      <ellipse cx="18" cy="15" rx="5" ry="1.6" fill="#fff" opacity=".45" />
    </>
  ),

  /* ===== сладкое ===== */
  nuts: (p: Paint) => (
    <>
      <ellipse cx="17" cy="30" rx="8" ry="9" fill={p.main} transform="rotate(-20 17 30)" />
      <ellipse cx="31" cy="30" rx="8" ry="9" fill={p.dark} transform="rotate(20 31 30)" />
      <ellipse cx="24" cy="19" rx="8" ry="9" fill={p.light} />
      <path d="M24 11v16M20 14c2 3 2 7 0 10M28 14c-2 3-2 7 0 10" stroke={p.dark} strokeWidth="1.2" fill="none" opacity=".6" />
    </>
  ),
  cashew: (p: Paint) => (
    <>
      {[[0, 0, -20], [10, 12, 25]].map(([dx, dy, r]) => (
        <g key={dx} transform={`translate(${dx} ${dy}) rotate(${r} 18 18)`}>
          <path d="M26 9c-8-4-18 1-18 10 0 6 5 10 10 9 3-1 3-4 1-5-3-1-4-4-2-7 2-3 6-3 9-2 2 1 4-3 0-5Z" fill={p.main} />
          <path d="M24 10c-6-2-13 2-13 8" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".5" strokeLinecap="round" />
          <path d="M18 28c-5 0-9-4-9-9" stroke={p.dark} strokeWidth="1.2" fill="none" opacity=".4" />
        </g>
      ))}
    </>
  ),
  almond: (p: Paint) => (
    <>
      {[[16, 26, -30], [30, 22, 20], [24, 34, 80]].map(([x, y, r]) => (
        <g key={`${x}${y}`} transform={`rotate(${r} ${x} ${y})`}>
          <path d={`M${x} ${y - 10}c5 3 7 7 7 11s-3 6-7 6-7-2-7-6 2-8 7-11Z`} fill={p.main} />
          <path d={`M${x} ${y - 8}c-1 4-1 9 0 14M${x - 3} ${y - 4}c-1 3-1 6 0 9M${x + 3} ${y - 4}c1 3 1 6 0 9`} stroke={p.dark} strokeWidth=".8" fill="none" opacity=".55" />
        </g>
      ))}
    </>
  ),
  pistachio: (p: Paint) => (
    <>
      {[[16, 26, -25], [31, 25, 25]].map(([x, y, r]) => (
        <g key={x} transform={`rotate(${r} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="8" ry="11" fill="#e9dcc0" />
          <ellipse cx={x} cy={y} rx="8" ry="11" fill="none" stroke="#c9b48a" strokeWidth="1" />
          <path d={`M${x - 3} ${y - 9}c-2 5-2 13 0 18h6c2-5 2-13 0-18Z`} fill={p.main} />
          <path d={`M${x - 3} ${y - 9}c-2 5-2 13 0 18`} stroke="#8a5a7a" strokeWidth="1.2" fill="none" />
          <ellipse cx={x + 0.5} cy={y - 3} rx="1.5" ry="3" fill="#fff" opacity=".4" />
        </g>
      ))}
    </>
  ),
  oatCookie: (p: Paint) => (
    <>
      <circle cx="24" cy="25" r="17" fill={p.main} />
      <circle cx="24" cy="25" r="17" fill="none" stroke={p.dark} strokeWidth="1.5" opacity=".5" />
      <path d="M14 18l4 3M28 14l2 5M33 27l-4 2M18 33l3-3M25 24l3 1" stroke={p.dark} strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
      {[[19, 25], [30, 20], [24, 33], [32, 33], [15, 29], [22, 17]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="1.8" ry="1.1" fill={p.light} transform={`rotate(${x * 7} ${x} ${y})`} />
      ))}
    </>
  ),
  cracker: (p: Paint) => (
    <g transform="rotate(-10 24 24)">
      <rect x="7" y="12" width="34" height="24" rx="2" fill={p.main} />
      <rect x="7" y="12" width="34" height="24" rx="2" fill="none" stroke={p.dark} strokeWidth="1.2" opacity=".5" />
      {[13, 20, 27, 34].flatMap((x) => [18, 24, 30].map((y) => <circle key={`${x}${y}`} cx={x + 0.5} cy={y} r="1" fill={p.dark} opacity=".6" />))}
    </g>
  ),
  crackerGlazed: (p: Paint) => (
    <g transform="rotate(-10 24 24)">
      <rect x="7" y="12" width="34" height="24" rx="2" fill={p.main} />
      <path d="M7 24h34v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" fill={p.accent} />
      <path d="M7 24c3 2 6-1 9 1s6-1 9 1 6-1 9 1 5 0 7-1" stroke={p.accent} strokeWidth="2.4" fill="none" />
      <path d="M12 30c4-1 8 1 12 0s8 1 12 0" stroke="#fff" strokeWidth="1" fill="none" opacity=".35" />
      {[13, 20, 27, 34].map((x) => <circle key={x} cx={x + 0.5} cy={17.5} r="1" fill={p.dark} opacity=".6" />)}
    </g>
  ),
  chips: (p: Paint) => (
    <>
      <path d="M11 9c4 1 22 1 26 0l-1 3c2 9 2 20 0 28l1 3c-4-1-22-1-26 0l1-3c-2-8-2-19 0-28Z" fill={p.main} />
      <path d="M11 9c4 1 22 1 26 0l-1 3H12ZM11 43c4-1 22-1 26 0l-1-3H12Z" fill={p.dark} />
      <path d="M31 12c2 9 2 20 0 28h5c2-8 2-19 0-28Z" fill={p.dark} opacity=".25" />
      <rect x="15" y="14" width="18" height="6" rx="3" fill="#e63a2e" />
      <circle cx="24" cy="17" r="4.5" fill="#f6c517" />
      <Label y={19.2} text={p.label} ink="#c0281d" size={6.5} />
      <path d="M16 32c2-6 10-9 16-4-3 6-11 9-16 4Z" fill="#f6d46b" />
      <path d="M18 31c3-3 8-4 12-2" stroke="#d7a93a" strokeWidth="1" fill="none" />
      <circle cx="31" cy="35" r="2.6" fill={p.accent} />
      <Shine d="M13.5 13h1.4v26h-1.4Z" o={0.35} />
    </>
  ),
  tubeCan: (p: Paint) => (
    <>
      <path d="M16 7c0-1.5 3.6-2.5 8-2.5s8 1 8 2.5V41c0 1.5-3.6 2.5-8 2.5s-8-1-8-2.5Z" fill={p.main} />
      <ellipse cx="24" cy="7" rx="8" ry="2.5" fill={SILVER} />
      <path d="M28 9.3c2.4-.5 4-1.3 4-2.3V41c0 1-1.6 1.8-4 2.3Z" fill={p.dark} opacity=".3" />
      <ellipse cx="24" cy="25" rx="6" ry="4" fill="#f6d46b" />
      <path d="M19.5 24c3-2 6-2 9 0" stroke="#d7a93a" strokeWidth="1" fill="none" />
      <rect x="16" y="13" width="16" height="5" fill="#e63a2e" />
      <Label y={17} text={p.label} ink="#fff" size={5.5} />
      <Shine d="M17.5 9h1.2v31h-1.2Z" o={0.35} />
    </>
  ),
  square: (p: Paint) => (
    <>
      <rect x="8" y="8" width="32" height="32" rx="3" fill={p.main} />
      <path d="M32 8h5a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3h-5Z" fill={p.dark} opacity=".25" />
      <rect x="8" y="12" width="32" height="8" fill="#fff" />
      <Label y={18.6} text={p.label} ink={p.dark} size={6.5} />
      <g transform="translate(14 24)">
        {[0, 7, 14].map((x) => [0, 6].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="6" height="5" rx="1" fill="#5a3726" />))}
        <rect x="0" y="0" width="20" height="1" fill="#fff" opacity=".25" />
      </g>
    </>
  ),
  bowl: (p: Paint) => (
    <>
      <path d="M5 21h38l-3.5 15a4 4 0 0 1-4 3h-23a4 4 0 0 1-4-3Z" fill={p.main} />
      <path d="M35 21h8l-3.5 15a4 4 0 0 1-4 3H35Z" fill={p.dark} opacity=".25" />
      <rect x="3" y="16" width="42" height="7" rx="3.5" fill="#f2f4f6" />
      <rect x="3" y="16" width="42" height="7" rx="3.5" fill="none" stroke={p.accent} strokeWidth="1.4" />
      <rect x="12" y="26" width="24" height="8" rx="2" fill={p.accent} />
      <Label y={32.4} text={p.label} ink="#fff" size={7} />
    </>
  ),
  toast: (p: Paint) => (
    <>
      <g transform="translate(1 4) scale(.88)">
        <path d="M3 21c0-5 3-8 7-8h16c4 0 6 3 6 8v17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" fill={p.dark} />
        <path d="M5 22c0-4 2-6.5 5-6.5h15c3 0 5 2.5 5 6.5v16H5Z" fill={p.main} />
        {[[11, 24], [18, 30], [24, 23], [13, 34], [26, 34], [20, 20]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r=".7" fill={p.dark} opacity=".35" />)}
        <path d="M7 17c2-2 4-2.5 7-2.5" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".35" strokeLinecap="round" />
      </g>
      {[[31.5, 6], [39.5, 15]].map(([x, r]) => (
        <g key={x} transform={`rotate(${r} ${x} 39)`}>
          <path d={`M${x - 3.4} 39V20c0-3 1.6-4.6 3.4-4.6s3.4 1.6 3.4 4.6v19Z`} fill={p.dark} />
          <path d={`M${x - 1.9} 38V20.2c0-1.9.8-3 1.9-3s1.9 1.1 1.9 3V38Z`} fill={p.main} />
          <path d={`M${x - 1.9} 20.4v16`} stroke="#fff" strokeWidth=".8" opacity=".45" />
        </g>
      ))}
    </>
  ),

  /* ===== крупы и макароны ===== */
  pastaPenne: (p: Paint) =>
    PastaBox(p, [0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${15 + i * 5} ${19 + (i % 2) * 2}) rotate(25)`}>
        <rect width="4" height="11" rx="1" fill="#f0c45a" />
        <path d="M0 3h4M0 6h4M0 9h4" stroke="#c9952a" strokeWidth=".6" />
      </g>
    ))),
  pastaSpiral: (p: Paint) =>
    PastaBox(p, [16, 23].map((x) => (
      <path key={x} d={`M${x} 19c4 1 4 2 0 3s-4 2 0 3 4 2 0 3 -4 2 0 3`} stroke="#f0c45a" strokeWidth="2.6" fill="none" strokeLinecap="round" transform={`rotate(-15 ${x} 25)`} />
    ))),
  pastaVermicelli: (p: Paint) =>
    PastaBox(p, (
      <path d="M16 21.5c1.5-1.5 3 1 4.5-.5s3 1 4.5-.5M19 25.5c1.5-1.5 3 1 4.5-.5s3 1 4.5-.5M16 29.5c1.5-1.5 3 1 4.5-.5s3 1 4.5-.5" stroke="#f0c45a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    )),
  /* одно гнездо тальятелле: широкие ленты, свитые клубком */
  pastaSpaghetti: (p: Paint) =>
    PastaBox(p, (
      <>
        <circle cx="22" cy="25.5" r="6.8" fill="#e3ae3e" />
        {[0, 60, 120].map((r) => (
          <g key={r} transform={`rotate(${r} 22 25.5)`}>
            <ellipse cx="22" cy="25.5" rx="6.6" ry="3.6" fill="none" stroke="#b9852a" strokeWidth="3.4" />
            <ellipse cx="22" cy="25.5" rx="6.6" ry="3.6" fill="none" stroke="#f2c766" strokeWidth="2.4" />
          </g>
        ))}
        <path d="M16.2 23.6c1.4-2.8 4-4 6.6-4" stroke="#fff6dc" strokeWidth=".9" fill="none" strokeLinecap="round" opacity=".9" />
      </>
    )),
  boilBags: (p: Paint) => (
    <>
      <path d="M8 17 13 12h22l-5 5Z" fill={p.light} />
      <path d="M30 17 35 12v24l-5 5Z" fill={p.dark} />
      <rect x="8" y="17" width="22" height="24" rx="1.5" fill={p.accent} />
      <Label x={19} y={24} text={p.label} ink="#fff" size={6} />
      <g transform="rotate(12 33 32)">
        <rect x="24" y="20" width="17" height="22" rx="4" fill="#f6f8fa" stroke="#d3dde6" strokeWidth=".8" />
        {[0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3, 4].map((j) => <circle key={`${i}${j}`} cx={27.5 + i * 3.4} cy={24 + j * 3.6} r="1.1" fill={p.main} />))}
      </g>
    </>
  ),
  sugar: (p: Paint) => (
    <>
      <path d="M9 7h24l-1 3v28a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V10Z" fill="#eef4f9" opacity=".95" />
      <path d="M9 7h24l-1 3H10Z" fill="#c9d6e0" />
      {[[15, 20], [23, 18], [28, 24], [16, 28], [24, 30], [20, 36], [28, 35]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 3} y={y - 3} width="6" height="6" rx="1" fill="#fff" stroke="#d3dde6" strokeWidth=".8" transform={`rotate(${x * 3} ${x} ${y})`} />
      ))}
      <rect x="10" y="11" width="22" height="4" fill={p.accent} opacity=".8" />
      <rect x="35" y="35" width="8" height="8" rx="1.5" fill="#fff" stroke="#c9d6e0" strokeWidth="1" transform="rotate(18 39 39)" />
      <circle cx="34" cy="43" r=".7" fill="#c9d6e0" /><circle cx="44" cy="41" r=".6" fill="#c9d6e0" />
      <Shine d="M11 16h1.4v21H11Z" o={0.8} />
    </>
  ),
  flatCan: (p: Paint) => (
    <>
      <path d="M6 22v11c0 3 8 5.5 18 5.5S42 36 42 33V22Z" fill={p.main} />
      <path d="M34 25c5-1 8-2 8-3v11c0 2-3 3.6-8 4.6Z" fill={p.dark} opacity=".25" />
      <path d="M6 25c0 3 8 5.5 18 5.5S42 28 42 25v4c0 3-8 5.5-18 5.5S6 32 6 29Z" fill={p.accent} />
      <ellipse cx="24" cy="22" rx="18" ry="5.5" fill={SILVER} />
      <ellipse cx="24" cy="22" rx="14" ry="3.8" fill="none" stroke={SILVER_D} strokeWidth="1" />
      <rect x="27" y="19" width="8" height="3" rx="1.5" fill={SILVER_D} />
      <Label y={34} text={p.label} ink="#fff" size={6} />
    </>
  ),
  brick: Brick,
  pack: (p: Paint) => (
    <>
      <path d="M12 8h24l-1 3 1 3H12l1-3Z" fill={p.dark} />
      <path d="M12 14h24c1 9 1 18 0 26H12c-1-8-1-17 0-26Z" fill={p.main} />
      <path d="M12 40h24l-1 3H13Z" fill={p.dark} />
      <circle cx="24" cy="27" r="8.5" fill={p.accent} />
      <Label y={30} text={p.label} ink="#fff" />
    </>
  ),
  can: (p: Paint) => (
    <>
      <ellipse cx="24" cy="13" rx="13" ry="4" fill={SILVER} />
      <path d="M11 13v24c0 2.2 5.8 4 13 4s13-1.8 13-4V13c0 2.2-5.8 4-13 4s-13-1.8-13-4Z" fill={p.main} />
      <path d="M11 22c0 2.2 5.8 4 13 4s13-1.8 13-4v10c0 2.2-5.8 4-13 4s-13-1.8-13-4Z" fill={p.accent} />
      <Label y={33} text={p.label} ink="#fff" />
    </>
  ),
  cheese: (p: Paint) => (
    <>
      <path d="M6 30 34 14l8 6v16H6Z" fill={p.main} />
      <path d="M6 30 34 14l8 6-36 10Z" fill={p.light} />
      <circle cx="14" cy="35" r="2.4" fill={p.dark} opacity=".45" />
      <circle cx="24" cy="32" r="1.8" fill={p.dark} opacity=".45" />
      <circle cx="29" cy="37" r="2" fill={p.dark} opacity=".45" />
      <Label x={36} y={33} text={p.label} ink={p.ink} size={7} />
    </>
  ),
  loaf: (p: Paint) => (
    <>
      <path d="M8 24c0-8 7-12 16-12s16 4 16 12v14a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3Z" fill={p.main} />
      <path d="M15 18l3 4M23 16l2 5M31 18l-2 4" stroke={p.light} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),

  /* ===== быт и ванная ===== */
  towelRoll: (p: Paint) => (
    <>
      <rect x="8" y="12" width="32" height="30" fill="#ffffff" />
      <rect x="8" y="12" width="32" height="30" fill="none" stroke="#d5dde5" strokeWidth="1" />
      <path d="M8 36h32" stroke="#c9d3dc" strokeWidth="1" strokeDasharray="2 1.5" />
      <path d="M12 18h24M12 24h24M12 30h24" stroke={p.accent} strokeWidth=".8" opacity=".35" strokeDasharray="1 2" />
      <rect x="6" y="5" width="36" height="10" rx="5" fill="#f4f7fa" />
      <rect x="6" y="5" width="36" height="10" rx="5" fill="none" stroke="#d5dde5" strokeWidth="1" />
      <ellipse cx="9" cy="10" rx="2.4" ry="4.4" fill="#e3e9ee" />
      <ellipse cx="9" cy="10" rx="1" ry="2" fill="#b9c4ce" />
    </>
  ),
  toiletRoll: (p: Paint) => (
    <>
      <path d="M10 16c0-3 6-5 14-5s14 2 14 5v20c0 3-6 5-14 5s-14-2-14-5Z" fill="#ffffff" />
      <path d="M31 11.6c4.3.8 7 2.3 7 4.4v20c0 2.1-2.7 3.6-7 4.4Z" fill="#e6ecf1" />
      <ellipse cx="24" cy="16" rx="14" ry="5" fill="#f4f7fa" stroke="#d5dde5" strokeWidth="1" />
      <ellipse cx="24" cy="16" rx="4.5" ry="1.7" fill="#c9b79a" />
      <path d="M10 26c5 2 23 2 28 0" stroke={p.accent} strokeWidth=".8" opacity=".35" strokeDasharray="1 2" />
    </>
  ),
  toothpicks: (p: Paint) => (
    <>
      {[-24, -14, -4, 6, 16].map((r, i) => (
        <g key={r} transform={`rotate(${r} 24 24)`}>
          <path d={`M${22 + i} 6l1.2-2 1.2 2v34l-1.2 2-1.2-2Z`} fill={p.main} />
          <path d={`M${23.2 + i} 6v34`} stroke={p.dark} strokeWidth=".5" opacity=".4" />
        </g>
      ))}
    </>
  ),
  bagRoll: (p: Paint) => (
    <>
      <rect x="6" y="17" width="36" height="9" fill={p.main} />
      <path d="M10 26h28v14H10Z" fill={p.light} opacity=".85" />
      <path d="M10 26h28v14H10Z" fill="none" stroke={p.dark} strokeWidth=".8" opacity=".4" />
      <path d="M10 34h28" stroke={p.dark} strokeWidth=".8" strokeDasharray="2 1.5" opacity=".5" />
      <ellipse cx="6" cy="21.5" rx="2.5" ry="4.5" fill={p.light} />
      <ellipse cx="6" cy="21.5" rx="1" ry="2" fill={p.dark} opacity=".6" />
      <ellipse cx="42" cy="21.5" rx="2.5" ry="4.5" fill={p.dark} opacity=".45" />
      <path d="M8 19h32" stroke="#fff" strokeWidth="1.2" opacity=".5" />
    </>
  ),
  clothStack: () => (
    <>
      <g transform="rotate(-10 16 24)">
        <rect x="5" y="12" width="20" height="24" rx="2" fill="#f3d34a" />
        <path d="M8 17h14M8 22h14M8 27h14M8 32h14" stroke="#fff" strokeWidth=".8" opacity=".5" />
      </g>
      <g transform="rotate(10 33 26)">
        <rect x="24" y="14" width="20" height="24" rx="2" fill="#4fa3e0" />
        <path d="M27 19h14M27 24h14M27 29h14M27 34h14" stroke="#fff" strokeWidth=".8" opacity=".5" />
      </g>
    </>
  ),
  napkins: (p: Paint) => (
    <>
      {[-22, -8, 6, 20].map((r) => (
        <g key={r} transform={`rotate(${r} 24 34)`}>
          <rect x="15" y="8" width="18" height="24" rx="1" fill="#fff" stroke="#d5dde5" strokeWidth=".8" />
          <path d="M18 12h12" stroke={p.accent} strokeWidth="1" opacity=".5" />
        </g>
      ))}
      <path d="M9 30h30l-2 10a2 2 0 0 1-2 1.6H13a2 2 0 0 1-2-1.6Z" fill={p.accent} />
      <rect x="9" y="30" width="30" height="2.5" fill="#fff" opacity=".35" />
    </>
  ),
  pads: () => (
    <>
      {[34, 27, 20].map((y, i) => (
        <g key={y}>
          <ellipse cx={24 + (i - 1) * 2} cy={y} rx="15" ry="5.5" fill="#fff" />
          <ellipse cx={24 + (i - 1) * 2} cy={y} rx="15" ry="5.5" fill="none" stroke="#d8e0e7" strokeWidth="1" />
          <ellipse cx={24 + (i - 1) * 2} cy={y} rx="9" ry="2.8" fill="none" stroke="#e6ebf0" strokeWidth=".8" strokeDasharray="1 1.5" />
        </g>
      ))}
    </>
  ),
  swabs: (p: Paint) => (
    <>
      {[-35, -15, 5].map((r) => (
        <g key={r} transform={`rotate(${r} 24 24)`}>
          <rect x="23.2" y="9" width="1.6" height="30" rx=".8" fill={p.main} />
          <ellipse cx="24" cy="8" rx="2.6" ry="3.6" fill="#fff" stroke="#d8e0e7" strokeWidth=".8" />
          <ellipse cx="24" cy="40" rx="2.6" ry="3.6" fill="#fff" stroke="#d8e0e7" strokeWidth=".8" />
        </g>
      ))}
    </>
  ),
  gel: (p: Paint) => (
    <>
      <rect x="18" y="6" width="12" height="6" rx="2" fill={p.accent} />
      <path d="M13 15c0-2 2-3.5 4-3.5h14c2 0 4 1.5 4 3.5v25a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4Z" fill={p.main} />
      <path d="M29 11.5h2c2 0 4 1.5 4 3.5v25a4 4 0 0 1-4 4h-2Z" fill="#dde3e9" opacity=".6" />
      <rect x="13" y="21" width="22" height="14" fill={p.accent} />
      <Label y={31} text={p.label} ink="#fff" size={9} />
      <Shine d="M15 15h1.4v26H15Z" o={0.8} />
    </>
  ),
  aerosol: (p: Paint) => (
    <>
      <rect x="19" y="3" width="10" height="8" rx="2" fill={p.accent} />
      <path d="M17 13c0-1.5 3-2.5 7-2.5s7 1 7 2.5V42c0 1.2-3 2-7 2s-7-.8-7-2Z" fill={p.main} />
      <ellipse cx="24" cy="13" rx="7" ry="2.2" fill={SILVER} />
      <path d="M27 11c2.4.4 4 1.1 4 2V42c0 1-1.6 1.7-4 2Z" fill="#b9c4ce" opacity=".5" />
      <rect x="17" y="22" width="14" height="12" fill={p.accent} />
      <Label y={30.5} text={p.label} ink="#fff" size={8} />
      <Shine d="M18.5 15h1.3v26h-1.3Z" o={0.8} />
    </>
  ),
  soap: (p: Paint) => (
    <>
      <circle cx="36" cy="10" r="3.4" fill="#fff" stroke="#cfe3f3" strokeWidth="1" />
      <circle cx="42" cy="16.5" r="2" fill="#fff" stroke="#cfe3f3" strokeWidth="1" />
      <circle cx="29.5" cy="7" r="1.6" fill="#fff" stroke="#cfe3f3" strokeWidth="1" />
      <ellipse cx="24" cy="37" rx="18" ry="3" fill="#000" opacity=".08" />
      <rect x="6" y="23" width="36" height="14" rx="7" fill={p.dark} />
      <rect x="6" y="20" width="36" height="14" rx="7" fill={p.main} />
      <ellipse cx="24" cy="27" rx="11" ry="4" fill={p.light} />
      <ellipse cx="24" cy="27" rx="11" ry="4" fill="none" stroke={p.dark} strokeWidth=".8" opacity=".45" />
      <path d="M11 22.6c3-1 7-1.2 10-1.2" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".6" strokeLinecap="round" />
    </>
  ),
  squeezeTall: (p: Paint) => (
    <>
      <path d="M15 5h18l-1 30H16Z" fill={p.main} />
      <path d="M28 5h5l-1 30h-4Z" fill={p.dark} opacity=".25" />
      <path d="M15 5h18" stroke={p.dark} strokeWidth="2" />
      <rect x="17" y="35" width="14" height="9" rx="2.5" fill={p.accent} />
      <rect x="16" y="13" width="16" height="12" fill={p.accent} opacity=".9" />
      <Label y={22} text={p.label} ink="#fff" size={8} />
      <Shine d="M17 7h1.3v26H17Z" o={0.5} />
    </>
  ),
  tissues: (p: Paint) => (
    <>
      <rect x="10" y="17" width="28" height="18" rx="4" fill={p.main} opacity=".9" />
      <rect x="10" y="17" width="28" height="18" rx="4" fill="none" stroke={p.dark} strokeWidth=".8" opacity=".5" />
      <path d="M17 21h14a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z" fill={p.accent} />
      <path d="M19 23c2-4 5-6 5-6s3 2 5 6Z" fill="#fff" />
      <Label y={32.5} text={p.label} ink="#fff" size={6} />
      <Shine d="M12 19h1.2v14H12Z" o={0.5} />
    </>
  ),
  razor: (p: Paint) => (
    <>
      <rect x="22" y="16" width="5" height="28" rx="2.5" fill={p.main} transform="rotate(-20 24 30)" />
      <rect x="12" y="7" width="22" height="9" rx="2.5" fill={p.accent} transform="rotate(-20 24 12)" />
      <path d="M13 13l20-7" stroke="#cfd7de" strokeWidth="1.8" />
    </>
  ),
}

export type Shape = keyof typeof SHAPES
