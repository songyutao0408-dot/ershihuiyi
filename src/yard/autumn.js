import { Batch, polar, tau, tint, v } from '../trees/geometry.js'
import { random } from '../textures/paint.js'
import { TREES } from '../layout.js'

// Folded, lobed leaves with a raised vein and a stem. Scatter in small drifts.
export function autumn(root) {
  const b = new Batch(),
    r = random(9273)
  function leaf(p) {
    const a = r() * tau,
      l = 0.065 + r() * 0.12,
      c = [0xb47828, 0xd69e37, 0x958034, 0x805527, 0xe3b653][Math.floor(r() * 5)]
    const local = (x, y, z) =>
      p
        .clone()
        .add(polar(a, x * l, y * l))
        .add(polar(a + Math.PI / 2, z * l))
    const k = b.points.length / 3
    b.vertex(local(0.39, 0.095, 0), tint(c, 1.15), 0, 0)
    const edge = [
      [0, 0],
      [0.04, -0.33],
      [0.24, -0.31],
      [0.38, -0.52],
      [0.56, -0.32],
      [0.61, -0.18],
      [1, 0],
      [0.63, 0.18],
      [0.48, 0.4],
      [0.29, 0.31],
      [0.1, 0.34],
    ]
    edge.forEach(([x, z], j) => {
      b.vertex(local(x, r() * 0.052, z), tint(c, 0.67 + 0.42 * r()), 0, 0)
      b.indices.push(k, k + 1 + ((j + 1) % edge.length), k + 1 + j)
    })
    b.tube(
      [local(-0.32, 0.04, 0), local(0.38, 0.108, 0), local(0.96, 0.043, 0)],
      [0.0016, 0.0012, 0.0003],
      0xe5b863,
      4,
    )
  }
  for (const t of TREES.slice(0, 2)) {
    for (let j = 0; j < 57; j++) {
      const p = polar(r() * tau, 0.42 + r() ** 1.6 * 3.45, 0.004).add(v(t.x, 0, t.z))
      if (p.x > -4.24 && p.x < 4.93 && p.z > -3.04) leaf(p)
    }
  }
  for (let j = 0; j < 445; j++) {
    const p = v(-4.42 + r() * 9.4, 0.002, -3 + r() * 8.2),
      s = 0.005 + r() ** 3 * 0.02
    b.oval(p, s, s * 0.32, s * 0.73, j % 3 ? 0x9c7e5b : 0xd4b98d, 5)
  }
  for (const [x, z, dx, dz] of [
    [-4.38, 0.34, 0, 2.5],
    [-3.04, 5.2, 0, 2.57],
    [4.97, 3.31, 0, 2.26],
    [4.96, -3, 0, 5.86],
    [-2.5, 8.47, 5, 0],
    [-6.99, 3.15, 0, 2],
  ]) {
    for (let j = 0; j < 30; j++) {
      const p = v(x + dx * r(), 0.001, z + dz * r()),
        h = 0.04 + r() ** 2 * 0.21
      for (let n = 0; n < 15; n++) {
        const a = r() * tau,
          d = h * r(),
          base = p.clone().add(polar(a, 0.09 * r()))
        b.tube(
          [base, base.clone().add(polar(a, d * 0.26, d * 0.74)), base.clone().add(polar(a, d * 0.83, d))],
          [0.005, 0.006, 0.0002],
          n % 4 ? 0x889040 : 0xc2a064,
          3,
        )
      }
    }
  }
  b.build(root, 'autumn-litter')
}
