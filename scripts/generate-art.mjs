// Generates the original Vice City-style vector scenery used across the site.
//
//   node scripts/generate-art.mjs
//
// Everything is seeded, so re-running produces identical files in public/art/.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'art')

const INK = '#0a0416'

// mulberry32
function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const n = (v) => Math.round(v * 10) / 10
const pt = ([x, y]) => `${n(x)} ${n(y)}`

function svg(w, h, body, { preserve = 'xMidYMid slice' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${preserve}">${body}</svg>\n`
}

function linear(id, stops, { x1 = 0, y1 = 0, x2 = 0, y2 = 1 } = {}) {
  const s = stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}"${a < 1 ? ` stop-opacity="${a}"` : ''}/>`).join('')
  return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${s}</linearGradient>`
}

function radial(id, stops, { cx = 0.5, cy = 0.5, r = 0.5 } = {}) {
  const s = stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}"${a < 1 ? ` stop-opacity="${a}"` : ''}/>`).join('')
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${s}</radialGradient>`
}

// ---------------------------------------------------------------------------
// Building blocks
// ---------------------------------------------------------------------------

function quad(p0, p1, p2, t) {
  const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t
  return [a * p0[0] + b * p1[0] + c * p2[0], a * p0[1] + b * p1[1] + c * p2[1]]
}

function quadTangent(p0, p1, p2, t) {
  const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
  const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
  const len = Math.hypot(dx, dy) || 1
  return [dx / len, dy / len]
}

// A palm tree silhouette: tapered, curved trunk with notched rings and a crown
// of drooping, feathery fronds.
function palm(rand, { x, y, height, lean = 0, scale = 1, fill = INK }) {
  const top = [x + lean * height, y - height]
  const ctrl = [x + lean * height * 0.1, y - height * 0.55]
  const base = [x, y]
  const baseW = 15 * scale, topW = 6 * scale
  const left = [], right = []
  const N = 30
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const p = quad(base, ctrl, top, t)
    const [tx, ty] = quadTangent(base, ctrl, top, t)
    const nx = -ty, ny = tx
    // Ring notches give the trunk its segmented edge.
    const notch = i % 2 === 0 ? 1 : 0.82
    const w = (baseW * (1 - t) + topW * t) * notch
    left.push([p[0] + nx * w, p[1] + ny * w])
    right.push([p[0] - nx * w, p[1] - ny * w])
  }
  const trunk = `M${left.map(pt).join('L')}L${right.reverse().map(pt).join('L')}Z`

  // Fronds: an arching spine with individual leaflets that hang toward the
  // ground and sweep toward the frond tip.
  const spines = [], leaflets = []
  const count = 11 + Math.floor(rand() * 3)
  const M = Math.round(12 + height / 32)
  for (let i = 0; i < count; i++) {
    // Spread fronds around the crown: a few up, most sideways, some hanging.
    const a = (-205 + (i / (count - 1)) * 230 + (rand() - 0.5) * 16) * (Math.PI / 180)
    const side = Math.abs(Math.cos(a))
    const L = height * (0.3 + rand() * 0.12) * (0.7 + side * 0.4)
    const droop = L * (0.25 + side * 0.45 + rand() * 0.15)
    const end = [top[0] + Math.cos(a) * L, top[1] + Math.sin(a) * L * 0.6 + droop]
    const lift = [top[0] + Math.cos(a) * L * 0.55, top[1] + Math.sin(a) * L * 0.75 - L * 0.12]
    spines.push(`M${pt(top)}Q${pt(lift)} ${pt(end)}`)
    const maxLeaf = L * (0.2 + rand() * 0.05)
    const bw = 1.8 * scale
    for (let j = 1; j < M; j++) {
      const s = j / M
      const p = quad(top, lift, end, s)
      const [tx, ty] = quadTangent(top, lift, end, s)
      let nx = -ty, ny = tx
      if (ny > 0) { nx = -nx; ny = -ny } // normal pointing "up"
      const prof = Math.pow(Math.sin(Math.PI * Math.min(1, 0.15 + s * 0.9)), 0.7)
      const len = maxLeaf * prof
      const leaf = (dx, dy, l) => {
        const d = Math.hypot(dx, dy) || 1
        const tip = [p[0] + (dx / d) * l, p[1] + (dy / d) * l]
        return `M${pt([p[0] - tx * bw, p[1] - ty * bw])}L${pt(tip)}L${pt([p[0] + tx * bw, p[1] + ty * bw])}Z`
      }
      leaflets.push(leaf(-nx + tx * 0.6, -ny + ty * 0.6 + 0.7, len))
      leaflets.push(leaf(nx * 0.8 + tx * 1.1, ny * 0.8 + ty * 1.1, len * 0.62))
    }
  }
  const nuts = [0, 1, 2].map((k) => {
    const cx = top[0] + (k - 1) * 6 * scale, cy = top[1] + 6 * scale + (k % 2) * 3 * scale
    return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(4.5 * scale)}"/>`
  }).join('')
  return `<g fill="${fill}"><path d="${trunk}"/><path fill="none" stroke="${fill}" stroke-width="${n(3 * scale)}" stroke-linecap="round" d="${spines.join('')}"/><path d="${leaflets.join('')}"/>${nuts}</g>`
}

