import { Batch, tau, v, tint } from '../src/trees/geometry.js'
import { random, canvas, texture, fill } from '../src/textures/paint.js'
const { abs, cos, sin, exp, sqrt, atan2, hypot, min, max, PI } = Math
const ramp = (t, a, b) => {
  t = min(1, max(0, (t - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const bell = (x) => exp(-x * x)
const diameter = 4.92

// Equidistant disk around the crown. The comb can cross it without a pole or a parting seam.
export function hairline(a) {
  const w = abs(a)
  const forehead =
    0.952 - 0.174 * bell((w - 0.64) / 0.29) + 0.025 * sin(5 * a + 0.4) + 0.015 * sin(11 * a)
  const corner = ramp(w, 0.76, 1.24)
  return (
    forehead * (1 - corner) +
    1.404 * corner +
    0.183 * bell((w - 1.266) / 0.114) -
    0.06 * bell((w - 1.51) / 0.15) +
    0.72 * ramp(w, 1.565, 2.34) +
    0.043 * bell((w - 2.85) / 0.29) +
    0.012 * sin(17 * a) +
    0.007 * cos(29 * a)
  )
}
// Positive z points at the forehead. Sides follow the skull towards the nape.
function combAngle(x, z) {
  return (
    -0.36 * bell(x / 0.9) * ramp(z, -0.66, 0.68) +
    0.18 * sin(4.2 * x - 1.2 * z + 0.12) +
    0.125 * cos(6 * z + 3 * x) -
    0.21 * x * ramp(-z, 0.48, 1.75)
  )
}
function salt(x, z) {
  return (
    0.075 +
    0.52 * ramp(abs(x), 0.63, 1.31) * (0.48 + 0.52 * bell((z - 0.16) / 0.71)) +
    0.073 * sin(10 * x - 3 * z) ** 2
  )
}
function undercoat() {
  const res = 1536,
    c = canvas(res),
    r = random(576)
  fill(c, '#292423')
  c.save()
  c.translate(res / 2, res / 2)
  c.scale(res / diameter, res / diameter)
  c.lineCap = 'round'
  // Fine hairs below pixel size are gathered by texture mipmaps, even at grazing angles.
  for (let i = 0; i < 19500; i++) {
    const x = (r() - 0.5) * 3.51,
      z = r() * 3.57 - 2.25
    const a = combAngle(x, z) + (r() - 0.5) * 0.24,
      span = 0.12 + 0.49 * r()
    const gray = r() < salt(x, z)
    const bend = a + 0.26 * sin(8 * x + 4 * z) + (r() - 0.5) * 0.28
    c.strokeStyle = gray
      ? r() < 0.24
        ? '#b5aba29c'
        : '#736d6b83'
      : r() < 0.49
        ? '#110f108f'
        : '#392e298c'
    c.lineWidth = (0.0013 + r() * 0.0038) * (gray ? 0.72 : 1)
    c.beginPath()
    c.moveTo(x, z)
    c.quadraticCurveTo(
      x + 0.56 * span * sin(a),
      z - 0.56 * span * cos(a),
      x + span * sin(bend),
      z - span * cos(bend),
    )
    c.stroke()
  }
  c.restore()
  // Swatch for the coloured, untextured strands sharing the same draw call.
  fill(c, '#ffffff', 0, 0, 80, 80)
  return texture(c)
}
export function swept(head, radius) {
  const b = new Batch(),
    r = random(279)
  function sample(x, z, offset = 0) {
    const h = hypot(x, z),
      a = atan2(x, z)
    const dist = hairline(a) - h
    const front = bell((z - 0.65) / 0.59) * bell((x + 0.18) / 0.78)
    const wave = sin(21 * x + 5 * z + 1.12 * sin(5 * z + x)) + 0.42 * sin(45 * x + 14 * z)
    const high =
      3.45 + front * 9.2 + 1.9 * bell((x + 0.21) / 0.76) * bell(z / 0.72) + wave * (0.64 + 0.85 * front)
    const base = radius(a, h)
    const size = base + 0.46 + high * ramp(dist, -0.008, 0.39) + offset
    return v(size * sin(h) * sin(a), 6 + size * cos(h), -6 + size * sin(h) * cos(a)).multiplyScalar(
      0.001,
    )
  }
  const N = 216,
    M = 43
  // The support ends inside the root field. A warm thin band shows scalp through sparse roots.
  for (let j = 0; j <= M; j++)
    for (let i = 0; i <= N; i++) {
      const a = tau * (i / N - 0.5)
      const d = hairline(a) - 0.026 + 0.006 * sin(a * 49) + 0.005 * sin(a * 76)
      const h = (j / M) * d,
        x = h * sin(a),
        z = h * cos(a),
        k = j * (N + 1) + i
      const density = ramp(d - h, 0, 0.094)
      const shade = tint(0xffffff, 0.89 + 0.09 * r() + 0.08 * sin(13 * x + 6 * z))
      shade.r += 0.86 * (1 - density)
      shade.g += 0.33 * (1 - density)
      shade.b += 0.15 * (1 - density)
      b.vertex(sample(x, z), shade, 0.5 + x / diameter, 0.5 - z / diameter)
      if (i && j) b.indices.push(k - N - 2, k - N - 1, k, k - N - 2, k, k - 1)
    }
  function strand(path, w, color, root) {
    const start = b.points.length / 3
    for (let j = 0; j < path.length; j++) {
      const t = j / (path.length - 1),
        p = path[j]
      const axis = path[min(j + 1, path.length - 1)].clone().sub(path[max(0, j - 1)])
      const across = axis
        .cross(p)
        .normalize()
        .multiplyScalar(w * (1 - 0.974 * t ** 3) * (root ? 0.1 + 0.9 * ramp(t, 0, 0.28) : 1))
      const ink = color.clone().multiplyScalar(0.65 + 0.45 * sin(2.68 * t))
      if (root) ink.lerp(tint(0x865b47, 1), 0.65 * (1 - ramp(t, 0, 0.35)))
      for (const side of [-1, 1]) b.vertex(p.clone().addScaledVector(across, side), ink, 0.025, 0.975)
      const k = start + j * 2
      if (j) b.indices.push(k - 2, k - 1, k, k - 1, k + 1, k)
    }
  }
  // Variable tuft lengths and lift, with local changes of direction at the temples.
  for (let i = 0; i < 1210; i++) {
    const edge = i < 700,
      a = (r() - 0.5) * tau
    const h = hairline(a),
      spread = 0.012 + r() * 0.044
    const depth = edge ? (r() - 0.4) * 0.058 : (0.14 + 0.81 * r()) * h
    const span = edge ? 0.09 + 0.29 * r() : 0.22 + 0.51 * r()
    const lift = (edge ? 0.62 : 1.15) + r() ** 3 * (edge ? 1.27 : 2.62)
    const turn = (r() - 0.5) * 0.36
    for (let q = 0; q < (edge ? 4 : 3); q++) {
      const ang = a + (r() - 0.5) * spread
      const dist = depth + (r() - 0.5) * (edge ? 0.041 : 0.071)
      const rad = hairline(ang) - dist
      const rootX = sin(ang) * rad,
        rootZ = cos(ang) * rad
      const length = span * (0.74 + 0.43 * r()),
        kink = turn + 0.1 * (r() - 0.5)
      const gray = r() < salt(rootX, rootZ)
      const shade = gray ? (r() < 0.13 ? 0xaaa297 : 0x7c7670) : r() < 0.44 ? 0x221f20 : 0x352d29
      const path = [],
        steps = edge ? 7 : 10
      let x = rootX,
        z = rootZ
      for (let j = 0; j <= steps; j++) {
        const t = j / steps,
          angle = atan2(x, z)
        const gap = hairline(angle) - hypot(x, z)
        if (gap < -0.015 && !edge) break
        const height = lift * sin(PI * t) + 0.22 + (edge ? 0.18 - 0.62 * (1 - t) ** 4 : 0)
        path.push(sample(x, z, height))
        const dir = combAngle(x, z) + kink + 0.12 * sin(t * 4 + ang * 9)
        const ease = edge ? 0.89 * (1 - ramp(t, 0.02, 0.85) * (1 - ramp(-rootZ, 0.25, 0.94))) : 0
        x += (length / steps) * ((1 - ease) * sin(dir) - ease * sin(angle))
        z -= (length / steps) * ((1 - ease) * cos(dir) + ease * cos(angle))
      }
      if (path.length > 2)
        strand(
          path,
          (edge ? 0.000217 : 0.00029) * (0.39 + r()) * (gray ? 0.81 : 1),
          tint(shade, 0.57 + r() * 0.59),
          edge,
        )
    }
  }
  return b.build(head, 'kin_hair_father', { map: undercoat(), roughness: 0.82 })
}
