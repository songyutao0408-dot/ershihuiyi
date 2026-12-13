import { Box3, Vector3, MathUtils } from 'three'
import {
  NORTH_HOUSE as N,
  KITCHEN as K,
  WEST_ROOM as W,
  TREES,
  WATER_VAT,
  LOT,
  GATE,
  TOILET,
  WALK,
  GARDEN,
} from '../layout.js'

const doors = [
  ...N.rooms.map((room) => ['z', 'x', N.rect.z1, room.door.x]),
  ['x', 'z', K.rect.x1, K.door.z],
  ['x', 'z', W.origin.x + W.partition.x, W.origin.z + W.innerDoor.z],
  ['x', 'z', GATE.x, (GATE.z0 + GATE.z1) / 2],
  ['x', 'z', TOILET.rect.x0, TOILET.door.z],
]
// Transform the footprint into object space so the gate, open door leaves
// and tilted stone slabs retain their actual outline.
export function terrain(root) {
  root.updateMatrixWorld(true)
  const walls = [],
    floors = []
  root.traverse((o) => {
    if (!o.userData.solid || !o.isMesh) return
    if (o.userData.radius) {
      const center = o.getWorldPosition(new Vector3())
      walls.push((x, z, r) => {
        if (o.userData.moving) o.getWorldPosition(center)
        return Math.hypot(x - center.x, z - center.z) < o.userData.radius + r
      })
      return
    }
    if (o.geometry.type !== 'BoxGeometry' || o.name === 'swing-seat') return
    const bounds = new Box3().setFromObject(o)
    if (bounds.max.y <= 0 || bounds.min.y > 1.87 || o.userData.lintel) return
    const inv = o.matrixWorld.clone().invert(),
      p = new Vector3(),
      s = o.getWorldScale(new Vector3())
    const contains = (x, z, r = 0) => {
      p.set(x, bounds.min.y, z).applyMatrix4(inv)
      return Math.abs(p.x) <= 0.5 + r / s.x && Math.abs(p.z) <= 0.5 + r / s.z
    }
    if (bounds.max.y <= N.floor + 0.001 && o.parent.name !== 'pump' && o.parent.name !== 'bellows') {
      floors.push({ contains, y: bounds.max.y })
    } else walls.push(contains)
  })
  for (const t of [...TREES, { ...WATER_VAT, trunkRadius: WATER_VAT.bellyRadius }]) {
    walls.push(
      (x, z, r) => Math.hypot(x - t.x, z - t.z) < r + t.trunkRadius + (t.kind === 'jujube' ? 0.12 : 0),
    )
  }
  for (const box of [
    K.stove,
    GARDEN.rect,
    {
      x0: N.shrine.x - N.shrine.width / 2,
      x1: N.shrine.x + N.shrine.width / 2,
      z0: N.rect.z1,
      z1: N.rect.z1 + N.shrine.depth,
    },
  ]) {
    walls.push((x, z, r) => x > box.x0 - r && x < box.x1 + r && z > box.z0 - r && z < box.z1 + r)
  }
  function height(x, z) {
    let h = 0
    for (const f of floors) if (f.contains(x, z)) h = Math.max(h, f.y)
    return h
  }
  const blocked = (x, z, r = WALK.radius) =>
    Math.hypot(x - MathUtils.clamp(x, LOT.x0, LOT.x1), z - MathUtils.clamp(z, LOT.z0, LOT.z1)) > WALK.limit ||
    walls.some((test) => test(x, z, r))
  function move(p, dx, dz) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.045))
    for (let i = 0; i < n; i++) {
      const delta = { x: dx / n, z: dz / n }
      for (const [axis, side, edge, center] of doors) {
        const gap = edge - p[axis],
          off = center - p[side]
        if (
          Math.abs(gap) < 0.86 &&
          Math.abs(off) < 0.52 &&
          Math.abs(delta[axis]) > Math.abs(delta[side]) * 1.5 &&
          (gap * delta[axis] > 0 || Math.abs(gap) < 0.45)
        ) {
          delta[side] += MathUtils.clamp(off, -Math.abs(delta[axis]) * 0.78, Math.abs(delta[axis]) * 0.78)
        }
      }
      for (const axis of ['x', 'z']) {
        const old = p[axis],
          y = height(p.x, p.z)
        p[axis] += delta[axis]
        if (blocked(p.x, p.z) || height(p.x, p.z) > y + 0.17) p[axis] = old
      }
    }
    return height(p.x, p.z)
  }
  return { height, move, blocked }
}
