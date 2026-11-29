// 用 .map 里的政权边界（SVG path）重新判定每个地块属于哪个政权，更新 docs/public/map/cells.geojson
// 用法: node scripts/import-map-cells.mjs "path/to/xxx.map"
// 说明：.map 存档里不含 pack 数据，无法直接拿到 cell→state；这里把 SVG 的 stateN 路径
// 变换到 GeoJSON 坐标系后，用点落多边形的方式给每个地块定归属。
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const srcPath = process.argv[2] || 'D:/Backup/Downloads/葬火之后 2026-11-29-17-34.map'
const geoPath = join(root, 'docs/public/map/cells.geojson')

const raw = readFileSync(srcPath, 'utf8')
const svgStart = raw.indexOf('<svg')
const svgEnd = raw.indexOf('</svg>') + 6
const svg = raw.slice(svgStart, svgEnd)

const T = { sx: 0.18695, ox: -178.38, sy: -0.18751, oy: 89.56 }
const gx = (x) => x * T.sx + T.ox
const gy = (y) => y * T.sy + T.oy

function parsePath(d) {
  const tokens = d.match(/[MLZmlz]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || []
  const polygons = []
  let current = null
  let nums = []
  let cmd = null
  const flushCmd = () => {
    if (!current) return
    if (cmd === 'L' || cmd === 'M') {
      for (let i = 0; i + 1 < nums.length; i += 2) current.push([gx(nums[i]), gy(nums[i + 1])])
    }
    nums = []
  }
  for (const tok of tokens) {
    if (/[MLZmlz]/.test(tok)) {
      flushCmd()
      cmd = tok.toUpperCase()
      if (cmd === 'M' || cmd === 'Z') {
        if (current && current.length > 2) polygons.push(current)
        current = cmd === 'M' ? [] : null
      }
      continue
    }
    nums.push(Number(tok))
  }
  flushCmd()
  if (current && current.length > 2) polygons.push(current)
  return polygons
}

const shapes = []
{
  const byId = new Map()
  for (const m of svg.matchAll(/<path\b[^>]*>/g)) {
    const tag = m[0]
    const idm = tag.match(/id="state(\d+)"/)
    if (!idm) continue
    const dm = tag.match(/\bd="([^"]+)"/)
    const fm = tag.match(/fill="(#[0-9a-fA-F]{6})"/i)
    if (!dm || !fm) continue
    const sid = Number(idm[1])
    const polys = parsePath(dm[1])
    if (!polys.length) continue
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    for (const ring of polys) for (const [x, y] of ring) {
      if (x < x0) x0 = x
      if (x > x1) x1 = x
      if (y < y0) y0 = y
      if (y > y1) y1 = y
    }
    const cur = byId.get(sid)
    // 同一政权可能有 body / halo 多条路径：取点最多的那条
    const pts = polys.reduce((n, r) => n + r.length, 0)
    if (!cur || pts > cur.pts) byId.set(sid, { i: sid, polys, box: [x0, y0, x1, y1], pts })
  }
  shapes.push(...byId.values())
}
console.log('state shapes:', shapes.length)

function inRing(x, y, ring) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

function stateAt(x, y) {
  for (const sh of shapes) {
    const [x0, y0, x1, y1] = sh.box
    if (x < x0 || x > x1 || y < y0 || y > y1) continue
    let hit = false
    for (const ring of sh.polys) {
      if (inRing(x, y, ring)) {
        hit = true
        break
      }
    }
    if (hit) return sh.i
  }
  return 0
}

const geo = JSON.parse(readFileSync(geoPath, 'utf8'))
let changed = 0
const counts = new Map()
for (const f of geo.features) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
  let sx = 0, sy = 0, n = 0
  for (const poly of polys) for (const ring of poly) for (const [x, y] of ring) { sx += x; sy += y; n++ }
  const cx = n ? sx / n : 0
  const cy = n ? sy / n : 0
  const sid = stateAt(cx, cy)
  if (f.properties.s !== sid) {
    f.properties.s = sid
    changed++
  }
  counts.set(sid, (counts.get(sid) || 0) + 1)
}

console.log('cells:', geo.features.length, 'changed:', changed, 'owned:', geo.features.filter((f) => f.properties.s > 0).length)
const top = [...counts.entries()].filter(([k]) => k > 0).sort((a, b) => b[1] - a[1]).slice(0, 12)
console.log('每政权地块数 top:', top.map(([k, v]) => `${k}:${v}`).join(' '))
writeFileSync(geoPath, JSON.stringify(geo), 'utf8')
console.log('written:', (JSON.stringify(geo).length / 1024 / 1024).toFixed(2), 'MB')
