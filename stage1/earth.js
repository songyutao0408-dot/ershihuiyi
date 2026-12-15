// Continuous bare soil. Scuffs and seeds sample the same triangulated height
// field as the wheels, so they follow the ruts even at grazing angles.
import { Color } from 'three'
import {
  Relief,
  v,
  random,
  abs,
  PI,
  tau,
  cos,
  sin,
  exp,
  gauss,
  min,
  max,
  hypot,
  clamp,
  floor,
} from './relief.js'

const footprints = []
for (const [x, z, angle, n] of [
  [-3.82, -2.78, -0.18, 6],
  [-4.04, -0.81, 1.51, 3],
  [0.96, 0.28, -0.88, 4],
  [3.65, -2.92, 0.06, 4],
  [-6.04, 6.29, 1.91, 3],
]) {
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1
    const u = 0.077 * side + 0.018 * cos(13 * i),
      w = i * 0.373
    const a = angle + 0.108 * side
    footprints.push([
      x + u * cos(angle) + w * sin(angle),
      z - u * sin(angle) + w * cos(angle),
      cos(a),
      sin(a),
      0.59 + 0.31 * sin(3.7 * i + x),
    ])
  }
}
function stamp(x, z) {
  let d = 0
  for (const [a, b, c, s, w] of footprints) {
    if (abs(x - a) > 0.16 || abs(z - b) > 0.16) continue
    const u = (x - a) * c - (z - b) * s,
      t = (x - a) * s + (z - b) * c
    d = max(
      d,
      w * (gauss((t - 0.072) / 0.042) * gauss(u / 0.036) + gauss((t + 0.046) / 0.069) * gauss(u / 0.047)),
    )
  }
  return d
}
// Rear wheel pair bends around the open end of the screen. Edges taper
// before the gate and where the tricycle is now parked.
export function wear(x, z) {
  if (x > -1.55 || z < 1.85 || x < -7.16) return 0
  const t = clamp((x + 6.13) / 3.59)
  const bend = 6.48 - 3.58 * t * t * (3 - 2 * t) + 0.026 * sin(x * 6)
  const slope = 5.98 * t * (1 - t)
  const distance = abs(z - bend) / hypot(1, slope)
  return gauss((distance - 0.613) / 0.086) * clamp((x + 7.14) * 2.3) * clamp((-1.54 - x) * 1.42)
}
const apron = [
  [-4.5, -2, -4.5, 3],
  [-7.1, 3, -4.5, 3],
  [-7.1, -4, -4.5, -4],
  [-4.5, -3.1, 4.8, -3.1],
  [4.8, -4, 7.1, -4],
  [-7.1, 8.6, 5.1, 8.6],
  [5.1, 3.3, 5.1, 3.77],
  [5.1, 4.5, 5.1, 5.94],
  [5.1, 6.65, 5.1, 8.58],
  [-3.058, 5.2, -3.058, 7.8],
  [-3.54, 5.2, -3.54, 7.8],
  [-7.1, 3, -7.1, 5.4],
  [-7.1, 7.6, -7.1, 8.6],
  [7.08, -4, 7.08, 3.3],
]
function edge(x, z) {
  let depth = 1
  for (const [x0, z0, x1, z1] of apron) {
    const dx = max(0, x0 - x, x - x1),
      dz = max(0, z0 - z, z - z1)
    depth = min(depth, dx * dx + dz * dz)
  }
  return exp(-depth / 0.014)
}

