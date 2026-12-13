import { slab, rect, colors, group } from '../core/blocks.js'
import { MODEL } from '../layout.js'

// Split the wall along its run, leaving full-depth openings above each sill.
export function wall(parent, axis, from, to, edge, t, floor, top, openings = [], color = colors.chalk) {
  const piece = (a, b, low, high) => {
    if (b <= a || high <= low) return
    const r = axis === 'x' ? rect(a, b, edge, edge + t) : rect(edge, edge + t, a, b)
    return slab(parent, r, low, high, color)
  }
  let cursor = from
  for (const o of [...openings].sort((a, b) => a[axis] - b[axis])) {
    const a = o[axis] - o.width / 2,
      b = a + o.width,
      sill = floor + (o.sill ?? 0)
    if (a < cursor || b > to || sill + (o.height ?? 0) > top) throw Error('开口超出墙体或相互重叠')
    piece(cursor, a, floor, top)
    piece(a, b, floor, sill)
    const lintel = piece(a, b, sill + (o.height ?? top - floor), top)
    if (lintel) lintel.userData.lintel = true
    cursor = b
  }
  piece(cursor, to, floor, top)
}

export function roof(parent, { rect: r, wall: t, height, parapet }) {
  const g = group(parent, 'roof')
  g.userData.layer = 'roof'
  slab(g, r, height - MODEL.slab, height, colors.roof)
  if (parapet) {
    for (const z of [r.z0, r.z1 - t]) wall(g, 'x', r.x0, r.x1, z, t, height, height + parapet)
    for (const x of [r.x0, r.x1 - t]) wall(g, 'z', r.z0 + t, r.z1 - t, x, t, height, height + parapet)
  }
  return g
}
