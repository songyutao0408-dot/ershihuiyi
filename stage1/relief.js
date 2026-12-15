// Dimensions and anchors are in yard metres. Bake each finish into one draw per cutaway.
import { Batch, tint, v, tau } from '../src/trees/geometry.js'
import { random } from '../src/textures/paint.js'
export { tint, v, tau, random }
export const { sin, cos, PI, abs, max, min, exp, floor, sqrt, hypot } = Math
export const clamp = (x) => min(1, max(0, x))
export const gauss = (x) => exp(-x * x)
export const tone = (n, f = 1) => (typeof n === 'number' ? tint(n, f) : n.clone().multiplyScalar(f))
// A façade uses u towards camera right, y up, positive d towards viewer.
export const front =
  (x, y, z, angle = 0) =>
  (u, h, d = 0) =>
    v(x + u * cos(angle) + d * sin(angle), y + h, z - u * sin(angle) + d * cos(angle))
export class Relief extends Batch {
  constructor(seed) {
    super()
    this.r = random(seed)
  }
  grid(nx, ny, fn) {
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const [p, c, u, w] = fn(i / nx, j / ny, i, j)
        const k = this.points.length / 3
        this.vertex(p, tone(c), u ?? p.x + p.z * 0.71, w ?? p.y - p.z * 0.59)
        if (i && j) this.indices.push(k - nx - 2, k - nx - 1, k, k - nx - 2, k, k - 1)
      }
  }
  // Bevelled arrises, clipped corners and colour falloff along the reveal.
  block(F, x, y, d, w, h, t, color, bevel = 0.003) {
    const b = min(bevel, w * 0.15, h * 0.15, t * 0.41)
    const r = this.r
    const shape = [
      [-1, -0.96],
      [-0.95, -1],
      [0.95, -1],
      [1, -0.93],
      [1, 0.92],
      [0.96, 1],
      [-0.94, 1],
      [-1, 0.95],
    ]
    const top = []
    for (const [row, [dz, edge, c]] of [
      [-t, 0, 0.5],
      [-b, 0, 0.78],
      [0, b, 1],
    ].entries()) {
      const k = this.points.length / 3
      for (const [i, [a, e]] of shape.entries()) {
        const u = x + a * (w / 2 - edge),
          q = y + e * (h / 2 - edge)
        this.vertex(F(u, q, d + dz + b * (r() - 0.5) * 0.19), tone(color, c * (0.86 + 0.25 * r())), u, q)
        if (row) {
          const l = k + i,
            m = k + ((i + 1) % 8)
          this.indices.push(l - 8, m - 8, m, l - 8, m, l)
        }
        if (row === 2) top.push(k + i)
      }
    }
    for (let i = 1; i < 7; i++) this.indices.push(top[0], top[i], top[i + 1])
  }
  line(F, c, r, ...coords) {
    this.tube(
      coords.map((a) => F(...a)),
      r,
      c,
      6,
    )
  }
  // Splashes and flaked paint with broken outlines.
  spot(F, x, y, d, w, h, color, n = 7) {
    const k = this.points.length / 3,
      r = this.r
    this.vertex(F(x, y, d + 0.00025), tone(color), x, y)
    for (let i = 0; i < n; i++) {
      const a = (tau * i) / n,
        f = 0.56 + 0.55 * r(),
        u = x + w * f * cos(a),
        q = y + h * f * sin(a)
      this.vertex(F(u, q, d), tone(color, 0.8 + r() * 0.28), u, q)
      this.indices.push(k, k + 1 + i, k + 1 + ((i + 1) % n))
    }
  }
  dome(F, x, y, d, r, color) {
    this.tube(
      [F(x, y, d - r * 0.25), F(x, y, d + r * 0.19), F(x, y, d + r * 0.42), F(x, y, d + r * 0.45)],
      [r, r * 0.98, r * 0.66, 0.0001],
      color,
      9,
    )
  }
  flush(parent, name, params = {}) {
    const o = this.build(parent, name, { roughness: 0.86, ...params })
    if (o) o.material.name = name
    return o
  }
}