export function sample(x, z) {
  const ripple = sin(x * 5.6 + z * 1.32) + cos(z * 7.6 - x * 2.1) + 0.6 * sin(z * 17 - x * 13)
  const fleck = 0.55 * sin(42 * z + 31 * x) + 0.32 * cos(x * 66 - z * 35)
  const wall = edge(x, z),
    track = wear(x, z),
    heel = stamp(x, z)
  const wetDist = hypot((x - 1.62) * 1.05, z + 0.57)
  const wet = clamp(1.56 - 1.18 * wetDist + 0.081 * ripple + 0.048 * fleck) * 0.89
  const path =
    gauss((x + 3.71 - 0.14 * sin(z * 2)) / 0.43) * gauss((z + 1.93) / 1.72) +
    gauss((x - 3.61) / 0.51) * gauss((z + 2) / 1.4)
  const roots =
    gauss((hypot(x + 2.9, z + 1.4) - 0.33) / 0.39) + gauss((hypot(x - 4.3, z + 1.4) - 0.35) / 0.38)
  const margin = clamp(min(7.5 - abs(x), 9 - abs(z)) * 3)
  const height =
    margin *
    (0.0025 * ripple +
      0.0017 * fleck +
      0.015 * wall +
      0.009 * roots -
      0.013 * track -
      0.01 * heel -
      0.005 * wet -
      0.0021 * path)
  const lum = max(
    0.18,
    1 +
      0.072 * ripple +
      0.069 * fleck -
      0.21 * track -
      0.39 * heel -
      0.51 * wet -
      0.32 * wall -
      0.24 * roots +
      0.082 * path,
  )
  return [height, lum, wet]
}