// A strip of city skyline: art deco steps, towers, spires, rounded tops.
function skyline(rand, { x0, x1, baseY, minH, maxH, fill, windows = null, windowChance = 0.22, minW = 16, maxW = 54 }) {
  const shapes = []
  const lit = []
  let x = x0
  while (x < x1) {
    const w = minW + rand() * (maxW - minW)
    const h = minH + Math.pow(rand(), 1.8) * (maxH - minH)
    const top = baseY - h
    const kind = rand()
    if (kind < 0.28) {
      // Art deco stepped tiers.
      const s1 = w * 0.18, s2 = w * 0.34
      const t1 = top + h * 0.12, t2 = top + h * 0.05
      shapes.push(`M${n(x)} ${baseY}V${n(t1)}H${n(x + s1)}V${n(t2)}H${n(x + s2)}V${n(top)}H${n(x + w - s2)}V${n(t2)}H${n(x + w - s1)}V${n(t1)}H${n(x + w)}V${baseY}Z`)
      // Deco spire.
      shapes.push(`M${n(x + w / 2 - 1.5)} ${n(top)}V${n(top - h * 0.12)}H${n(x + w / 2 + 1.5)}V${n(top)}Z`)
    } else if (kind < 0.45) {
      // Rounded-shoulder hotel.
      const r = Math.min(w / 2, 14)
      shapes.push(`M${n(x)} ${baseY}V${n(top + r)}Q${n(x)} ${n(top)} ${n(x + r)} ${n(top)}H${n(x + w - r)}Q${n(x + w)} ${n(top)} ${n(x + w)} ${n(top + r)}V${baseY}Z`)
    } else if (kind < 0.58) {
      // Slanted crown tower.
      shapes.push(`M${n(x)} ${baseY}V${n(top + w * 0.35)}L${n(x + w)} ${n(top)}V${baseY}Z`)
    } else if (kind < 0.7) {
      // Tower with antenna.
      shapes.push(`M${n(x)} ${baseY}V${n(top)}H${n(x + w)}V${baseY}Z`)
      shapes.push(`M${n(x + w * 0.6)} ${n(top)}V${n(top - 18 - rand() * 26)}H${n(x + w * 0.6 + 1.6)}V${n(top)}Z`)
    } else {
      shapes.push(`M${n(x)} ${baseY}V${n(top)}H${n(x + w)}V${baseY}Z`)
    }
    if (windows && h > 30) {
      const cols = Math.max(2, Math.floor(w / 7)), rows = Math.floor((h - 10) / 8)
      const cw = (w - 6) / cols
      for (let r = 1; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rand() < windowChance) lit.push(`M${n(x + 3 + c * cw + cw * 0.2)} ${n(baseY - r * 8)}h${n(cw * 0.55)}v3h${n(-cw * 0.55)}z`)
        }
      }
    }
    x += w + (rand() < 0.3 ? rand() * 8 : -rand() * 6)
  }
  let out = `<path fill="${fill}" d="${shapes.join('')}"/>`
  if (windows) out += `<path fill="${windows}" opacity="0.75" d="${lit.join('')}"/>`
  return out
}

