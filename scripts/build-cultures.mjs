// 由地图地块 + 国家档案重算文化名录与各国文化构成，输出 docs/.vitepress/data/cultures.mjs
// 用法: node scripts/build-cultures.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = join(root, 'docs/.vitepress/data')

const countries = (await import(pathToFileURL(join(dataDir, 'countries.mjs')).href)).default
const map = (await import(pathToFileURL(join(dataDir, 'map.mjs')).href)).default
const prev = (await import(pathToFileURL(join(dataDir, 'cultures.mjs')).href)).default

// 文化名称/配色沿用上一版（地图的 culture 图层没有单独导出，只能按 id 继承）
const meta = new Map((prev.cultures || []).map((c) => [c.id, { name: c.name, color: c.color }]))

const geo = JSON.parse(readFileSync(join(root, 'docs/public/map/cells.geojson'), 'utf8'))

// ---- 文化归属补齐 ----
// cells.geojson 的 cultureId 来自旧存档，很多新并入政权的地块仍是 0（未画文化）。
// 这里对「属于某政权但没有文化」的地块，用最近的有文化地块补齐，避免整国 100% 无归属。
{
  const info = []
  for (const f of geo.features) {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
    let sx = 0, sy = 0, n = 0
    for (const poly of polys) for (const ring of poly) for (const [x, y] of ring) { sx += x; sy += y; n++ }
    info.push({ f, x: n ? sx / n : 0, y: n ? sy / n : 0 })
  }

  const CELL = 8
  const buckets = new Map()
  const key = (x, y) => `${Math.floor(x / CELL)},${Math.floor(y / CELL)}`
  for (const it of info) {
    if ((it.f.properties.c ?? 0) > 0) {
      const k = key(it.x, it.y)
      if (!buckets.has(k)) buckets.set(k, [])
      buckets.get(k).push(it)
    }
  }

  const nearestCulture = (x, y) => {
    const bx = Math.floor(x / CELL)
    const by = Math.floor(y / CELL)
    for (let r = 1; r <= 6; r++) {
      let best = null
      let bestD = Infinity
      for (let dx = -r; dx <= r; dx++) {
        for (let dy = -r; dy <= r; dy++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue
          const list = buckets.get(`${bx + dx},${by + dy}`)
          if (!list) continue
          for (const it of list) {
            const d = (it.x - x) ** 2 + (it.y - y) ** 2
            if (d < bestD) { bestD = d; best = it }
          }
        }
      }
      if (best) return best.f.properties.c
    }
    return 0
  }

  let filled = 0
  for (const it of info) {
    const pr = it.f.properties
    if ((pr.c ?? 0) === 0 && pr.s > 0) {
      const c = nearestCulture(it.x, it.y)
      if (c) { pr.c = c; filled++ }
    }
  }
  console.log('补齐文化归属的地块:', filled)
  if (filled) writeFileSync(join(root, 'docs/public/map/cells.geojson'), JSON.stringify(geo), 'utf8')
}

const parsePop = (raw) => {
  const m = /^([\d.]+)\s*([KM]?)$/i.exec(String(raw || '').trim())
  if (!m) return 0
  const n = Number(m[1])
  const unit = m[2].toUpperCase()
  return Math.round(unit === 'K' ? n * 1e3 : unit === 'M' ? n * 1e6 : n)
}

const countryByName = new Map(countries.map((c) => [c.name, c]))
const stateByI = new Map(map.states.filter((s) => s.i > 0).map((s) => [s.i, s]))

// 逐地块汇总
const cultureAgg = new Map() // id -> {cells, population, countries: Map(name -> pop)}
const stateAgg = new Map() // stateId -> {cells, pop, cultures: Map(id -> {cells, pop})}
let totalCells = 0
let totalPop = 0

for (const f of geo.features) {
  const pr = f.properties || {}
  const cid = pr.c ?? 0
  const sid = pr.s ?? 0
  const pop = Number(pr.p) || 0
  totalCells += 1
  totalPop += pop

  if (!cultureAgg.has(cid)) cultureAgg.set(cid, { cells: 0, population: 0, countries: new Map() })
  const ca = cultureAgg.get(cid)
  ca.cells += 1
  ca.population += pop

  if (sid > 0) {
    const st = stateByI.get(sid)
    const country = st?.country || null
    if (country) {
      ca.countries.set(country, (ca.countries.get(country) || 0) + pop)
    }
    if (!stateAgg.has(sid)) stateAgg.set(sid, { cells: 0, pop: 0, cultures: new Map() })
    const sa = stateAgg.get(sid)
    sa.cells += 1
    sa.pop += pop
    const cm = sa.cultures.get(cid) || { cells: 0, pop: 0 }
    cm.cells += 1
    cm.pop += pop
    sa.cultures.set(cid, cm)
  }
}

const cultures = [...cultureAgg.entries()]
  .map(([id, a]) => {
    const m = meta.get(id) || { name: id === 0 ? '无归属' : `文化 ${id}`, color: '#8a9a94' }
    const list = [...a.countries.entries()]
      .map(([name, pop]) => ({ name, share: a.population ? Math.round((pop / a.population) * 1000) / 1000 : 0, pop: Math.round(pop) }))
      .sort((x, y) => y.pop - x.pop)
      .slice(0, 8)
    return { id, name: m.name, color: m.color, cells: a.cells, population: Math.round(a.population), countries: list }
  })
  .sort((x, y) => y.population - x.population)

const states = [...stateAgg.entries()]
  .map(([sid, a]) => {
    const st = stateByI.get(sid)
    const country = st?.country ? countryByName.get(st.country) : null
    if (!country) return null
    const official = parsePop(country.population)
    const total = a.pop || 1
    const parts = [...a.cultures.entries()]
      .map(([cid, v]) => {
        const m = meta.get(cid) || { name: cid === 0 ? '无归属' : `文化 ${cid}` }
        const share = v.pop / total
        return { id: cid, name: m.name, cells: v.cells, share: Math.round(share * 1000) / 1000, pop: Math.round(official * share) }
      })
      .sort((x, y) => y.pop - x.pop)
      .slice(0, 8)
    return {
      stateId: sid,
      stateName: st.name,
      country: country.name,
      slug: country.slug,
      officialPopulation: official,
      cells: a.cells,
      cultures: parts
    }
  })
  .filter(Boolean)
  .sort((x, y) => y.officialPopulation - x.officialPopulation)

const out = {
  generatedAt: new Date().toISOString().slice(0, 10),
  totals: { cells: totalCells, population: Math.round(totalPop) },
  cultures,
  states
}

writeFileSync(
  join(dataDir, 'cultures.mjs'),
  `// 由 scripts/build-cultures.mjs 生成：文化名录与各国文化构成\nexport default ${JSON.stringify(out, null, 1)}\n`,
  'utf8'
)

console.log('cultures:', cultures.length, 'states:', states.length, 'cells:', totalCells, 'pop:', Math.round(totalPop))
console.log('top cultures:', cultures.slice(0, 6).map((c) => `${c.name}(${c.cells}格/${c.population}人)`).join('、'))