export function earth(scene) {
  const g = new Relief(234),
    r = g.r
  const N = 300,
    M = 360,
    step = 15 / N
  g.grid(N, M, (u, t) => {
    const x = 15 * u - 7.5,
      z = 9 - 18 * t
    const [h, light, wet] = sample(x, z)
    const c = new Color(1 - 0.12 * wet, 0.98 - 0.13 * wet, 0.93 - 0.16 * wet).multiplyScalar(light)
    return [
      v(x, h, z),
      c,
      0.63 * x + 0.076 * sin(z * 2 + x) + 0.022 * sin(z * 5 + x * 4),
      0.63 * z + 0.072 * cos(2 * x + z) + 0.018 * sin(x * 6),
    ]
  })
  const at = (x, z) => {
    const i = min(N - 0.0001, max(0, (x + 7.5) / step)),
      j = min(M - 0.0001, max(0, (9 - z) / step))
    const a = i - floor(i),
      b = j - floor(j),
      idx = floor(j) * (N + 1) + floor(i)
    const read = (k) => g.points[(k + idx) * 3 + 1]
    return (
      (1 - max(a, b)) * read(0) +
      min(a, b) * read(N + 2) +
      max(a - b, 0) * read(1) +
      max(b - a, 0) * read(N + 1)
    )
  }
  for (const side of [-1, 1]) {
    g.grid(N, 1, (u, t) => [v((u - 0.5) * 15, -0.42 * t, 9 * side), 0x8e6136])
    g.grid(M, 1, (u, t) => [v(7.5 * side, -0.42 * t, (u - 0.5) * 18), 0x916238])
  }
  const yard = g.flush(scene, 'ground-yard')
  yard.castShadow = false
  const stone = new Relief(990),
    crack = new Relief(932),
    chaff = new Relief(87)
  function pebble(x, z, w) {
    const c = [0xa58161, 0xb08965, 0x7e6550, 0x93755c, 0xcca581][floor(r() * 5)]
    const h = 0.18 * w + r() * 0.31 * w
    stone.oval(v(x, at(x, z) + 0.15 * h, z), w, h, w * (0.42 + r() * 0.43), c, 4)
  }
  for (const [x0, z0, x1, z1] of apron) {
    for (let i = 0; i < 36 * hypot(x1 - x0, z1 - z0); i++) {
      const t = r(),
        offset = 0.013 + 0.225 * r() ** 2
      const x =
        x0 + t * (x1 - x0) + (z1 === z0 ? 0 : offset * (x0 === 5.1 || x0 > 6 || x0 === -3.54 ? -1 : 1))
      const z = z0 + t * (z1 - z0) + (x0 === x1 ? 0 : offset * (z0 > 8 ? -1 : 1))
      pebble(x, z, 0.002 + r() ** 3 * 0.016)
      if (r() < 0.22) {
        const h = 0.028 + r() ** 2 * 0.081
        for (let j = 0; j < 4; j++) {
          const dx = 0.06 * (r() - 0.5),
            dz = 0.065 * (r() - 0.5),
            y = at(x, z)
          chaff.grid(1, 3, (u, t) => [
            v(
              x + t * t * dx + (u - 0.5) * 0.005 * (1 - t * 0.97),
              y - 0.002 + h * t * (1 - 0.32 * t),
              z + t * t * dz + (u - 0.5) * 0.002,
            ),
            t < 0.3 ? 0x564b25 : 0x9b8b43,
          ])
        }
      }
    }
  }
  for (let i = 0; i < 1050; i++) {
    const x = -4.35 + r() * 9.33,
      z = -3.03 + r() * 6.5
    pebble(x, z, 0.002 + r() ** 4 * 0.01)
  }
  // Branches narrow as the clay dries. Sample both sides of each lip on the soil.
  function fork(x, z, a, width, n) {
    for (let i = 0; i < n; i++) {
      a += 0.93 * (r() - 0.5)
      const l = 0.018 + r() * 0.034,
        u = cos(a),
        w = sin(a),
        size = width * (1 - (0.82 * i) / n)
      const ex = x + l * u,
        ez = z + l * w
      crack.grid(4, 2, (q, t) => {
        const X = x + t * l * u - (q - 0.5) * size * w,
          Z = z + t * l * w + (q - 0.5) * size * u
        const rim = abs(q - 0.5)
        return [v(X, at(X, Z) + 0.0007 + 0.0012 * rim, Z), rim < 0.26 ? 0x664329 : 0xb48a61]
      })
      if (i === 2 && n > 5) fork(x, z, a + (r() > 0.5 ? 1 : -1) * (1.1 + r()), width * 0.67, 4)
      x = ex
      z = ez
    }
  }
  for (const [cx, cz, scale] of [
    [-3.59, -1.03, 0.62],
    [-3.93, -2.26, 0.41],
    [0.76, 0.42, 0.54],
    [2.45, -0.09, 0.46],
    [2.95, -2.6, 0.45],
    [-4.14, 4.79, 0.54],
    [4.92, 6.84, 0.46],
    [0.19, 7.85, 0.79],
    [-1.35, -2.9, 0.39],
  ]) {
    for (let j = 0; j < 5; j++) {
      const x = cx + (r() - 0.5) * scale,
        z = cz + (r() - 0.5) * scale,
        angle = r() * tau
      for (let i = 0; i < 3; i++) fork(x, z, angle + 2.09 * i, 0.003 + r() * 0.004, 3 + floor(5 * r()))
    }
  }
  for (const [x, z, c, s] of footprints) {
    for (let j = 0; j < 6; j++) {
      const d = j < 2 ? 0.073 + 0.019 * (j - 1) : -0.093 + 0.025 * (j - 2)
      crack.grid(6, 1, (u, t) => {
        const b = (u - 0.5) * (j < 2 ? 0.043 : 0.066)
        const dx = x + c * b + s * (d + 0.005 * t + 0.007 * cos(u * 5)),
          dz = z - s * b + c * (d + 0.005 * t + 0.007 * cos(u * 5))
        return [v(dx, at(dx, dz) + 0.00065, dz), 0x866142]
      })
    }
  }
  for (let i = 0; i < 178; i++) {
    const a = tau * r(),
      w = 0.034 + 0.061 * r(),
      R = 0.34 + 2.3 * r() ** 2
    const x = (i % 2 ? -2.9 : 4.3) + cos(a) * R,
      z = -1.4 + sin(a) * R
    if (z < -3.05 || x < -4.42) continue
    const u = cos(a * 4),
      b = sin(a * 4)
    const col = [0x926730, 0x947438, 0x785131, 0xb17f39][i % 4]
    chaff.grid(2, 4, (q, t) => {
      const width = sin(PI * t) * (0.54 + r() * 0.17) * w
      const X = x + t * u * w - (q - 0.5) * width * b,
        Z = z + t * b * w + (q - 0.5) * width * u
      return [v(X, at(X, Z) + 0.001 + width * abs(q - 0.5) * 0.16 + 0.005 * t * t, Z), col]
    })
  }
  stone.flush(scene, 'ground-gravel')
  crack.flush(scene, 'ground-traces')
  chaff.flush(scene, 'ground-bank')
}