function clouds(rand, { count, x0, x1, y0, y1, colors, minW = 120, maxW = 420 }) {
  let out = ''
  for (let i = 0; i < count; i++) {
    const w = minW + rand() * (maxW - minW)
    const h = 6 + rand() * 16
    const x = x0 + rand() * (x1 - x0) - w / 2
    const y = y0 + Math.pow(rand(), 0.8) * (y1 - y0)
    const t = (y - y0) / (y1 - y0)
    const color = colors[Math.min(colors.length - 1, Math.floor(t * colors.length))]
    const op = n(0.25 + rand() * 0.4)
    out += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}" fill="${color}" opacity="${op}"/>`
    // Second, smaller puff riding on top for a layered look.
    if (rand() < 0.6) {
      const w2 = w * (0.3 + rand() * 0.4)
      out += `<rect x="${n(x + rand() * (w - w2))}" y="${n(y - h * 0.6)}" width="${n(w2)}" height="${n(h * 0.9)}" rx="${n(h * 0.45)}" fill="${color}" opacity="${n(op * 0.8)}"/>`
    }
  }
  return out
}

function stars(rand, { count, x0, x1, y0, y1 }) {
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + Math.pow(rand(), 1.6) * (y1 - y0)
    const r = rand() < 0.1 ? 1.6 : 0.9
    d += `M${n(x)} ${n(y)}m-${r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0`
  }
  return `<path fill="#fff" opacity="0.7" d="${d}"/>`
}

// Sun cut by horizontal slits that thicken toward the horizon.
function slitSun({ id, cx, cy, r, slitsFrom = 0.15, count = 7 }) {
  let slits = ''
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1)
    const y = cy - r * slitsFrom + t * r * (1 + slitsFrom)
    const h = 2 + t * r * 0.07
    slits += `<rect x="${cx - r - 2}" y="${n(y)}" width="${2 * r + 4}" height="${n(h)}" fill="#000"/>`
  }
  return `<defs><mask id="${id}-m"><rect x="${cx - r - 2}" y="${cy - r - 2}" width="${2 * r + 4}" height="${2 * r + 4}" fill="#fff"/>${slits}</mask></defs>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}-g)" mask="url(#${id}-m)"/>`
}

function reflection(rand, { cx, y0, y1, maxW, colors }) {
  let out = ''
  let y = y0
  while (y < y1) {
    const t = (y - y0) / (y1 - y0)
    const w = maxW * (1 - t * 0.55) * (0.35 + rand() * 0.75)
    const h = 1.5 + t * 4 + rand() * 2
    const x = cx - w / 2 + (rand() - 0.5) * maxW * 0.25
    const color = colors[Math.min(colors.length - 1, Math.floor(t * colors.length))]
    out += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}" fill="${color}" opacity="${n(0.85 - t * 0.5)}"/>`
    y += h + 3 + t * 9
  }
  return out
}

function sparkles(rand, { count, x0, x1, y0, y1, color }) {
  let d = ''
  for (let i = 0; i < count; i++) {
    const t = rand()
    const y = y0 + t * (y1 - y0)
    const x = x0 + rand() * (x1 - x0)
    const w = 6 + t * 40 * rand()
    d += `M${n(x)} ${n(y)}h${n(w)}v${n(1 + t * 2)}h${n(-w)}z`
  }
  return `<path fill="${color}" opacity="0.35" d="${d}"/>`
}

function birds(list) {
  return `<g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round">${list
    .map(([x, y, s]) => `<path d="M${x} ${y}q${6 * s} ${-6 * s} ${12 * s} 0q${6 * s} ${-6 * s} ${12 * s} 0"/>`)
    .join('')}</g>`
}

// ---------------------------------------------------------------------------
// Scenes
// ---------------------------------------------------------------------------

const SKY = [
  [0, '#160735'], [0.28, '#43157a'], [0.5, '#a3207f'], [0.68, '#f0457a'], [0.84, '#ff8a4c'], [1, '#ffc565'],
]

