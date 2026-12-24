const fs = require('node:fs')
const path = require('node:path')

const origin = {lat: 22.99884, lon: 120.218}
const bounds = [120.207, 22.990, 120.230, 23.009]
const tiles = [
  [bounds[0], bounds[1], 120.2185, 22.9995],
  [120.2185, bounds[1], bounds[2], 22.9995],
  [bounds[0], 22.9995, 120.2185, bounds[3]],
  [120.2185, 22.9995, bounds[2], bounds[3]],
]

function attrs(text) {
  return Object.fromEntries([...text.matchAll(/([\w:]+)="([^"]*)"/g)].map(m => [m[1], m[2]]))
}

function parseOSM(xml) {
  const nodes = new Map(), ways = new Map(), relations = new Map()
  for (const m of xml.matchAll(/<node\b([^>]*?)(?:\/>|>([\s\S]*?)<\/node>)/g)) {
    const a = attrs(m[1]), tags = Object.fromEntries([...(m[2] || '').matchAll(/<tag\b([^>]*?)\/>/g)].map(t => { const x = attrs(t[1]); return [x.k, x.v] }))
    nodes.set(a.id, {id: a.id, lat: +a.lat, lon: +a.lon, tags})
  }
  for (const m of xml.matchAll(/<way\b([^>]*?)>([\s\S]*?)<\/way>/g)) {
    const a = attrs(m[1]), body = m[2]
    ways.set(a.id, {
      id: a.id,
      refs: [...body.matchAll(/<nd\b[^>]*?ref="(\d+)"[^>]*?\/>/g)].map(n => n[1]),
      tags: Object.fromEntries([...body.matchAll(/<tag\b([^>]*?)\/>/g)].map(t => { const x = attrs(t[1]); return [x.k, x.v] })),
    })
  }
  for (const m of xml.matchAll(/<relation\b([^>]*?)>([\s\S]*?)<\/relation>/g)) {
    const a = attrs(m[1]), body = m[2]
    relations.set(a.id, {
      id: a.id,
      members: [...body.matchAll(/<member\b([^>]*?)\/>/g)].map(t => attrs(t[1])),
      tags: Object.fromEntries([...body.matchAll(/<tag\b([^>]*?)\/>/g)].map(t => { const x = attrs(t[1]); return [x.k, x.v] })),
    })
  }
  return {nodes, ways, relations}
}

async function download(url) {
  const response = await fetch(url, {headers: {'user-agent': 'NCKU-campus-model/0.1 (educational 3D mapping)'}})
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`)
  return response.text()
}

function stitch(segments) {
  const rings = []
  while (segments.length) {
    let ring = segments.pop().slice()
    let changed = true
    while (changed && ring[0] !== ring.at(-1)) {
      changed = false
      for (let i = segments.length - 1; i >= 0; i--) {
        const next = segments[i]
        if (ring.at(-1) === next[0]) ring.push(...next.slice(1))
        else if (ring.at(-1) === next.at(-1)) ring.push(...next.slice(0, -1).reverse())
        else if (ring[0] === next.at(-1)) ring.unshift(...next.slice(0, -1))
        else if (ring[0] === next[0]) ring.unshift(...next.slice(1).reverse())
        else continue
        segments.splice(i, 1)
        changed = true
        break
      }
    }
    if (ring.length >= 4 && ring[0] === ring.at(-1)) rings.push(ring)
  }
  return rings
}

function inside(point, ring) {
  const [x, z] = point
  let yes = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, zi] = ring[i], [xj, zj] = ring[j]
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) yes = !yes
  }
  return yes
}

function inCampus(point, outer, inner) {
  return outer.some(ring => inside(point, ring)) && !inner.some(ring => inside(point, ring))
}

function cross(a, b) { return a[0] * b[1] - a[1] * b[0] }

function clipLine(points, outer, inner) {
  const rings = [...outer, ...inner], lines = []
  let line = null
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i], r = [b[0] - a[0], b[1] - a[1]], cuts = [0, 1]
    for (const ring of rings) for (let j = 1; j < ring.length; j++) {
      const c = ring[j - 1], d = ring[j], s = [d[0] - c[0], d[1] - c[1]], denominator = cross(r, s)
      if (Math.abs(denominator) < 1e-8) continue
      const delta = [c[0] - a[0], c[1] - a[1]], t = cross(delta, s) / denominator, u = cross(delta, r) / denominator
      if (t > 0 && t < 1 && u >= 0 && u <= 1) cuts.push(t)
    }
    cuts.sort((x, y) => x - y)
    const unique = cuts.filter((t, n) => n === 0 || t - cuts[n - 1] > 1e-7)
    for (let j = 1; j < unique.length; j++) {
      const t0 = unique[j - 1], t1 = unique[j], tm = (t0 + t1) / 2
      const mid = [a[0] + r[0] * tm, a[1] + r[1] * tm]
      if (!inCampus(mid, outer, inner)) { line = null; continue }
      const start = [a[0] + r[0] * t0, a[1] + r[1] * t0], end = [a[0] + r[0] * t1, a[1] + r[1] * t1]
      if (line && Math.hypot(line.at(-1)[0] - start[0], line.at(-1)[1] - start[1]) < .02) line.push(end)
      else { line = [start, end]; lines.push(line) }
    }
  }
  return lines.filter(points => points.length >= 2)
}

function project(node) {
  const x = (node.lon - origin.lon) * 111320 * Math.cos(origin.lat * Math.PI / 180)
  const z = (origin.lat - node.lat) * 111320
  return [Math.round(x * 100) / 100, Math.round(z * 100) / 100]
}

async function main() {
  console.log('Downloading NCKU campus boundary relation…')
  const boundaryData = parseOSM(await download('https://api.openstreetmap.org/api/0.6/relation/6038644/full'))
  const boundary = boundaryData.relations.get('6038644')
  if (!boundary || boundary.tags.name !== '國立成功大學') throw new Error('Expected the NCKU campus boundary relation was not found')
  const memberRings = {outer: [], inner: []}
  for (const member of boundary.members.filter(m => m.type === 'way')) {
    const way = boundaryData.ways.get(member.ref)
    if (way) memberRings[member.role]?.push(way.refs)
  }
  const outer = stitch(memberRings.outer).map(ids => ids.map(id => project(boundaryData.nodes.get(id))))
  const inner = stitch(memberRings.inner).map(ids => ids.map(id => project(boundaryData.nodes.get(id))))
  if (!outer.length) throw new Error('Campus relation boundary could not be assembled')

  const nodes = new Map(boundaryData.nodes), ways = new Map(boundaryData.ways)
  for (let i = 0; i < tiles.length; i++) {
    const [west, south, east, north] = tiles[i]
    const bbox = [west, south, east, north].join(',')
    console.log(`Downloading OSM footprint tile ${i + 1}/${tiles.length}…`)
    const part = parseOSM(await download(`https://api.openstreetmap.org/api/0.6/map?bbox=${bbox}`))
    for (const [id, node] of part.nodes) nodes.set(id, node)
    for (const [id, way] of part.ways) ways.set(id, way)
  }

  const buildings = [], grounds = [], routes = []
  for (const way of ways.values()) {
    if (way.refs.length < 2) continue
    const coords = way.refs.map(id => nodes.get(id)).filter(Boolean).map(project)
    if (coords.length !== way.refs.length) continue
    const intersectsCampus = coords.some(point => inCampus(point, outer, inner))
    if (!intersectsCampus) continue
    const name = way.tags['name:zh'] || way.tags.name || way.tags['name:en'] || ''
    const closed = way.refs[0] === way.refs.at(-1)
    if (way.tags.building && closed) {
      const levels = Number(way.tags['building:levels']) || null
      const height = Number(String(way.tags.height || '').replace(/\s*m$/, '')) || (levels ? levels * 3.5 : null)
      buildings.push({
        id: `way/${way.id}`, name, building: way.tags.building, levels, height,
        roofShape: way.tags['roof:shape'] || null,
        roofMaterial: way.tags['roof:material'] || way.tags.roof || null,
        facadeMaterial: way.tags['building:material'] || way.tags.material || null,
        footprint: coords,
      })
    }
    if (closed && !way.tags.building && (way.tags.leisure || way.tags.landuse || way.tags.natural || way.tags.waterway === 'riverbank')) {
      grounds.push({id: `way/${way.id}`, name, kind: way.tags.leisure || way.tags.landuse || way.tags.natural || way.tags.waterway, outline: coords})
    }
    if (way.tags.highway) {
      const segments = clipLine(coords, outer, inner)
      segments.forEach((points, index) => routes.push({id: `way/${way.id}${index ? `/${index}` : ''}`, name, highway: way.tags.highway, points}))
    }
  }
  const trees = [...nodes.values()].filter(node => node.tags.natural === 'tree').filter(node => {
    const point = project(node)
    return inCampus(point, outer, inner)
  }).map(node => ({id: `node/${node.id}`, point: project(node), species: node.tags.species || null, height: Number(node.tags.height) || null}))
  buildings.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant') || a.id.localeCompare(b.id))
  const result = {
    schemaVersion: 1,
    source: 'OpenStreetMap API, NCKU relation 6038644 and campus-area building ways',
    retrievedAt: new Date().toISOString(),
    license: 'Open Database License (ODbL) 1.0',
    attribution: '© OpenStreetMap contributors — https://www.openstreetmap.org/copyright',
    projection: {type: 'local equirectangular approximation', origin, axes: 'x east, z south', units: 'metres'},
    campusBoundary: {osmRelation: 'relation/6038644', outer, inner},
    buildings,
    grounds,
    routes,
    trees,
  }
  const output = path.join(__dirname, '..', 'data', 'ncku-campus.json')
  fs.mkdirSync(path.dirname(output), {recursive: true})
  fs.writeFileSync(output, `${JSON.stringify(result)}\n`)
  console.log(`Saved ${buildings.length} campus building footprints to ${path.relative(process.cwd(), output)}`)
}

main().catch(error => { console.error(error); process.exitCode = 1 })
