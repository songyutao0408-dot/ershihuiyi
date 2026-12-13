import { PIGPEN as p, DETAIL, MODEL } from '../layout.js'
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

export function penDetails(root, tools) {
  const { box, frame, drum } = tools
  const pen = root.getObjectByName('pigpen')
  const { rect: r, wall: t, gate, shed, wallH: h, trough } = p
  const { slats, cap, troughWidth, ridges, post } = DETAIL.pen
  const fence = pen.children.find((child) => child.position.z === gate.z)
  pen.remove(fence)
  const g = frame(pen, 'wicket', r.x0 + t / 2, 0, gate.z, Math.PI / 2)
  for (let j = 0; j < slats; j++)
    box(g, 'wood', ((j + 0.5) / slats - 0.5) * gate.width, h / 2, 0, 0.07, h, 0.04).userData.solid = true
  for (const y of [0.22 * h, 0.78 * h]) box(g, 'wood', 0, y, 0.04, gate.width, 0.08, 0.05)
  for (const obj of pen.children.filter((o) => o.isMesh)) {
    box(pen, 'cement', obj.position.x, h, obj.position.z, obj.scale.x + 0.024, cap, obj.scale.z + 0.024)
  }
  const canopy = pen.getObjectByName('shed')
  for (const support of canopy.children.slice(1)) tools.finish(support, 'wood')
  const sheet = canopy.children[0],
    { x, y, z } = sheet.position
  const lid = frame(canopy, 'corrugated', x, y, z)
  lid.rotation.z = sheet.rotation.z
  const len = sheet.scale.x,
    d = sheet.scale.z
  box(lid, 'cement', 0, 0, 0, len, cap, d, 0x888b89)
  for (let i = 0; i < ridges; i++)
    drum(lid, 0x727775, 0, 0, d * ((i + 0.5) / ridges - 0.5), 0.057, 0.057, len, 20).rotation.z = Math.PI / 2
  for (const dz of [-d * 0.27, d * 0.26]) box(lid, 'brick', 0, 0.09, dz, 0.245, 0.072, 0.115)
  canopy.remove(sheet)
  box(canopy, 'wood', shed.x0, shed.low - post, z, post, post, d)
  const w = r.x1 - r.x0
  box(pen, 'yard', r.x0 + w / 2, 0.007, z, w, 0.015, d, 0x846f58)
  box(pen, 'straw', mid(shed.x0, r.x1), 0.022, z, r.x1 - shed.x0, 0.03, d)
  const a = frame(pen, 'trough', trough.x, 0, mid(trough.z0, trough.z1)),
    l = trough.z1 - trough.z0
  box(a, 'cement', 0, 0.036, 0, troughWidth, 0.07, l, 0x777467)
  for (const dir of [-1, 1]) {
    box(a, 'cement', (dir * troughWidth) / 2, 0.096, 0, 0.035, 0.19, l)
    box(a, 'cement', 0, 0.096, (dir * l) / 2, troughWidth, 0.19, 0.038)
  }
}
