import {
  Vector3,
  Color,
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  MeshStandardMaterial,
  DoubleSide,
} from 'three'
export const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
export const tau = Math.PI * 2
export const polar = (angle, r, y = 0) => v(r * Math.cos(angle), y, r * Math.sin(angle))
export const tint = (hex, f) => new Color(hex).multiplyScalar(f)

// Accumulate stems, twigs and flower parts by material rather than submitting
// thousands of meshes. Parallel-transport the ring tangent around each bend.
export class Batch {
  points = []
  colors = []
  uv = []
  indices = []
  vertex(p, c, u, t) {
    this.points.push(p.x, p.y, p.z)
    this.colors.push(c.r, c.g, c.b)
    this.uv.push(u, t)
  }
  tube(path, radii, color, n = 6) {
    // Slightly oval sections and a transport frame that follows each shoot.
    const phase = path[0].x * 83 + path[0].y * 45 + path[0].z * 31
    let normal,
      dist = 0
    const c = new Color(typeof color === 'function' ? 0xffffff : color)
    for (let j = 0; j < path.length; j++) {
      const p = path[j],
        axis = path[Math.min(j + 1, path.length - 1)]
          .clone()
          .sub(path[Math.max(j - 1, 0)])
          .normalize()
      if (!normal) normal = Math.abs(axis.x) < 0.9 ? v(1) : v(0, 0, 1)
      const bin = axis.clone().cross(normal).normalize()
      normal = bin.clone().cross(axis)
      const radius = typeof radii === 'number' ? radii : radii[j]
      if (j) dist += p.distanceTo(path[j - 1])
      for (let i = 0; i <= n; i++) {
        const a = (tau * i) / n,
          k = this.points.length / 3
        const grain = 1 + 0.024 * Math.sin(phase + 3 * a + dist * 4) + 0.015 * Math.cos(5 * a + phase)
        const point = p
          .clone()
          .addScaledVector(normal, radius * grain * Math.cos(a))
          .addScaledVector(bin, radius * grain * Math.sin(a) * 0.979)
        this.vertex(point, typeof color === 'function' ? color(j, i) : c, i / n, dist)
        if (i && j) this.indices.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1)
      }
    }
  }
  oval(p, w, h, d, col, n = 7) {
    const path = [],
      r = []
    for (let j = 0; j <= 5; j++) {
      const a = (Math.PI * j) / 5
      path.push(v(p.x, p.y - Math.cos(a) * h, p.z))
      r.push(Math.sin(a) * w)
    }
    const first = this.points.length
    this.tube(path, r, col, n)
    for (let i = first + 2; i < this.points.length; i += 3)
      this.points[i] = p.z + ((this.points[i] - p.z) * d) / w
  }
  // A shallow fold along the midrib keeps a leaf visible edge on.
  leaf(p, angle, length, width, pitch, c, roll = 0) {
    const dir = polar(angle, Math.cos(pitch), Math.sin(pitch))
    const edge = polar(angle + Math.PI / 2, width / 2).applyAxisAngle(dir, roll)
    const mid = dir.clone().cross(edge).multiplyScalar(-0.16)
    const k = this.points.length / 3
    for (let j = 0; j <= 1; j++) {
      const asymmetry = 0.11 * Math.sin(31 * angle + length * 94)
      const base = p
        .clone()
        .addScaledVector(dir, length * j)
        .addScaledVector(edge, j * asymmetry)
      const rib = edge.clone().multiplyScalar(j ? 0.79 : 1)
      if (j) rib.applyAxisAngle(dir, 0.32 * Math.sin(angle * 7 + length))
      const shade = c.clone().multiplyScalar(j ? 1.19 : 0.71)
      const curl = mid.clone().multiplyScalar(j ? 1.6 : 0.24)
      this.vertex(
        base
          .clone()
          .sub(rib)
          .addScaledVector(dir, -0.12 * j * length),
        shade,
        0,
        j,
      )
      this.vertex(base.clone().sub(curl), shade, 0.5, j)
      this.vertex(
        base
          .clone()
          .add(rib)
          .addScaledVector(dir, -0.07 * j * length),
        shade,
        1,
        j,
      )
    }
    this.indices.push(k, k + 1, k + 3, k + 3, k + 1, k + 4, k + 1, k + 2, k + 4, k + 4, k + 2, k + 5)
  }
  build(parent, name, params = {}) {
    if (!this.points.length) return
    const geo = new BufferGeometry()
    for (const [key, values, stride] of [
      ['position', this.points, 3],
      ['color', this.colors, 3],
      ['uv', this.uv, 2],
    ])
      geo.setAttribute(key, new Float32BufferAttribute(values, stride))
    geo.userData.maker = 'sweep'
    geo.setIndex(this.indices)
    geo.computeVertexNormals()
    const m = new Mesh(geo, new MeshStandardMaterial({ vertexColors: true, side: DoubleSide, ...params }))
    m.name = name
    m.castShadow = m.receiveShadow = true
    parent.add(m)
    return m
  }
}
