import type { Paint, Shape } from '../components/art/shapes'
import { norm } from './templates'

/**
 * Какая упаковка у продукта, какого цвета и что написано на этикетке.
 * [ключевые слова, форма, основной цвет, акцент, куда ставить цвет вкуса]
 * Порядок важен: конкретное — выше.
 */
type Rule = [string[], Shape, string, string, ('main' | 'accent')?]

// prettier-ignore
const RULES: Rule[] = [
  // ---- составные и особые ----
  // йогурты и творожки Юли и вареники — раньше фруктов и картошки («ананас и банан», «картошка и грибы»)
  [['актибио'], 'drink', '#f7f4ee', '#3aa35a'],
  [['вкуснотеево'], 'drink', '#f7f4ee', '#2f6fb6'],
  [['творожок'], 'cupLow', '#f8f5ee', '#8fb0d8', 'accent'],
  [['варени'], 'vareniki', '#c9a06a', '#2f9e55'],
  // Риттер раньше фруктов («клубника со сливками»)
  [['риттер'], 'square', '#4fa3e0', '#2e6da0', 'main'],
  // раньше «перца»-специи, «капусты» и «лимона»
  [['перец болгар'], 'bellPepper', '#e5452f', '#3c9a40'],
  [['квашен'], 'jar', '#e9e4b0', '#3c9a40'],
  [['лимонная кислот'], 'sachet', '#f6d32d', '#2f80ed'],
  [['мандарин'], 'mandarin', '#f7931e', '#3c9a40'],
  [['горчич'], 'dip', '#e8b923', '#9a7a0f'],
  [['кисло-сладк'], 'dip', '#e8762b', '#a3471a'],
  [['сырный'], 'dip', '#f6c945', '#c99a12'],
  [['томатная паста'], 'jarSlim', '#d8342b', '#1f5aa6'],
  [['солен', 'дядя ваня'], 'jar', '#6f9440', '#c9a227'],
  [['сгущ'], 'squeeze', '#f6ecd2', '#2f6fb6'],
  [['стакс'], 'tubeCan', '#2e9e4f', '#1f6e36'],
  [['чипс'], 'chips', '#2f6fb6', '#2e9e4f', 'main'],
  [['сок '], 'glass', '#f39421', '#2e7d32', 'main'],
  [['лимонад'], 'glassTall', '#c8d14b', '#9aa4ad', 'main'],
  [['соджу'], 'slim', '#2f9e55', '#e33b4d', 'accent'],
  [['шампан'], 'wine', '#234a2c', '#c9a227'],
  [['милкис'], 'soda', '#f4f7fa', '#e2559a'],
  [['боржоми', 'минерал'], 'glassTall', '#5fa8e0', '#1d5f99'],
  [['вода 5 л', 'вода 5л'], 'jug', '#cfeaf9', '#2b7fd1'],
  [['вода 0,25'], 'waterSmall', '#cfeaf9', '#2b7fd1'],
  [['вода'], 'waterMid', '#cfeaf9', '#2b7fd1'],
  // кофе раньше ванили и карамели
  [['сироп'], 'tall', '#c8742c', '#5a3726'],
  [['эгоист'], 'capsule', '#2e7d4f', '#1f5c39'],
  [['кофе', 'капсул', 'неспрессо'], 'capsule', '#4a2c20', '#7a4a33', 'main'],
  [['котани', 'приправ'], 'kotanyi', '#ffffff', '#d8342b', 'accent'],
  [['специ'], 'sachet', '#c0392b', '#7a1f16'],
  [['паприк'], 'sachet', '#d1461f', '#8a2b12'],
  [['перец'], 'sachet', '#3a3a3a', '#c0392b'],
  [['корица'], 'sachet', '#8b5a2b', '#5a3a1a'],
  [['соль'], 'saltShaker', '#eef2f5', '#3d6fb6'],
  [['шоколадная посыпк'], 'sachet', '#5a3726', '#e14b8a'],
  [['ванил'], 'sachet', '#f1e3b0', '#a47c48'],
  [['разрыхл'], 'sachet', '#e94e3c', '#a8291c'],
  [['чай листов'], 'teaPouch', '#3f7d3a', '#2a5a26'],
  [['ромашк'], 'box', '#f3d34a', '#b8961a'],
  [['гринфилд'], 'box', '#1e6b45', '#0f4a2c'],
  [['джулиус', 'майнл'], 'box', '#8b1d2c', '#5a0f1a'],
  [['пакетики для заваривания'], 'teabag', '#f2efe6', '#c0392b'],
  [['эскимо'], 'popsicle', '#f6efe0', '#5a3726'],
  [['мороженое'], 'macaron', '#a9cf6b', '#f3e6c4'],
  [['сыр плавл'], 'tubRect', '#f6efe0', '#1f5aa6'],
  [['сыр тв'], 'wheel', '#f6d36a', '#c97a1e'],
  [['сырок'], 'bar', '#f5e6c8', '#5a3726'],
  [['масло сливоч'], 'block', '#f7e27a', '#2f6fb3'],
  [['масло олив'], 'slim', '#9aa83a', '#2c5e2e'],
  [['масло раст', 'масло подсол'], 'slim', '#f2d04b', '#c79a12'],
  [['смесь для вафель'], 'brick', '#f6e6c4', '#e09a2b'],
  [['маффин'], 'brick', '#f6e6c4', '#d9467a'],
  [['оладь', 'оладий'], 'brick', '#f6e6c4', '#e26a2c'],
  [['мука'], 'brick', '#f7f3e8', '#e8b923'],
  [['биг бон', 'вок', 'лапш'], 'bowl', '#f3f5f7', '#2e9e4f', 'accent'],
  [['зубная паст'], 'squeezeTall', '#9fd3f3', '#1f5aa6'],
  [['гель для душ'], 'gel', '#f7f7f5', '#f08a24'],
  [['туалетн'], 'toiletRoll', '#ffffff', '#9fb3c4'],
  [['полотенц'], 'towelRoll', '#ffffff', '#5fa8e0'],
  [['стирки'], 'bottle', '#6b7c8f', '#3a4756', 'main'],
  [['салфетки для уборки'], 'clothStack', '#f3d34a', '#b8961a'],
  [['салфетки столов'], 'napkins', '#ffffff', '#2e9e4f'],
  [['ватные диск'], 'pads', '#ffffff', '#d5dde5'],
  [['ватные палоч'], 'swabs', '#5fa8e0', '#3fa0e0'],
  [['платоч'], 'tissues', '#cfe6f7', '#4fa3e0'],
  [['губк'], 'block', '#f5d33f', '#3aa35a'],
  [['кондиционер'], 'bottle', '#b18ad9', '#6d4a99'],
  [['пакеты фасов'], 'bagRoll', '#dfe9f1', '#9aa9b6'],
  [['зубочист'], 'toothpicks', '#e2c48f', '#a8854c'],
  [['шампун'], 'squeezeTall', '#9aa5b0', '#2e9e4f'],
  [['дезодор'], 'aerosol', '#b7c0c9', '#7cc6f0'],
  [['мыло'], 'soap', '#f8c9d4', '#e48aa3'],
  [['станк', 'бритв'], 'razor', '#2b6cb0', '#9ad0f0'],
  // ---- овощи и фрукты ----
  [['картоф', 'картош'], 'potato', '#c9a06a', '#7a9a3a'],
  [['лук'], 'onion', '#d99a3a', '#6aa84f'],
  [['чеснок'], 'garlic', '#f4efe6', '#b9ab95'],
  [['морков'], 'carrot', '#f07c1f', '#3c9a40'],
  [['огурц', 'огурец'], 'cucumber', '#3f9b3a', '#2c6e28'],
  [['помидор', 'томат'], 'round', '#e5452f', '#3c9a40'],
  [['банан'], 'banana', '#f6d23c', '#c9a227'],
  [['яблок'], 'apple', '#8dc63f', '#3c9a40'],
  [['апельсин', 'мандарин'], 'round', '#f39421', '#3c9a40'],
  [['лимон'], 'lemon', '#f6d32d', '#3c9a40'],
  [['груш'], 'apple', '#c8d14b', '#3c9a40'],
  [['клубник'], 'round', '#e33b4d', '#3c9a40'],
  [['виноград'], 'round', '#7b4fa0', '#3c9a40'],
  [['авокадо'], 'round', '#5a7d2a', '#3c9a40'],
  [['перец болгар'], 'apple', '#e74c3c', '#3c9a40'],
  [['капуст', 'брокколи'], 'round', '#7fbf5a', '#3c9a40'],
  [['зелен', 'укроп', 'петруш', 'салат'], 'leaf', '#4caf50', '#2e7d32'],
  // ---- молочка ----
  [['йогурт питьев'], 'drink', '#fbe3ef', '#e2559a'],
  [['молоко'], 'carton', '#f4f7fb', '#7b4fb8'],
  [['сливки'], 'drink', '#fbf6ee', '#d8342b'],
  [['кефир'], 'carton', '#f4fbf7', '#2f9e55'],
  [['ряженк'], 'carton', '#fbf3ea', '#9a6a33'],
  [['сметан'], 'cup', '#eef3f8', '#2f6fb6'],
  [['йогурт'], 'cup', '#fbe3ef', '#e2559a', 'accent'],
  [['творож', 'творог'], 'cupLow', '#f8f5ee', '#8fb0d8', 'accent'],
  [['моцарел'], 'round', '#f7f7f2', '#3c9a40'],
  [['сыр'], 'cheese', '#f6c945', '#c99a12'],
  // ---- мясное и рыба ----
  [['яйц'], 'eggs', '#8fb3d9', '#4f7fb0'],
  [['бекон'], 'baconPack', '#d86a5a', '#8b2c2c'],
  [['суджук'], 'sujuk', '#7a2e22', '#3d140d'],
  [['колбас', 'сосиск'], 'sausage', '#b0413e', '#e0c48a'],
  [['ветчин'], 'slices', '#f0a0a0', '#b55'],
  [['индейк'], 'slices', '#f3cdb3', '#2e9e4f'],
  [['фарш'], 'slices', '#c55050', '#2f80ed'],
  [['котлет'], 'cutlets', '#9a5a32', '#2f9e55'],
  [['стейк'], 'steakEmoji', '#b8332d', '#222'],
  [['говядин', 'свинин'], 'steak', '#b8332d', '#222'],
  [['кур'], 'slices', '#f3c9a0', '#e5a00d'],
  [['сёмг', 'семг', 'лосос'], 'fishSteak', '#f2875a', '#b3502b'],
  [['тунец'], 'flatCan', '#f2c230', '#1f5aa6'],
  [['кревет'], 'shrimp', '#ff8a65', '#c9532f'],
  [['пельмен'], 'dumpling', '#2f6fb6', '#f6f1e6'],
  // ---- соусы ----
  [['кетчуп'], 'squeeze', '#d8342b', '#8a1d16'],
  [['майонез'], 'squeeze', '#f6f3e8', '#2f6fb6'],
  [['соевый'], 'tall', '#3a2418', '#c9a227'],
  [['соус'], 'bottle', '#c0392b', '#7a1f16'],
  // ---- крупы и макароны ----
  [['спирал'], 'pastaSpiral', '#1f5aa6', '#f39c12'],
  [['трубоч'], 'pastaPenne', '#1f5aa6', '#27ae60'],
  [['вермиш'], 'pastaVermicelli', '#1f5aa6', '#e74c3c'],
  [['макарон', 'паста', 'барилла', 'спагет'], 'pastaSpaghetti', '#1f5aa6', '#d8342b'],
  [['рис'], 'boilBags', '#f4f1ea', '#2e9e4f'],
  [['гречк'], 'boilBags', '#8b5a2b', '#3b5a8c'],
  [['овсян хлоп', 'овсянк'], 'pack', '#e7d3a8', '#a47c48'],
  [['сахар'], 'sugar', '#ffffff', '#2f80ed'],
  // ---- сладкое и хлеб ----
  [['овсян'], 'oatCookie', '#d9a35f', '#a8672a'],
  [['в глазури'], 'crackerGlazed', '#f1cf85', '#5a3726'],
  [['юбилейн', 'печень'], 'cracker', '#f1cf85', '#5a3726'],
  [['шоколад', 'риттер'], 'square', '#4fa3e0', '#2e6da0', 'main'],
  [['грецк'], 'nuts', '#a7774a', '#6e4a28'],
  [['миндал'], 'almond', '#b5763f', '#7a4a22'],
  [['кешью'], 'cashew', '#efdcae', '#b89a5e'],
  [['фисташ'], 'pistachio', '#8fbf4a', '#6e8a35'],
  [['орех'], 'nuts', '#b3824f', '#7a552d'],
  [['мёд', 'мед'], 'jar', '#f2a81d', '#8b5a2b'],
  [['тост'], 'toast', '#f3d9a6', '#b8742f'],
  [['хлеб', 'батон'], 'loaf', '#d99a4e', '#a8672a'],
]

