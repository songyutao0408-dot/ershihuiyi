import {
  Relief,
  tone,
  v,
  tau,
  sin,
  cos,
  PI,
  sides,
  loop,
  clamp,
  mix,
  gauss,
  skin,
} from '../stage2/form.js'
import { CatmullRomCurve3, Color } from 'three'
export { Relief, tone, v, tau, sin, cos, PI, sides, loop, clamp, mix, gauss, skin }
export const arc = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n))
export const curve = (pts, n = 12) => new CatmullRomCurve3(pts).getPoints(n)
export const find = (owner, key, i = 0) => {
  const p = owner.getObjectsByProperty('name', key)[i]
  if (!p) throw Error(owner.name + '/' + key + '#' + i)
  return p
}
export function attach(owner, b, id, roughness = 0.83) {
  const mesh = b.flush(owner, 'fauna_' + id, { roughness })
  if (!mesh) throw Error(id)
  return mesh
}
export function oval(b, p, w, h, d, c, n = 20) {
  skin(b, n, Math.max(6, n / 2), (a, t) => [
    p.clone().add(v(w * cos(a) * sin(t), h * cos(t), d * sin(a) * sin(t))),
    typeof c === 'function' ? c(a, t) : c,
  ])
}
// A bent tapered strip has a shaded root, a kink along the shaft, and a fine tip.
export function strand(b, p, n, dir, length, width, color) {
  if (typeof color === 'number') color = tone(color)
  const k = b.points.length / 3
  const across = n.clone().cross(dir).normalize().multiplyScalar(width)
  const mid = p
    .clone()
    .addScaledVector(dir, length * 0.46)
    .addScaledVector(n, length * 0.089)
  const tip = p.clone().addScaledVector(dir, length)
  const dark = tone(color, 0.58),
    edge = tone(color, 1.16)
  b.vertex(p.clone().sub(across), dark, 0, 0)
  b.vertex(p.clone().add(across), dark, 1, 0)
  across.multiplyScalar(0.71)
  b.vertex(mid.clone().sub(across), color, 0, 0.47)
  b.vertex(mid.add(across), color, 1, 0.47)
  b.vertex(tip, edge, 0.5, 1)
  b.indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3, k + 2, k + 3, k + 4)
}
// Sample the true surface by triangle area. Dense rings at the nose and at
// tapered ends should not attract disproportionately many hairs.
export function groom(b, mesh, count, flow) {
  const g = mesh.geometry,
    { position, normal } = g.attributes,
    idx = g.index.array,
    r = b.r
  const vec = (i, attr = position) => v().fromBufferAttribute(attr, idx[i])
  let total = 0
  const sums = new Float64Array(idx.length / 3)
  for (let j = 0; j < idx.length; j += 3) {
    const p = vec(j)
    total += vec(j + 1)
      .sub(p)
      .cross(vec(j + 2).sub(p))
      .length()
    sums[j / 3] = total
  }
  let cell = 0
  for (let i = 0; i < count; i++) {
    const at = ((i + r()) * total) / count
    while (cell < sums.length - 1 && sums[cell] < at) cell++
    const j = cell * 3,
      u = Math.sqrt(r()),
      t = r()
    const interpolate = (a) =>
      vec(j, a)
        .multiplyScalar(1 - u)
        .addScaledVector(vec(j + 1, a), u * (1 - t))
        .addScaledVector(vec(j + 2, a), u * t)
    const p = interpolate(position),
      n = interpolate(normal).normalize()
    // Cross-section splines may wind inward. The first ring sample is ventral.
    if (
      mesh.name === 'dog-profile' ||
      mesh.name === 'pig-face' ||
      mesh.name === 'pig-back' ||
      mesh.name.startsWith('chick-')
    ) {
      if (
        n.dot(
          v(p.x, p.y - (mesh.name === 'chick-face' ? 0.034 : mesh.name === 'chick-body' ? 0.062 : 0), 0),
        ) < 0
      )
        n.negate()
    } else if (n.dot(v(p.x, 0, p.z)) < 0) n.negate()
    const settings = flow(p, n, r)
    if (!settings) continue
    const [dir, L, w, c, lift = 0.33] = settings
    dir.x += (r() - 0.5) * 0.36
    dir.y += (r() - 0.5) * 0.24
    dir.z += (r() - 0.5) * 0.3
    dir
      .addScaledVector(n, -dir.dot(n))
      .normalize()
      .addScaledVector(n, lift + 0.19 * r())
    strand(
      b,
      p.addScaledVector(n, -L * 0.059),
      n,
      dir,
      L * (0.54 + 0.65 * r()),
      w * (0.62 + 0.48 * r()),
      tone(c, 0.72 + 0.5 * r()),
    )
  }
}
