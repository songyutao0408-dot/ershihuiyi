import { SphereGeometry, CylinderGeometry } from 'three'
import { TREES, MODEL, SWING } from '../layout.js'
import { solid, colors, group, block } from '../core/blocks.js'
const ball = new SphereGeometry(1, 40, 24)
const cylinder = new CylinderGeometry(1, 1, 1, 32)

export function trees(root) {
  for (const tree of TREES) {
    const { id, x, z, kind, height, crown, trunkRadius } = tree
    const g = group(root, id, id)
    const bottom = height * MODEL.crownBase[kind]
    const trunk = solid(
      g,
      cylinder,
      colors.wood,
      x,
      (bottom + height) / 4,
      z,
      trunkRadius,
      (height + bottom) / 2,
      trunkRadius,
    )
    trunk.userData.layer = 'trunk'
    const canopy = group(g, 'canopy')
    canopy.userData.layer = 'canopy'
    const ry = (height - bottom) / 2
    for (const [dx, dy, dz, w, h] of MODEL.crownParts) {
      const shape = solid(
        canopy,
        ball,
        colors.foliage,
        x + dx * crown,
        height - ry + dy * ry,
        z + dz * crown,
        w * crown,
        h * ry,
        w * crown,
      )
      shape.userData.solid = false
    }
    if (kind === 'jujube') swing(g, tree)
  }
}
function swing(parent, tree) {
  const {
    dir: [dx, dz],
    branchFrom,
    branchLength,
    hang,
    seatHeight,
    ropeGap,
  } = SWING
  const { depth, thickness, rope } = MODEL.seat
  const g = group(parent, 'swing', 'swing')
  g.position.set(tree.x, 0, tree.z)
  g.rotation.y = -Math.atan2(dz, dx)
  const radius = tree.trunkRadius
  block(g, colors.wood, branchLength / 2, branchFrom, 0, branchLength, radius, radius)
  for (const side of [-1, 1])
    block(
      g,
      colors.wood,
      hang + (side * ropeGap) / 2,
      (branchFrom + seatHeight) / 2,
      0,
      rope,
      branchFrom - seatHeight,
      rope,
    )
  block(g, colors.wood, hang, seatHeight, 0, ropeGap + 2 * thickness, thickness, depth)
}