/** Цвет вкуса — красит основу или акцент (крышку, кружок, колпачок). */
// prettier-ignore
const FLAVORS: [string[], string][] = [
  [['клубника со сливк'], '#ef6f93'], [['киви'], '#7cbf3a'], [['персик'], '#f59a5b'], [['ананас'], '#f2c230'], [['голубик'], '#5b6fd6'], [['черник'], '#3f3a8f'],
  [['лисичк'], '#e8a13a'], [['огурч'], '#2e9e4f'],
  [['кокос'], '#8c6a4a'], [['чизкейк'], '#f2b84b'], [['клубник'], '#e33b4d'], [['слива'], '#6b3fa0'],
  [['виноград'], '#7b4fa0'], [['гранат'], '#8e2a6c'], [['груш'], '#b5c43a'], [['ваниль'], '#e9cf7a'],
  [['карамел'], '#c98a3d'], [['лесной орех'], '#2e8b57'], [['миндал'], '#8b5a2b'], [['молочн'], '#4fa3e0'],
  [['бекон'], '#d8342b'], [['сметана и зелен'], '#2f6fb6'], [['терияки', 'курица'], '#2e9e4f'],
  [['говядин', 'острая'], '#d8342b'], [['для рыбы'], '#f08a24'], [['для картофеля'], '#e8b923'],
  [['для курицы'], '#d8342b'], [['чеснок, травы'], '#8a949e'], [['апельсин'], '#f39421'],
  [['яблоч'], '#7cbf3a'], [['стирки черн'], '#2b2b2b'], [['стирки цветн'], '#e2559a'], [['стирки бел'], '#dfe8f1'],
  [['простоквашино'], '#2f80ed'], 
]

