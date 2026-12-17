import { YARD_ITEMS, PLANTING } from '../layout.js'
import { random } from '../textures/paint.js'
import { group } from '../core/blocks.js'
import { Leaves } from '../trees/foliage.js'
import { Batch, polar, tint, v } from '../trees/geometry.js'
import { bloom } from '../garden/blossoms.js'
import { damp } from '../ground/damp.js'
export function impatiens(root, tools) {
  const { x, z, r: radius } = YARD_ITEMS.impatiens
  const {
    count,
    height: [min, max],
  } = PLANTING.impatiens
  const g = group(root, 'flowers', 'flowers')
  damp(g, tools, x, z, radius * 1.16)
  const leaves = new Leaves(),
    stems = new Batch(),
    flowers = new Batch(),
    r = random(256)
  for (let i = 0; i < count; i++) {
    const a = i * 2.4,
      h = min + r() * (max - min)
    const foot = v(x, 0, z).add(polar(a, Math.sqrt(i / count) * radius * 0.63))
    const path = []
    for (let j = 0; j <= 16; j++) {
      const p = foot.clone().add(polar(a + 0.12 * Math.sin(j), (0.085 * j) / 16, (h * j) / 16))
      path.push(p)
      if (j < 2) continue
      for (let k = 0; k < 3; k++) {
        const dir = a + j * 1.3 + k * 2.09
        const l = (0.084 + r() * 0.068) * (1 - Math.max(0, j - 12) * 0.14)
        leaves.leaf(
          p,
          dir,
          l,
          0.32 * l,
          r() * 0.77 - 0.59 + (j / 16) ** 3 * 0.92,
          tint(0x629335, 0.59 + r() * 0.69),
          r() - 0.5,
        )
      }
      if (j >= 4) {
        const dir = a + j * 2.39
        const center = p.clone().add(polar(dir, 0.04, 0.012))
        stems.tube([p, center], 0.0024, 0x799432, 4)
        if (r() < 0.22 || j === 16) stems.oval(center, 0.007, 0.012, 0.007, 0x95bb47)
        else
          bloom(
            flowers,
            center,
            dir,
            0.021 + r() * 0.012,
            r() < 0.21 || (j === 10 && i === 2) ? 'pink' : 'red',
          )
      }
    }
    stems.tube(
      path,
      path.map((_, j) => 0.013 - 0.00063 * j),
      (j) => tint(0xab4030, 0.8).lerp(tint(0x89a44b, 1), Math.min(1, j / 6)),
      9,
    )
  }
  stems.build(g, 'balsam-stems')
  flowers.build(g, 'double-flowers').userData.blooms = flowers.blooms
  leaves.attach(g, 'flowers', 0.007)
}
