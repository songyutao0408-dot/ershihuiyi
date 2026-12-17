import { Box3 } from 'three'
import { TREES, PLANTING } from '../layout.js'
import { group } from '../core/blocks.js'
import { random } from '../textures/paint.js'
import { v, polar, tau, Batch, tint } from './geometry.js'
import { Leaves, bark } from './foliage.js'
import { fruitSet } from './fruit.js'
import { swing } from './swing.js'

export function trees(root) {
  for (const [index, t] of TREES.entries()) {
    const { kind, id, x, z, height: h, crown: R, trunkRadius: w } = t
    const r = random(7919 + index * 401),
      spec = PLANTING[kind]
    const large = kind === 'wutong',
      date = kind === 'jujube',
      pom = kind === 'pomegranate'
    const tree = group(root, id, id)
    const base = group(tree, 'trunk'),
      crown = group(tree, 'canopy')
    base.position.set(x, 0, z)
    crown.position.set(x, spec.fork, z)
    crown.userData.layer = 'canopy'
    const trunk = new Batch(),
      limbs = new Batch(),
      leaves = new Leaves(),
      tips = []
    const wood = date ? 0x69442e : large ? 0x95816e : 0x77523e
    const H = h - spec.fork
    const axis = date
      ? [
          v(),
          v(0.16, 0.61, 0.11),
          v(0.23, 1.14, 0.04),
          v(0.06, 1.52, -0.025),
          v(0, 1.75),
          v(0, spec.fork),
        ]
      : [v(), v(0.06 * w, spec.fork * 0.15), v(-0.25 * w, spec.fork * 0.6, 0.19 * w), v(0, spec.fork)]
    trunk.tube(
      axis,
      axis.map((_, i) => w * (i === 0 ? 1.38 : 1.06 - (0.24 * i) / (axis.length - 1))),
      wood,
      38,
    )
    // Buttresses settle into the loess before tapering out.
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4
      trunk.tube(
        [
          v(0, w * (1.48 + 0.41 * Math.sin(i * 17))),
          polar(a, w * 0.72, w * 0.68),
          polar(a - 0.16, w * 1.16, w * 0.17),
          polar(a + 0.08, w * 1.58, -0.008),
          polar(a + 0.25, w * (1.96 + r()), -0.024),
        ],
        [w * 0.6, w * 0.52, w * 0.34, w * 0.19, 0.003],
        wood,
        8,
      )
    }
    for (let j = 0; j < 32; j++) {
      const path = [],
        rs = []
      for (let i = 0; i <= 18; i++) {
        const t = i / 18,
          s = t * (axis.length - 1),
          l = Math.min(axis.length - 2, Math.floor(s))
        const p = axis[l].clone().lerp(axis[l + 1], s - l)
        const radius = w * (1.06 - 0.24 * t + 0.32 * Math.max(0, 1 - s))
        path.push(p.add(polar((j * tau) / 32 + 0.032 * Math.sin(9 * t + j), radius * 0.985)))
        rs.push(w * (0.009 + 0.025 * Math.sin(Math.PI * t) ** 0.65))
      }
      trunk.tube(path, rs, j % 3 ? wood : 0x5d422c, 5)
    }
    trunk.build(base, 'bole', bark(kind)).userData.solid = true
    if (date) swing(tree, t)
    const color = large ? 0x77a84c : date ? 0x87a545 : 0x548335
    // New growth is lighter at the tips and the lower, sheltered
    // branches are cooler. Do not consume the branch generator here.
    function leafColor(p, brightness) {
      const sun = Math.min(1, Math.max(0, 0.21 + (0.58 * p.y) / H + 0.21 * Math.sin(3 * p.x + 2 * p.z)))
      return tint(color, brightness)
        .lerp(tint(large ? 0xb9b75b : date ? 0xb3ac4d : 0x9bac39, brightness), sun ** 3 * 0.69)
        .multiplyScalar(0.66 + 0.47 * sun)
    }
    const sprout = random(853 + index)
    function spray(p, angle) {
      const len = spec.leaf * (large ? 0.94 : 1.7 + sprout() * 1.26)
      const mid = p.clone().add(polar(angle, len * 0.54, len * (sprout() - 0.39)))
      const end = mid.clone().add(polar(angle + 0.19, len * 0.45, len * (date ? -0.77 : -0.26)))
      limbs.tube([p, mid, end], [len * 0.014, len * 0.009, 0.0015], 0x6f652d, 3)
      for (let i = 0; i < (large ? 5 : 9); i++) {
        const t = (i + 1) / (large ? 5 : 9)
        const base = t < 0.5 ? p.clone().lerp(mid, 2 * t) : mid.clone().lerp(end, t * 2 - 1)
        const l = spec.leaf * (0.72 + sprout() * 0.67)
        leaves.leaf(
          base,
          angle + (i % 2 ? 1 : -1) * (0.61 + sprout()),
          l,
          l * (large ? 0.92 : pom ? 0.36 : 0.6),
          sprout() * 1.63 - (date ? 1.24 : 0.85),
          leafColor(p, 0.42 + sprout() * 0.79 + (0.7 * p.y) / H),
          sprout() * 2.4 - 1.2,
        )
      }
    }
    function tuft(p, a) {
      tips.push(p)
      for (let k = 0; k < (date ? 5 : pom ? 2 : 1); k++) spray(p, a + 2.4 * k + sprout())

      for (let i = 0; i < (large ? 13 : 9); i++) {
        const angle = a + 2.4 * i + r() * 0.5,
          length = spec.leaf * (0.56 + r() * 0.73)
        const start = p.clone().add(polar(angle, length * 0.23, (r() - 0.4) * length * 0.85))
        limbs.tube([p, start], length * 0.013, 0x797035, 3)
        leaves.leaf(
          start,
          angle,
          length,
          length * (large ? 0.92 : pom ? 0.33 : 0.56),
          r() * 1.72 - 1.07,
          leafColor(p, (0.53 + (p.y / H) * 0.52) * (0.63 + 0.82 * r())),
          r() * 2.4 - 1.2,
        )
      }
    }
    function fork(p, dir, len, rise, radius, level) {
      const a = dir + (r() - 0.5) * 0.45
      const end = p.clone().add(polar(a, len, rise))
      const mid = p
        .clone()
        .lerp(end, 0.53)
        .add(polar(a + Math.PI / 2, (r() - 0.5) * len * 0.63, len * (date ? 0.22 : 0.09)))
      const next = radius * (level ? 0.59 : 0.21)
      const bend = p
        .clone()
        .lerp(mid, 0.58)
        .add(polar(a - 1.55, len * 0.12, -len * 0.03))
      limbs.tube(
        [p, bend, mid, end],
        [radius, radius * 0.88, radius * 0.75, next],
        wood,
        level > 1 ? 9 : 5,
      )
      if (level <= 1) {
        spray(bend, a + 1.2)
        spray(mid, a - 1.32)
        if (date || large) spray(end, a - 0.7)
      }
      if (!level) {
        tuft(end, a)
        if (r() < 0.64) tuft(mid, a + 1.7)
        return
      }
      const count = pom && level === 3 ? 5 : level === 1 ? 2 : 3
      for (let i = 0; i < count; i++) {
        const tilt = (i / (count - 1) - 0.5) * (level === 3 ? 2.8 : 2.12)
        const lateral = i === 0 || i === 3
        const dy = level === 1 && date ? -0.08 : (r() - 0.27) * (0.14 + 0.06 * level)
        fork(
          lateral ? mid : end,
          a + tilt,
          R * (0.096 + 0.094 * r()) * level ** 0.62,
          H * dy,
          next,
          level - 1,
        )
      }
    }
    if (!pom)
      limbs.tube(
        [v(), v(-0.18 * w, H * 0.24), v(0.35 * w, H * 0.49), v(0, H * 0.73)],
        [0.83 * w, 0.59 * w, 0.39 * w, 0.018],
        wood,
        16,
      )
    for (let i = 0; i < spec.limbs; i++) {
      const a = i * 2.4 + index + 0.32 * r(),
        ratio = i / spec.limbs
      const start = pom ? polar(a, 0.284, 0.89 + r() * 0.18) : v(0, H * ratio * 0.59)
      if (pom)
        limbs.tube(
          [v(), polar(a + 0.44, 0.124, 0.29), polar(a - 0.19, 0.173, 0.637), start],
          [0.063, 0.053, 0.05, 0.045],
          wood,
          11,
        )
      fork(
        start,
        a,
        R * (pom ? 0.28 : 0.56 - ratio * 0.34) * (0.78 + r() * 0.36),
        H * (pom ? 0.235 : 0.21 + r() * 0.17),
        w * (pom ? 0.56 : 0.43 - 0.25 * ratio),
        pom ? 3 : 2,
      )
    }
    limbs.build(crown, 'branches', bark(kind))
    leaves.attach(crown, kind, large ? 0.052 : 0.014)
    fruitSet(crown, kind, tips, r)
    // Fit only the part above the fork. The ground contact and swing anchors
    // stay in metres even when the generated branch tips vary between trees.
    const bounds = new Box3().setFromObject(crown),
      size = bounds.getSize(v())
    crown.scale.set((2 * R) / size.x, H / (bounds.max.y - spec.fork), (2 * R) / size.z)
  }
}