/** Короткая подпись на этикетке: объём, процент, марка. */
// prettier-ignore
const BRANDS: [string, string][] = [
  ['для юли', 'Ю'], ['агрокомплекс', 'АК'], ['савушкин', 'СВ'], ['простоквашино', 'ПК'], ['хохланд', 'HO'], ['хайнц', 'H'],
  ['барилла', 'B'], ['лейс', 'L'], ['риттер', 'RS'], ['неспрессо', 'N'], ['гринфилд', 'GF'], ['джулиус', 'JM'],
  ['котани', 'K'], ['коровк', 'КК'], ['мираторг', 'М'], ['индилайт', 'И'], ['бавария', 'Б'], ['натахтари', 'Н'],
  ['боржоми', 'Б'], ['слобода', 'С'], ['дядя ваня', 'ДВ'], ['фортуна', 'Ф'], ['посиделкино', 'П'],
  ['юбилейн', 'Ю'], ['биг бон', 'WOK'], ['пантенол', 'P'], ['дав', 'D'], ['рокс', 'R'], ['мясная ферма', 'МФ'],
  ['брест', 'БЛ'], ['сибирская', 'СК'], ['шато', 'ШТ'], ['милкис', 'M'], ['актибио', 'A'], ['вкуснотеево', 'ВК'],
]