// Wide hero scene: sunset over the bay, skyline on the horizon, palms framing.
function viceSunset() {
  const rand = seeded(6)
  const W = 1600, H = 1000, HZ = 640
  const defs = `<defs>${linear('sky', SKY)}${linear('sea', [[0, '#5a1a6e'], [0.25, '#2c0c52'], [1, '#0d0420']])}` +
    `${linear('sun-g', [[0, '#fff1a8'], [0.45, '#ffb347'], [1, '#ff3f7f']])}` +
    `${radial('glow', [[0, '#ffd98a', 0.85], [0.35, '#ff7a59', 0.45], [1, '#ff3f7f', 0]])}` +
    `${linear('haze', [[0, '#ff8a4c', 0], [1, '#ff8a4c', 0.55]])}</defs>`
  let body = defs
  body += `<rect width="${W}" height="${HZ}" fill="url(#sky)"/>`
  body += stars(rand, { count: 90, x0: 0, x1: W, y0: 0, y1: 260 })
  body += `<ellipse cx="800" cy="560" rx="620" ry="330" fill="url(#glow)"/>`
  body += slitSun({ id: 'sun', cx: 800, cy: 520, r: 210, slitsFrom: -0.05, count: 8 })
  body += clouds(rand, { count: 26, x0: 0, x1: W, y0: 170, y1: 560, colors: ['#6d2391', '#a42a8a', '#e0457e', '#ff7a5c', '#ffad66'] })
  body += `<rect y="${HZ - 120}" width="${W}" height="120" fill="url(#haze)"/>`
  // Far skyline (hazy) then near skyline across the bay.
  body += skyline(rand, { x0: 860, x1: 1640, baseY: HZ, minH: 20, maxH: 150, fill: '#7a2a7a', minW: 14, maxW: 40 })
  body += skyline(rand, { x0: -20, x1: 560, baseY: HZ, minH: 12, maxH: 80, fill: '#7a2a7a', minW: 14, maxW: 36 })
  body += skyline(rand, { x0: 960, x1: 1640, baseY: HZ, minH: 30, maxH: 260, fill: '#2a0b45', windows: '#ffcf7a', windowChance: 0.16 })
  body += skyline(rand, { x0: -20, x1: 430, baseY: HZ, minH: 20, maxH: 140, fill: '#2a0b45', windows: '#ffcf7a', windowChance: 0.14 })
  // Causeway bridge running out across the water.
  let piers = ''
  for (let x = 420; x < 980; x += 34) piers += `M${x} ${HZ + 2}h4v12h-4z`
  body += `<path fill="#2a0b45" d="M400 ${HZ - 2}H1000V${HZ + 4}H400Z${piers}"/>`
  // Sea.
  body += `<rect y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#sea)"/>`
  body += reflection(rand, { cx: 800, y0: HZ + 4, y1: 940, maxW: 420, colors: ['#ffd27e', '#ffad66', '#ff7a5c', '#f0457a', '#a3207f'] })
  body += sparkles(rand, { count: 70, x0: 0, x1: W, y0: HZ + 8, y1: H, color: '#ff8ac0' })
  // Foreground land + palms.
  body += `<path fill="${INK}" d="M0 ${H}V815C120 790 260 800 380 850S520 960 560 ${H}Z"/>`
  body += `<path fill="${INK}" d="M${W} ${H}V780C1500 770 1380 800 1290 860S1150 960 1120 ${H}Z"/>`
  body += palm(rand, { x: 120, y: 860, height: 560, lean: 0.22, scale: 1.4 })
  body += palm(rand, { x: 300, y: 900, height: 380, lean: 0.34, scale: 1.05 })
  body += palm(rand, { x: 40, y: 900, height: 300, lean: -0.08, scale: 0.9 })
  body += palm(rand, { x: 1470, y: 840, height: 600, lean: -0.24, scale: 1.45 })
  body += palm(rand, { x: 1310, y: 900, height: 340, lean: -0.38, scale: 1 })
  body += birds([[560, 300, 1.2], [600, 325, 0.9], [640, 290, 1], [1010, 240, 0.8], [1045, 260, 0.7]])
  return svg(W, H, body, { preserve: 'xMidYMax slice' })
}

// Side profile of an 80s wedge supercar, roughly 400 x 112 in local units.
function supercar({ x, y, s = 1, rim = '#ff4f9a', glass = 'url(#glass)' }) {
  const body = 'M400 70C386 61 312 52 258 46L203 15C192 10 152 8 136 9L72 33L40 30L34 21H6V28L26 31L4 40L2 76H43A37 37 0 0 1 117 76H283A37 37 0 0 1 357 76H397Z'
  const window = 'M198 19L140 14L103 33L232 41Z'
  const strakes = [52, 58, 64, 70].map((yy) => `M${130 + (yy - 52)} ${yy}H${236 - (yy - 52) * 0.6}`).join('')
  const wheel = (cx) => `<circle cx="${cx}" cy="80" r="29" fill="${INK}"/><circle cx="${cx}" cy="80" r="17" fill="none" stroke="${rim}" stroke-width="3" opacity="0.9"/><circle cx="${cx}" cy="80" r="5" fill="${rim}"/>`
  return `<g transform="translate(${x} ${y}) scale(${s})">` +
    `<ellipse cx="200" cy="106" rx="210" ry="8" fill="#000" opacity="0.45"/>` +
    `<path d="${body}" fill="${INK}"/>` +
    `<path d="${window}" fill="${glass}"/>` +
    `<path d="M400 70C386 61 312 52 258 46L203 15C192 10 152 8 136 9L72 33L40 30" fill="none" stroke="${rim}" stroke-width="2.6" stroke-linejoin="round" opacity="0.95"/>` +
    `<path d="${strakes}" stroke="${rim}" stroke-width="2.2" opacity="0.55"/>` +
    `<rect x="386" y="62" width="12" height="4" rx="2" fill="#fff6d6"/>` +
    `<rect x="3" y="44" width="5" height="12" rx="1.5" fill="#ff2a4f"/>` +
    wheel(80) + wheel(320) +
    `</g>`
}

