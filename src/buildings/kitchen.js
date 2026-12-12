import { KITCHEN as k, MODEL } from '../layout.js'
import { group, slab, block, colors, anchor } from '../core/blocks.js'
import { wall, roof } from './walls.js'

export function kitchen(root) {
  const { rect: r, wall: t, floor, door, windows, chimney: c } = k
  const g = group(root, 'kitchen', 'kitchen')
  const top = k.height - MODEL.slab
  slab(g, r, 0, floor, colors.floor)
  for (const z of [r.z0, r.z1 - t]) wall(g, 'x', r.x0, r.x1, z, t, floor, top)
  wall(g, 'z', r.z0 + t, r.z1 - t, r.x0, t, floor, top)
  wall(g, 'z', r.z0 + t, r.z1 - t, r.x1 - t, t, floor, top, [door, ...windows])
  for (const child of g.children)
    if (child.isMesh && (child.position.x > r.x1 - t || child.position.z > r.z1 - t))
      child.userData.cutaway = true
  anchor(g, 'kitchen', { x: r.x0 + t, z: r.z0 + t }, floor, {
    w: r.x1 - r.x0 - 2 * t,
    d: r.z1 - r.z0 - 2 * t,
    h: top - floor,
  })
  block(roof(g, k), colors.wall, c.x, (k.height + c.top) / 2, c.z, c.size, c.top - k.height, c.size)
}
