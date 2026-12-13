import { GATE as gate, DETAIL, MODEL } from '../layout.js'
import { group, block, colors } from '../core/blocks.js'

export function gateLeaves(root) {
  const { angle, thickness } = MODEL.gateLeaf
  const g = group(root, 'gate', 'gate')
  const len = (gate.z1 - gate.z0) / 2
  for (const dir of [1, -1]) {
    const hinge = dir === 1 ? gate.z0 : gate.z1
    const leaf = block(
      g,
      colors.gate,
      gate.x + (len * Math.sin(angle)) / 2,
      gate.height / 2,
      hinge + (dir * len * Math.cos(angle)) / 2,
      thickness,
      gate.height,
      len,
    )
    leaf.rotation.y = dir * angle
  }
}

export function ironGate(root, { frame, box, drum, ring }) {
  const g = root.getObjectByName('gate')
  const { plate, bars, ring: r, bar: b } = DETAIL.gate
  const len = (gate.z1 - gate.z0) / 2
  const { angle, thickness: t } = MODEL.gateLeaf
  const h = gate.height
  g.clear()
  for (const dir of [1, -1]) {
    const pivot = frame(g, 'pivot', gate.x, 0, dir === 1 ? gate.z0 : gate.z1, dir * angle)
    const leaf = frame(pivot, 'leaf', 0, 0, (dir * len) / 2, Math.PI / 2)
    box(leaf, 'rust', 0, plate / 2, 0, len, plate, b).userData.solid = true
    for (const y of [plate * 0.17, plate * 0.84, plate, h - 0.17]) box(leaf, 'rust', 0, y, 0, len, b * 2, t)
    for (let j = 0; j <= bars; j++) {
      const x = (j / bars - 0.5) * (len - b)
      box(leaf, 'rust', x, (h + plate) / 2 - 0.045, 0, b, h - plate - 0.09, b).userData.solid = true
      drum(leaf, 0x42342c, x, h - 0.05, 0, 0.001, b * 0.84, 0.1, 6)
    }
    for (const edge of [-1, 1]) {
      box(leaf, 'rust', -dir * len * 0.36, plate * 0.83, t * 0.6 * edge, b * 3, b * 3, b)
      ring(leaf, 0xbb9056, -dir * len * 0.36, plate * 0.83 - r, t * 1.12 * edge, r, b * 0.4)
    }
  }
}