// Panel: supercar cruising the causeway at sunset.
function causeway() {
  const rand = seeded(11)
  const W = 800, H = 500, HZ = 300
  let body = `<defs>${linear('sky', SKY)}${linear('sea', [[0, '#5a1a6e'], [1, '#170630']])}` +
    `${linear('sun-g', [[0, '#fff1a8'], [0.45, '#ffb347'], [1, '#ff3f7f']])}` +
    `${linear('glass', [[0, '#ffb347'], [0.5, '#f0457a'], [1, '#43157a']], { x2: 1, y2: 1 })}` +
    `${linear('road', [[0, '#2a0b45'], [1, '#0d0420']])}` +
    `${radial('glow', [[0, '#ffd98a', 0.8], [1, '#ff3f7f', 0]])}</defs>`
  body += `<rect width="${W}" height="${HZ}" fill="url(#sky)"/>`
  body += `<ellipse cx="560" cy="280" rx="360" ry="180" fill="url(#glow)"/>`
  body += slitSun({ id: 'sun', cx: 560, cy: 250, r: 120, slitsFrom: 0, count: 6 })
  body += clouds(rand, { count: 12, x0: 0, x1: W, y0: 70, y1: 270, colors: ['#6d2391', '#a42a8a', '#e0457e', '#ff7a5c'], minW: 80, maxW: 260 })
  body += skyline(rand, { x0: -10, x1: 360, baseY: HZ, minH: 16, maxH: 130, fill: '#3a1158', windows: '#ffcf7a', windowChance: 0.12, minW: 12, maxW: 34 })
  body += `<rect y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#sea)"/>`
  body += reflection(rand, { cx: 560, y0: HZ + 3, y1: 380, maxW: 230, colors: ['#ffd27e', '#ff7a5c', '#f0457a'] })
  // Causeway deck with railing posts.
  let posts = ''
  for (let x = -6; x < W; x += 26) posts += `M${x} 352h4v-22h-4z`
  body += `<path fill="${INK}" d="M0 328H${W}V333H0Z${posts}"/>`
  body += `<rect y="352" width="${W}" height="${H - 352}" fill="url(#road)"/>`
  let dashes = ''
  for (let x = 10; x < W; x += 70) dashes += `M${x} 452h38v4h-38z`
  body += `<path fill="#ffd27e" opacity="0.7" d="${dashes}"/>`
  // Speed lines behind the car.
  let speed = ''
  for (let i = 0; i < 12; i++) {
    const yy = 380 + rand() * 60, x0 = rand() * 120, w = 80 + rand() * 160
    speed += `M${n(x0)} ${n(yy)}h${n(w)}v1.6h${n(-w)}z`
  }
  body += `<path fill="#ff8ac0" opacity="0.45" d="${speed}"/>`
  body += supercar({ x: 230, y: 330, s: 1.15 })
  body += palm(rand, { x: 740, y: 352, height: 330, lean: -0.18, scale: 0.9 })
  body += palm(rand, { x: 790, y: 352, height: 220, lean: -0.32, scale: 0.7 })
  return svg(W, H, body)
}

