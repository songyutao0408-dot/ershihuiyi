import { Color, Group } from 'three'
import {
  Relief as Base,
  tone,
  v,
  sin,
  cos,
  PI,
  tau,
  clamp,
  gauss,
  abs,
  min,
  max,
} from '../stage1/relief.js'
export { Color, Group, tone, v, sin, cos, PI, tau, clamp, gauss, abs, min, max }
export const mix = (a, b, f) => tone(a).lerp(tone(b), clamp(f))
export const ring = (f, n = 32) => Array.from({ length: n + 1 }, (_, j) => f((j * tau) / n))
export const sides = [-1, 1]
export const loop = (b, p, r, w, c, n = 26) =>
  b.tube(
    ring((a) => p.clone().add(v(r * cos(a), 0, r * sin(a))), n),
    w,
    c,
    6,
  )
// A spherical patch with a single apex at each end, rounded facets and consistent UVs.
export function skin(b, n, m, fn) {
  b.grid(n, m, (u, t, i, j) => fn(u * tau, PI * (0.0005 + 0.999 * t), i, j))
}
export function finish(parent, b, name, params = {}, texture) {
  const obj = b.flush(parent, 'autumn_' + name, params)
  if (texture) {
    obj.material.userData.scan = texture
    obj.material.userData.keep = texture !== 'bark' && !name.startsWith('lid')
  }
  return obj
}
export function remove(owner, name) {
  const mesh = owner.getObjectByName(name)
  if (!mesh) throw Error(name)
  mesh.removeFromParent()
  mesh.geometry.dispose()
}

// Shared poles avoid zero-area faces on fruit speckles, soil grains and tiny rivets.
export class Relief extends Base {
  oval(p, w, h, d, col, n = 6) {
    const start = this.points.length / 3,
      c = tone(col)
    this.vertex(v(p.x, p.y - h, p.z), tone(c, 0.78), 0, 0)
    for (const y of [-0.44, 0.44])
      for (let i = 0; i < n; i++) {
        const a = (tau * i) / n
        this.vertex(
          v(p.x + w * cos(a) * 0.9, p.y + h * y, p.z + d * sin(a) * 0.9),
          tone(c, 1 + y * 0.14),
          i / n,
          y + 0.5,
        )
      }
    const end = start + 2 * n + 1
    this.vertex(v(p.x, p.y + h, p.z), c, 0, 1)
    for (let i = 0; i < n; i++) {
      const a = start + 1 + i,
        b = start + 1 + ((i + 1) % n)
      this.indices.push(start, a, b, a, a + n, b + n, a, b + n, b, end, b + n, a + n)
    }
  }
}
