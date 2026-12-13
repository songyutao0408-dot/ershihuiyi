import { Shape, ExtrudeGeometry } from 'three'
import { WATER_VAT as vat } from '../layout.js'
import { lathe, water } from '../well/pump.js'
import { group } from '../core/blocks.js'
export function waterVat(root, { part, paint, frame, box, drum }) {
  const { x, z, height: h, rimRadius: r, bellyRadius: b, baseRadius: d } = vat
  const g = group(root, 'vat', 'vat')
  g.position.set(x, 0, z)
  const clay = part(
    g,
    lathe([
      [0, 0],
      [d, 0],
      [d, 0.033],
      [b - 0.04, 0.28],
    ]),
    paint(0xb57d52),
    0,
    0,
    0,
  )
  clay.userData.solid = true
  const glaze = paint('pottery')
  const pot = part(
    g,
    lathe([
      [b - 0.04, 0.28],
      [b - 0.012, 0.38],
      [b, 0.52],
      [b - 0.005, 0.61],
      [r - 0.012, h - 0.062],
      [r + 0.012, h - 0.038],
      [r + 0.012, h - 0.01],
      [r, h],
      [r - 0.031, h],
      [r - 0.043, h - 0.04],
      [b - 0.031, 0.58],
      [d, 0.06],
      [0, 0.06],
    ]),
    glaze,
    0,
    0,
    0,
  )
  pot.userData.solid = true
  drum(g, 0, 0, h - 0.094, 0, r - 0.018, r - 0.018, 0.002, 48).material = water
  for (const side of [0, 1]) {
    const lid = frame(g, 'half-lid', side ? b + 0.015 : 0, side ? r + 0.013 : h + 0.01, 0)
    const shape = new Shape()
    shape.absarc(0, 0, r + 0.013, Math.PI / 2, 1.5 * Math.PI)
    shape.closePath()
    const panel = part(
      lid,
      new ExtrudeGeometry(shape, { depth: 0.027, bevelEnabled: false }),
      paint('plank'),
      0,
      0,
      0,
    )
    panel.rotation.x = -Math.PI / 2
    for (const offset of [-0.16, 0.16]) box(lid, 'wood', -0.164, 0.04, offset, 0.279, 0.025, 0.033)
    if (side) lid.rotation.z = 1.87
  }
}
