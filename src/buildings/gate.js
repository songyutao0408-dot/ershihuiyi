import { GATE as gate, MODEL } from '../layout.js'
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