// Panel: an art deco hotel on the strip at night, with neon trim.
function decoHotel() {
  const rand = seeded(23)
  const W = 600, H = 800
  const PINK = '#ff4f9a', TEAL = '#29f0e0'
  let body = `<defs>${linear('sky', [[0, '#090320'], [0.6, '#2a0f4a'], [1, '#6a1d6e']])}` +
    `${linear('facade', [[0, '#f6d8ef'], [1, '#c79ad9']])}` +
    `${linear('street', [[0, '#3a1158'], [1, '#0a0416']])}` +
    `<filter id="neon" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
  body += `<rect width="${W}" height="${H}" fill="url(#sky)"/>`
  body += stars(rand, { count: 60, x0: 0, x1: W, y0: 0, y1: 380 })
  body += `<circle cx="470" cy="110" r="44" fill="#fff4dc"/><circle cx="452" cy="98" r="44" fill="#120827" opacity="0.18"/>`
  body += skyline(rand, { x0: -10, x1: 620, baseY: 640, minH: 60, maxH: 300, fill: '#1c0836', windows: '#ffcf7a', windowChance: 0.1 })
  // Hotel massing: wings + stepped central tower.
  const fac = 'M70 700V330Q70 312 88 312H200V250H228V200H372V250H400V312H512Q530 312 530 330V700Z'
  body += `<path d="${fac}" fill="url(#facade)"/>`
  // Fin on the tower holds the vertical sign (text is overlaid in HTML).
  body += `<path d="M282 200V96H318V200Z" fill="#f6d8ef"/><rect x="290" y="70" width="20" height="30" fill="#f6d8ef"/>`
  // Eyebrow ledges + windows.
  let eyebrows = '', wins = ''
  for (let r = 0; r < 6; r++) {
    const yy = 350 + r * 52
    eyebrows += `M84 ${yy}H516V${yy + 6}H84Z`
    for (let c = 0; c < 8; c++) {
      if (c === 3 || c === 4) continue
      const xx = 100 + c * 52
      wins += `<rect x="${xx}" y="${yy + 14}" width="30" height="26" fill="${rand() < 0.45 ? '#ffd27e' : '#3b1a63'}"/>`
    }
  }
  for (let r = 0; r < 2; r++) wins += `<rect x="248" y="${222 + r * 44}" width="104" height="22" fill="${r ? '#3b1a63' : '#ffd27e'}"/>`
  body += `<path d="${eyebrows}" fill="#a86cc1"/>${wins}`
  // Lobby + awning.
  body += `<rect x="230" y="620" width="140" height="80" fill="#ffd27e"/><path d="M214 616H386L370 600H230Z" fill="${INK}"/>`
  // Neon: roofline in pink, eyebrows in teal.
  body += `<g filter="url(#neon)" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M70 330Q70 312 88 312H200V250H228V200H372V250H400V312H512Q530 312 530 330" stroke="${PINK}" stroke-width="4"/>` +
    `<path d="M282 200V96H318V200" stroke="${PINK}" stroke-width="3"/>` +
    `<path d="M84 402H516M84 558H516" stroke="${TEAL}" stroke-width="3"/>` +
    `<path d="M230 620H370" stroke="${TEAL}" stroke-width="4"/>` +
    `</g>`
  // Street, palms, a parked supercar.
  body += `<rect y="700" width="${W}" height="100" fill="url(#street)"/>`
  body += `<path d="M0 700H${W}V706H0Z" fill="${PINK}" opacity="0.55"/>`
  body += palm(rand, { x: 40, y: 760, height: 520, lean: 0.12, scale: 1.1 })
  body += palm(rand, { x: 570, y: 770, height: 460, lean: -0.14, scale: 1.05 })
  body += supercar({ x: 150, y: 676, s: 0.75, rim: TEAL, glass: '#3b1a63' })
  return svg(W, H, body)
}

// A compact skyline strip used as a section divider / footer silhouette.
function skylineStrip() {
  const rand = seeded(42)
  const W = 1600, H = 260
  let body = skyline(rand, { x0: -20, x1: 1640, baseY: H, minH: 30, maxH: 200, fill: '#1a0833', windows: '#ffcf7a', windowChance: 0.1 })
  body += palm(rand, { x: 160, y: H + 10, height: 190, lean: 0.2, scale: 0.8, fill: '#0e0420' })
  body += palm(rand, { x: 1420, y: H + 10, height: 205, lean: -0.22, scale: 0.85, fill: '#0e0420' })
  body += palm(rand, { x: 900, y: H + 10, height: 140, lean: 0.1, scale: 0.65, fill: '#0e0420' })
  return svg(W, H, body, { preserve: 'xMidYMax slice' })
}

mkdirSync(OUT, { recursive: true })
const files = {
  'vice-sunset.svg': viceSunset(),
  'causeway.svg': causeway(),
  'deco-hotel.svg': decoHotel(),
  'skyline-strip.svg': skylineStrip(),
}
for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(OUT, name), content)
  console.log(`wrote public/art/${name} (${(content.length / 1024).toFixed(1)} KB)`)
}
