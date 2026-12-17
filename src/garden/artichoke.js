import { BACK_YARD, PLANTING } from '../layout.js'
import { group } from '../core/blocks.js'
import { random } from '../textures/paint.js'
import { Leaves } from '../trees/foliage.js'
import { Batch, v, polar, tint, tau } from '../trees/geometry.js'
import { bloom } from './blossoms.js'
export function artichokes(root) {
  const { x0, x1, z0, z1 } = BACK_YARD.jerusalemArtichoke
  const {
    clumps,
    stems,
    height: [min, max],
  } = PLANTING.ginger
  const g = group(root, 'ginger', 'ginger'),
    r = random(847)
  const stalks = new Batch(),
    leaves = new Leaves(),
    flowers = new Batch()
  for (let i = 0; i < clumps; i++)
    for (let j = 0; j < stems; j++) {
      const angle = j * 2.4
      const base = v(x0 + ((x1 - x0) * (i + 0.5)) / clumps, 0, z0 + 0.5 + r() * (z1 - z0 - 0.92)).add(
        polar(angle, 0.32 * r()),
      )
      const h = min + r() * (max - min),
        sway = 0.18 + r() * 0.22
      const path = []
      for (let k = 0; k <= 13; k++) {
        const q = k / 13,
          p = base.clone().add(polar(angle, sway * q * q, q * h))
        path.push(p)
        if (k < 3 || k > 12) continue
        const a = k * 2.48 + angle
        for (let l = 0; l < 2; l++) {
          const len = (0.26 + r() * 0.17) * (1.19 - q * 0.61)
          leaves.leaf(
            p,
            a + l * Math.PI,
            len,
            len * 0.55,
            r() * 1.31 - 0.86,
            tint(0x698737, r() * 0.7 + 0.33 + 0.37 * q),
            r() - 0.5,
          )
        }
        if (k === 11 && r() > 0.44) {
          const tip = p.clone().add(polar(a, 0.185, 0.212))
          stalks.tube([p, tip], 0.005, 0x708236)
          bloom(flowers, tip, a, 0.069, 'ginger')
        }
      }
      stalks.tube(
        path,
        path.map((_, k) => 0.019 - k * 0.001),
        (k) => tint(k < 5 ? 0x958338 : 0x627d2e, 1),
        7,
      )
      bloom(flowers, path.at(-1), r() * tau, 0.063 + r() * 0.044, 'ginger')
    }
  stalks.build(g, 'stalks')
  flowers.build(g, 'sunflowers').userData.blooms = flowers.blooms
  leaves.attach(g, 'ginger', 0.028)
}
