import { KITCHEN as K, NORTH_HOUSE as N, WELL, GATE } from '../layout.js'
import { canvas, random, wash, stroke } from './paint.js'

// Modulate the existing contact colours in world space. These marks are
// tied to the openings and the pump, independent of the repeating grain.
const spot = (x, y) => Math.exp(-x * x - y * y)
export function patina(name, p, top) {
  const { x, y, z } = p
  if (name === 'yard' && top) {
    const irregular = 0.84 + 0.11 * Math.sin(x * 7 + z * 13) + 0.06 * Math.cos(x * 17 - z * 7)
    const wet = spot((x - WELL.x) / 1.04, (z - WELL.z - 0.36) / 0.94)
    const wallEnd = Math.max(0, K.rect.z0 - z, z - K.rect.z1)
    const edge = spot((x - K.rect.x1) / 0.26, wallEnd / 0.3) + spot((z - N.rect.z1) / 0.44, 0)
    const dust =
      spot((x - K.rect.x1 - 0.36) / 0.81, (z - K.door.z) / 0.51) +
      spot((x - GATE.x) / 1.25, (z - (GATE.z0 + GATE.z1) * 0.5) / 0.7)
    const patch =
      0.052 * Math.sin(x * 2 + z * 0.5) * Math.cos(3.1 * z - x * 0.73) + 0.031 * Math.cos(x * 7 + z * 3)
    return 1 + patch + irregular * (0.16 * dust - 0.38 * wet - 0.21 * edge)
  }
  if (name === 'step') {
    const tread = N.steps
    const worn = N.rooms.reduce((d, { door }) => d + spot((x - door.x) / 0.55, 0), 0)
    if (top) {
      const depth = N.rect.z1 + Math.round((N.floor - y) / tread.rise + 1) * tread.run - z
      return 0.88 + 0.15 * worn + 0.12 * spot(depth / 0.045, 0)
    }
    return 0.85 - 0.26 * spot((y % tread.rise) / 0.047, 0)
  }
  if (name !== 'brick' || top || Math.abs(z - N.rect.z1) > 0.005) return 1
  const mottling = Math.sin(x * 3.4 + y) * Math.cos(y * 3.7 - x * 2)
  let factor =
    0.97 +
    0.065 * mottling -
    0.24 * spot((y - N.floor) / 0.28, 0) -
    0.19 * spot((y - N.height + 0.13) / 0.21, 0)
  for (const room of N.rooms) {
    for (const opening of room.windows) {
      const drop = N.floor + opening.sill - y
      if (drop < 0 || drop > 1.3) continue
      const u = Math.abs(x - opening.x)
      const run = spot((u - opening.width * 0.5) / 0.088, drop / 0.65)
      factor -=
        run * (0.25 + 0.067 * Math.sin(52 * x + drop * 4)) +
        0.18 * spot(u / (opening.width * 0.61), drop / 0.26)
    }
  }
  return factor
}

// Short, broken heel scuffs. Projected onto the earth without adding a path
// or changing the walking surface. Each patch has its own orientation.
export function scuffs(root, { face }) {
  const r = random(624)
  const places = [
    [K.rect.x1 + 0.51, K.door.z, 0.16],
    [N.rooms[0].door.x, -2.81, 1.02],
    [N.rooms[1].door.x, -2.78, -0.68],
    [GATE.x + 0.86, 6.54, -0.22],
    [WELL.x - 0.24, WELL.z + 1.42, 0.61],
    [0.88, 1.08, -0.56],
  ]
  // Parent boxes carry non-uniform scales. Use a separate level frame.
  for (const [x, z, angle] of places) {
    const c = canvas(256)
    for (let i = 0; i < 20; i++) {
      const u = 64 + r() * 125,
        y = 68 + r() * 120
      wash(c, u, y, 18 + r() * 50, i % 2 ? '#57331429' : '#fff5c42c')
    }
    for (let i = 0; i < 6; i++) {
      const x = 53 + r() * 129,
        y = 49 + r() * 120
      c.save()
      c.translate(x, y)
      c.rotate((r() - 0.5) * 1.1)
      for (let j = 0; j < 15; j++) {
        const u = r() * 20,
          v = r() * 16
        stroke(c, j % 3 ? '#5c371948' : '#ffe4ab7c', 0.6 + 2 * r(), [
          [u, v],
          [u + 6 + r() * 13, v + r() * 2],
          [u + 19 + r() * 25, v - 2 + r() * 4],
        ])
      }
      c.restore()
    }
    const o = face(root, c, x, 0.001, z, 1.05, 1.05)
    o.name = 'earth-scuff'
    o.rotation.set(-Math.PI / 2, 0, angle)
    o.material.depthWrite = false
    o.material.opacity = 0.68
    o.raycast = () => {}
  }
}
