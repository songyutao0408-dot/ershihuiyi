import { MODEL, SWING } from '../layout.js'
import { group, block } from '../core/blocks.js'
import { Batch, v, tau } from './geometry.js'
import { bark } from './foliage.js'
export function swing(parent, tree) {
  const {
    dir: [dx, dz],
    branchFrom: y,
    branchLength: l,
    hang,
    seatHeight,
    ropeGap,
  } = SWING
  const { depth, thickness, rope } = MODEL.seat
  const g = group(parent, 'swing', 'swing')
  g.position.set(tree.x, 0, tree.z)
  g.rotation.y = -Math.atan2(dz, dx)
  const wood = new Batch()
  wood.tube(
    [v(0, y), v(0.48, y + 0.045), v(0.94, y), v(1.68, y), v(l, y + 0.29), v(l + 0.21, y + 0.67)],
    [0.135, 0.12, 0.098, 0.082, 0.045, 0.006],
    0x66412c,
    13,
  )
  wood.build(g, 'swing-limb', bark(tree.kind))
  const ties = new Batch()
  const pivot = group(g, 'swing-pivot')
  pivot.position.set(hang, y, 0)
  const drop = y - seatHeight
  for (const side of [-1, 1]) {
    const x = (side * ropeGap) / 2
    for (let i = 0; i < 3; i++) {
      const path = []
      for (let j = 0; j <= 64; j++) {
        const a = (i * tau) / 3 + j * 0.77
        path.push(v(x + rope * 0.31 * Math.cos(a), (-drop * j) / 64, rope * 0.31 * Math.sin(a)))
      }
      ties.tube(path, 0.0067, i === 1 ? 0xaa7f45 : 0xd6b679, 4)
    }
    const rad = side > 0 ? 0.093 : 0.104
    for (let i = -1; i <= 1; i++)
      ties.tube(
        Array.from({ length: 21 }, (_, j) =>
          v(x + 0.017 * i, rad * Math.cos((j * tau) / 20), rad * Math.sin((j * tau) / 20)),
        ),
        0.01,
        0xc09b64,
      )
    for (const y0 of [-0.13, -drop - 0.04]) ties.oval(v(x, y0), 0.025, 0.026, 0.024, 0x997544)
  }
  ties.build(pivot, 'hemp')
  const board = block(pivot, 0x94623b, 0, -drop, 0, ropeGap + 0.16, thickness, depth)
  board.name = 'swing-seat'
}
