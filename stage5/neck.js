import { Matrix4, Vector3 } from 'three'
import profiles from './profiles.json' with { type: 'json' }
import { CHARACTERS } from '../src/layout.js'

// Dimensions in torso space. The last row sits within the garment.
// Base azimuth stays constant when the head turns, avoiding a sliding collar.
const fit = {
  father: [0.057, 0.054, -0.884],
  rider: [0.042, 0.036, -0.335],
  pusher: [0.044, 0.038, -0.115],
  mother: [0.051, 0.047, -0.133],
  girl: [0.046, 0.041, -0.225],
}
const rim = profiles.rim
const steps = 12
const n = rim.length
export const shoulder = (id) =>
  (CHARACTERS.boys[id] || CHARACTERS[id]).height * 0.33 - (CHARACTERS.boys[id]?.height ? 0.036 : 0)
export function extend(head, id, base, points, uv, rgb, indices) {
  const start = points.length / 3
  const [rx, rz, yaw] = fit[id]
  const origin = shoulder(id)
  const anchors = rim.map((k, i) => {
    const angle = (2 * Math.PI * i) / n + yaw
    return new Vector3(rx * Math.sin(angle), origin - 0.012, rz * Math.cos(angle))
  })
  const at = (j, i) => (j ? start + (j - 1) * n + i : rim[i])
  // Share both the positions and normals of the upper row with the original
  // face. Winding at this boundary is opposite to the last facial triangles.
  for (let j = 1; j <= steps; j++) {
    const t = j / steps
    for (let i = 0; i < n; i++) {
      const k = (i + 1) % n,
        a = at(j - 1, i),
        b = at(j - 1, k),
        c = at(j, i),
        d = at(j, k)
      indices.push(b, a, c, b, c, d)
      points.push(0, 0, 0)
      const f = t * t * (3 - 2 * t)
      const shade = 0.9 - 0.15 * t ** 4
      for (let q = 0; q < 3; q++)
        rgb.push((1 - f) * rgb[rim[i] * 3 + q] + f * [base.r, base.g, base.b][q] * shade)
      uv.push(uv[2 * rim[i]], uv[2 * rim[i] + 1] * (1 - t) + 0.032 * t)
    }
  }
  const inv = new Matrix4(),
    previous = new Matrix4(),
    end = new Vector3(),
    p = new Vector3()
  function place(dst) {
    head.updateMatrix()
    if (head.matrix.equals(previous)) return false
    previous.copy(head.matrix)
    inv.copy(previous).invert()
    for (let i = 0; i < n; i++) {
      p.fromArray(dst, 3 * rim[i])
      end.copy(anchors[i]).applyMatrix4(inv)
      const angle = (i * 2 * Math.PI) / n
      for (let j = 1; j <= steps; j++) {
        const t = j / steps,
          k = 3 * at(j, i)
        const underJaw = Math.max(0, Math.cos(angle))
        // A shallow hollow above the shirt, with two oblique ridges either side of the throat.
        const muscle = Math.exp(-(((Math.abs(Math.sin(angle)) - 0.89 + 0.54 * t) / 0.21) ** 2)) * underJaw
        const curve = Math.sin(Math.PI * t) * (0.0026 + 0.0018 * underJaw - 0.0036 * muscle)
        dst[k] = p.x + (end.x - p.x) * t - curve * Math.sin(angle)
        dst[k + 1] = p.y + (end.y - p.y) * t
        dst[k + 2] = p.z + (end.z - p.z) * t - curve * Math.cos(angle)
      }
    }
    return true
  }
  place(points)
  // Only the narrow strip joining jaw to collar moves in head-local space.
  const active = indices.slice(indices.length - steps * n * 6)
  const near = new Set(rim)
  const neighbors = new Set(rim)
  const prefix = indices.length - active.length
  for (let j = 0; j < prefix; j += 3) {
    const a = indices[j],
      b = indices[j + 1],
      c = indices[j + 2]
    if (near.has(a) || near.has(b) || near.has(c)) active.push(a, b, c)
  }
  for (let i = start; i < points.length / 3; i++) neighbors.add(i)
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3(),
    tmp = new Vector3()
  return (g) => {
    const { position, normal } = g.attributes
    if (!place(position.array)) return
    for (const k of neighbors) normal.setXYZ(k, 0, 0, 0)
    for (let j = 0; j < active.length; j += 3) {
      a.fromBufferAttribute(position, active[j])
      b.fromBufferAttribute(position, active[j + 1]).sub(a)
      c.fromBufferAttribute(position, active[j + 2]).sub(a)
      b.cross(c)
      for (let q = j; q < j + 3; q++) {
        const k = active[q]
        if (neighbors.has(k)) {
          tmp.fromBufferAttribute(normal, k).add(b)
          normal.setXYZ(k, tmp.x, tmp.y, tmp.z)
        }
      }
    }
    for (const k of neighbors) {
      tmp.fromBufferAttribute(normal, k).normalize()
      normal.setXYZ(k, tmp.x, tmp.y, tmp.z)
    }
    position.clearUpdateRanges()
    position.addUpdateRange(start * 3, steps * n * 3)
    position.needsUpdate = normal.needsUpdate = true
  }
}
