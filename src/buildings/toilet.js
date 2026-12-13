import { TOILET as toilet } from '../layout.js'
import { group } from '../core/blocks.js'
import { wall } from './walls.js'
export function latrine(root) {
  const { rect: r, wall: t, height, door } = toilet
  const g = group(root, 'toilet', 'toilet')
  wall(g, 'x', r.x0, r.x1, r.z0, t, 0, height)
  wall(g, 'z', r.z0 + t, r.z1, r.x0, t, 0, height, [door])
}
