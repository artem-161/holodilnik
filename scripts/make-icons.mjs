// Рисует иконку приложения (холодильник на бирюзовом фоне) в PNG без внешних зависимостей.
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc32 = (buf) => {
  let c = 0xffffffff
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
  const td = Buffer.concat([Buffer.from(type), data])
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td))
  return Buffer.concat([len, td, crc])
}

// signed distance to rounded rect (normalized coords)
const rrect = (x, y, x0, y0, x1, y1, r) => {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const hx = (x1 - x0) / 2 - r, hy = (y1 - y0) / 2 - r
  const dx = Math.max(Math.abs(x - cx) - hx, 0), dy = Math.max(Math.abs(y - cy) - hy, 0)
  const inside = Math.min(Math.max(Math.abs(x - cx) - hx, Math.abs(y - cy) - hy), 0)
  return Math.hypot(dx, dy) + inside - r
}

const TOP = [52, 199, 163], BOT = [24, 150, 125], WHITE = [255, 255, 255]

function color(x, y) {
  const bg = TOP.map((t, i) => t + (BOT[i] - t) * y)
  const ink = [26, 140, 117]
  // корпус
  if (rrect(x, y, 0.3, 0.17, 0.7, 0.85, 0.075) > 0) return bg
  // разделитель дверей
  if (y > 0.425 && y < 0.45) return ink
  // ручки
  if (rrect(x, y, 0.355, 0.25, 0.385, 0.36, 0.015) < 0) return ink
  if (rrect(x, y, 0.355, 0.52, 0.385, 0.66, 0.015) < 0) return ink
  // ножки-тень
  return WHITE
}

function render(size) {
  const SS = 4
  const raw = Buffer.alloc((size * 3 + 1) * size)
  for (let py = 0; py < size; py++) {
    raw[py * (size * 3 + 1)] = 0
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0
      for (let sy = 0; sy < SS; sy++)
        for (let sx = 0; sx < SS; sx++) {
          const c = color((px + (sx + 0.5) / SS) / size, (py + (sy + 0.5) / SS) / size)
          r += c[0]; g += c[1]; b += c[2]
        }
      const o = py * (size * 3 + 1) + 1 + px * 3
      const n = SS * SS
      raw[o] = r / n; raw[o + 1] = g / n; raw[o + 2] = b / n
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  writeFileSync(new URL(`../public/${name}`, import.meta.url), render(size))
  console.log('✓', name)
}
