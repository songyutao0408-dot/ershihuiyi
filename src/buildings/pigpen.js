import { PIGPEN as p, MODEL } from '../layout.js'
import { block, group, colors, mid } from '../core/blocks.js'
import { wall } from './walls.js'
export function pigpen(root) {
  const { rect: r, wall: t, gate, shed, wallH: h } = p
  const g = group(root, 'pigpen', 'pig')
  wall(g, 'x', r.x0, r.x1, r.z0, t, 0, h)
  wall(g, 'z', r.z0 + t, r.z1, r.x0, t, 0, h, [gate])
  block(g, colors.wood, r.x0 + t / 2, h / 2, gate.z, MODEL.gateLeaf.thickness, h, gate.width)
  const roof = group(g, 'shed')
  roof.userData.layer = 'roof'
  const w = r.x1 - shed.x0,
    rise = shed.high - shed.low
  const sheet = block(
    roof,
    colors.stone,
    mid(shed.x0, r.x1),
    mid(shed.low, shed.high),
    mid(r.z0, r.z1),
    Math.hypot(w, rise),
    MODEL.shedThickness,
    r.z1 - r.z0,
  )
  sheet.rotation.z = Math.atan2(rise, w)
  for (const z of [r.z0 + t / 2, r.z1 - t / 2])
    block(roof, colors.wood, shed.x0, shed.low / 2, z, t / 2, shed.low, t / 2)
}