function labelFor(n: string): string | undefined {
  const pct = n.match(/(\d+)\s*%/)
  if (pct) return pct[1] + '%'
  if (n.includes('0,25')) return '0.25'
  if (n.includes('0,5')) return '0.5'
  const l = n.match(/(\d+)\s*л\b/)
  if (l) return l[1] + 'L'
  const no = n.match(/№\s*(\d+)/)
  if (no) return '№' + no[1]
  const pep = n.match(/(\d+)\s*перц/)
  if (pep) return pep[1]
  if (n.includes('стирки')) return n.includes('черн') ? 'Ч' : n.includes('цветн') ? 'Ц' : 'Б'
  for (const [k, v] of BRANDS) if (n.includes(k)) return v
  return undefined
}

// ---------- работа с цветом ----------
function hex(c: string): [number, number, number] {
  let h = c.replace('#', '')
  if (h.length === 3) h = [...h].map((x) => x + x).join('')
  const v = parseInt(h, 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}
const toHex = (r: number, g: number, b: number) =>
  '#' + [r, g, b].map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('')
const mix = (c: string, to: string, t: number) => {
  const a = hex(c)
  const b = hex(to)
  return toHex(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)
}
const luma = (c: string) => {
  const [r, g, b] = hex(c)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

function hashHue(s: string) {
  let h = 0
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h % 360
}

function hsl(h: number, s: number, l: number) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))))
  }
  return toHex(f(0), f(8), f(4))
}

export interface Art {
  shape: Shape
  paint: Paint
}

const cache = new Map<string, Art>()

export function artFor(name: string): Art {
  const n = norm(name)
  const hit = cache.get(n)
  if (hit) return hit
  const rule = RULES.find(([keys]) => keys.some((k) => n.includes(k)))
  let shape: Shape = 'pack'
  let main = hsl(hashHue(n), 55, 55)
  let accent = hsl((hashHue(n) + 40) % 360, 60, 40)
  if (rule) {
    ;[, shape, main, accent] = rule
    const flavor = FLAVORS.find(([keys]) => keys.some((k) => n.includes(k)))?.[1]
    if (flavor) {
      if (rule[4] === 'main') main = flavor
      else accent = flavor
    }
  }
  const art: Art = {
    shape,
    paint: {
      main,
      accent,
      dark: mix(main, '#000', 0.35),
      light: mix(main, '#fff', 0.45),
      label: labelFor(n) ?? (rule ? undefined : name.trim()[0]?.toUpperCase()),
      ink: luma(accent) > 0.75 ? '#2b3440' : accent,
    },
  }
  cache.set(n, art)
  return art
}
