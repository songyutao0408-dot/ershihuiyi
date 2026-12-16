import { CatmullRomCurve3 } from 'three'
import { front } from '../stage1/relief.js'
import {
  Relief,
  tone,
  v,
  sin,
  cos,
  PI,
  tau,
  clamp,
  gauss,
  abs,
  max,
  mix,
  ring,
  sides,
  loop,
  skin,
  finish,
} from './form.js'
const F = front(0, 0, 0)
const circle = (b, x, y, z, r, w, c, n = 32) =>
  b.tube(
    ring((a) => v(x + r * cos(a), y + r * sin(a), z), n),
    w,
    c,
    6,
  )
function rivet(b, x, y, z, s, d) {
  b.tube(
    [v(x, y, z), v(x, y, z + s * d * 0.49), v(x, y, z + s * d * 0.62), v(x, y, z + s * d * 0.63)],
    [d, d, d * 0.86, 0.0001],
    0x7d7567,
    6,
  )
  circle(b, x, y, z + s * 0.001, d * 1.25, 0.0018, 0x48382a, 12)
}
function roadster(host) {
  const m = new Relief(641),
    trim = new Relief(51),
    hide = new Relief(403),
    r = m.r
  const y = 0.3556
  for (const s of sides) {
    const x = s * 0.55
    for (const d of sides) {
      circle(m, x, y, d * 0.04, 0.029, 0.0024, 0x766756, 36)
      circle(m, x, y, d * 0.016, 0.309, 0.0022, 0x978b75, 64)
      circle(trim, x, y, d * 0.021, 0.332, 0.0013, 0x43362a, 80)
      rivet(m, x, y, d * 0.083, d, 0.012)
      const n = d > 0 ? 1 : 0
      for (let i = n; i < 36; i += 2) {
        const a = (tau * i) / 36,
          angle = a + (i % 4 < 2 ? 0.89 : -0.89)
        const hook = v(x + 0.029 * cos(angle), y + 0.029 * sin(angle), 0.037 * d)
        m.oval(hook, 0.0035, 0.0035, 0.004, 0x827864, 5)
        m.tube(
          [
            v(x + 0.288 * cos(a), y + 0.288 * sin(a), d * 0.002),
            v(x + 0.303 * cos(a), y + 0.303 * sin(a), d * 0.001),
          ],
          [0.0027, 0.0039],
          0x857253,
          6,
        )
      }
      for (let j = 0; j < 147; j++) {
        const a = r() * tau,
          w = 0.327 + 0.018 * r()
        trim.spot(
          F,
          x + w * cos(a),
          y + w * sin(a),
          d * 0.022,
          0.001 + 0.004 * r(),
          0.001 + 0.003 * r(),
          tone(0x71573e, 0.56 + 0.45 * r()),
          5,
        )
      }
      for (let j = 0; j < 4; j++) {
        const a = (s > 0 ? 1.06 : 0.72) + j * 0.54
        m.oval(v(x + 0.378 * cos(a), y + 0.378 * sin(a), d * 0.018), 0.004, 0.004, 0.004, 0x847461, 5)
      }
      const z = d * 0.268
      for (let j = 0; j < 18; j++)
        m.tube(
          ring(
            (a) => v(0.163 + j * 0.0068, 1.091 + j * 0.00028 + 0.017 * cos(a), z + 0.017 * sin(a)),
            14,
          ),
          0.00088,
          0x46362c,
          4,
        )
      rivet(m, 0.329, 1.068, d * 0.267, d, 0.006)
    }
  }
  // Tensioned saddle leather with a lowered seating area, curled welt and stitched lip.
  const profile = [
    [-0.385, 0.018, 0.013],
    [-0.367, 0.071, 0.026],
    [-0.322, 0.097, 0.031],
    [-0.281, 0.091, 0.032],
    [-0.234, 0.064, 0.027],
    [-0.186, 0.038, 0.021],
    [-0.122, 0.031, 0.018],
    [-0.097, 0.009, 0.012],
  ]
  const axis = new CatmullRomCurve3(profile.map((p) => v(...p)))
  const surface = (t, u) => {
    const { x, y: w, z: h } = axis.getPoint(t)
    const d = 2 * u - 1
    const top = Math.sqrt(max(0, 1 - d * d))
    const y =
      1.069 +
      h * top -
      0.006 * sin(t * 3.36) +
      0.004 * d * d +
      0.0011 * sin(128 * t + sin(d * 7)) * d ** 4
    return v(x, y, d * (w + 0.003))
  }
  hide.grid(28, 78, (u, t) => {
    const q = surface(t, u),
      a = abs(2 * u - 1),
      edge = 0.08 + 0.38 * a ** 4 + 0.15 * sin(t * 71) * a ** 3
    return [q, tone(mix(0x201c18, 0x956442, edge), 0.65 + 0.48 * r()), u, t]
  })
  for (const d of sides) {
    const path = Array.from({ length: 66 }, (_, i) => surface(i / 65, (d + 1) / 2))
    trim.tube(path, 0.0023, 0x5b4132, 6)
    for (let i = 1; i < 42; i++)
      trim.tube(
        [surface(i / 43, 0.5 + 0.475 * d), surface((i + 0.61) / 43, 0.5 + 0.475 * d)],
        0.00077,
        0xbb9268,
        4,
      )
    for (const t of [0.146, 0.263, 0.37, 0.86]) {
      const p = surface(t, 0.5 + 0.494 * d)
      rivet(m, p.x, p.y, p.z, d, 0.004)
    }
    circle(m, -0.31, 1.018, d * 0.056, 0.013, 0.0025, 0x74543b, 14)
    m.tube(
      [v(-0.837, 0.788, d * 0.075), v(-0.826, 0.817, d * 0.075), v(-0.799, 0.83, d * 0.075)],
      0.0041,
      0x918273,
      7,
    )
  }
  for (let j = 0; j < 160; j++) {
    const x = -0.55 + 0.589 * r(),
      z = 0.309 + (r() - 0.56) * (0.073 + 0.069 * (x + 0.54))
    trim.spot(
      F,
      x,
      z,
      0.114,
      0.001 + 0.009 * r() ** 3,
      0.0006 + 0.002 * r(),
      j % 3 ? 0x5c442e : 0xa18e76,
      5,
    )
  }
  for (const [x, q] of [
    [-0.545, 0.356],
    [-0.198, 0.918],
    [0.415, 0.777],
    [-0.039, 0.307],
  ]) {
    for (const side of sides) circle(m, x, q, side * 0.021, 0.022, 0.0022, 0x907144, 25)
  }
  for (let i = 0; i < 4; i++)
    loop(m, v(0.353, 1.129 + i * 0.003, 0.249), 0.033, 0.0012, i % 2 ? 0xaa9e82 : 0x5e543e)
  m.oval(v(0.353, 1.158, 0.249), 0.006, 0.003, 0.006, 0x7e715a)
  // Clamp the front lamp to the fork and give its pressed glass a fluted face.
  m.tube([v(0.426, 0.786, 0), v(0.461, 0.779, 0), v(0.466, 0.817, 0)], 0.006, 0x766957, 7)
  for (let i = -6; i <= 6; i++) {
    const z = 0.006 * i,
      a = Math.sqrt(0.044 ** 2 - z * z)
    m.tube(
      Array.from({ length: 11 }, (_, j) =>
        v(
          0.533 + 0.009 * Math.sqrt(max(0, 1 - (z * z + a * a * (j / 5 - 1) ** 2) / 0.044 ** 2)),
          0.816 + a * (j / 5 - 1),
          z,
        ),
      ),
      0.00092,
      0xcfc2a7,
      4,
    )
  }
  for (const side of sides) {
    const x = -0.038 + 0.094 * side,
      y = 0.307 - 0.137 * side
    for (let i = -3; i <= 3; i++) {
      const u = x + 0.009 * i
      trim.tube([v(u, y + 0.014, 0.146 * side), v(u, y + 0.014, 0.231 * side)], 0.0021, 0x4c4031, 5)
    }
    m.block((x, y, z) => v(x, y, z * side), x, y, 0.241, 0.066, 0.022, 0.004, 0x726559)
    for (const j of sides) rivet(m, x + j * 0.022, y, side * 0.242, side, 0.003)
  }
  circle(m, -0.038, 0.307, 0.118, 0.038, 0.0028, 0x715638)
  rivet(m, -0.038, 0.307, 0.135, 1, 0.013)
  for (const y of [0.841, 0.9]) {
    m.tube([v(0.401, y, 0.017), v(0.422, y, 0.018)], 0.0024, 0x9a7441, 5)
  }
  finish(host, m, 'bike-metal', { roughness: 0.4, metalness: 0.57 }, 'oxide')
  finish(host, trim, 'bike-wear', { roughness: 0.76 })
  finish(host, hide, 'bike-seat', { roughness: 0.59 }, 'oil')
}
function truck(host) {
  const b = new Relief(165),
    t = new Relief(27),
    c = new Relief(43),
    r = b.r
  for (const [x, z, R, W] of [
    [-1.1, -0.591, 0.355, 0.208],
    [-1.1, 0.591, 0.355, 0.208],
    [1.715, 0, 0.31, 0.165],
  ]) {
    const f = R - W * 0.47 - 0.004
    for (const d of sides) {
      const h = z + d * W * 0.39,
        hub = R - W * 0.47 * 1.68
      const face = (a, l, o) => v(x + l * cos(a), R + l * sin(a), h + d * o)
      for (let k = 0; k < 6; k++) {
        const a = (k * PI) / 3
        const p = face(a, hub * 0.42, 0.039)
        rivet(b, p.x, p.y, p.z, d, 0.011)
        const q = face(a + 0.52, hub * 0.753, 0.002)
        c.oval(q, 0.033, 0.033, 0.005, 0x382f25, 10)
        circle(b, q.x, q.y, q.z + d * 0.002, 0.032, 0.0031, 0x918572)
      }
      for (let j = 0; j < 360; j++) {
        const a = tau * r(),
          l = f + (r() - 0.5) * W * 0.6
        const u = 0.545 * W * Math.sqrt(max(0, 1 - ((l - f) / (W * 0.47)) ** 2))
        const dz = z + d * (u + 0.0008)
        t.spot(
          F,
          x + l * cos(a),
          R + l * sin(a),
          dz,
          0.002 + 0.011 * r() ** 2,
          0.001 + 0.008 * r(),
          tone(0x816244, 0.48 + 0.55 * r()),
          5,
        )
      }
      circle(t, x, R, z + d * W * 0.54, f, 0.0033, 0x433d31, 71)
      for (let i = 0; i < 88; i++) {
        const a = (tau * i) / 88
        const edge = face(a, f, 0.15 * W)
        t.tube(
          [edge, face(a + 0.023, f + 0.19 * W, 0.118 * W), face(a + 0.05, f + 0.34 * W, -0.012 * W)],
          [0.002, 0.0038, 0.0041],
          tone(0x473825, 0.69 + 0.44 * r()),
          4,
        )
      }
    }
  }
  for (const d of sides) {
    const S = (x, y, z) => v(x, y, z * d)
    // Bent top rails, latch pins with keepers, pressed ribs and rope hooks at the bed.
    for (const x of [-1.85, -1.475, -0.93, -0.38, 0.016]) {
      if (x !== -1.85 && x !== 0.016) {
        for (const side of sides) b.block(S, x + side * 0.023, 1.033, 0.75, 0.013, 0.395, 0.02, 0x32558a)
        b.block(S, x, 1.033, 0.755, 0.04, 0.395, 0.021, 0x3d6fa4)
        for (const y of [0.858, 1.205]) rivet(b, x, y, d * 0.756, d, 0.009)
      }
      b.tube(
        [
          S(x - 0.043, 0.784, 0.754),
          S(x - 0.032, 0.726, 0.781),
          S(x, 0.714, 0.788),
          S(x + 0.032, 0.726, 0.781),
          S(x + 0.043, 0.784, 0.754),
        ],
        0.006,
        0x4f4637,
        6,
      )
    }
    for (const x of [-2.03, 0.17]) {
      b.tube([S(x, 1.086, 0.774), S(x, 1.18, 0.774), S(x + 0.047, 1.18, 0.774)], 0.009, 0x816349, 8)
      circle(b, x, 1.116, d * 0.783, 0.023, 0.0037, 0x74654e, 18)
      for (const y of [1.103, 1.154]) rivet(b, x, y, d * 0.768, d, 0.0067)
    }
    for (let i = 0; i < 1050; i++) {
      const x = -2.05 + r() * 2.24,
        y = r() < 0.46 ? 0.776 + r() * 0.035 : 1.238 + r() * 0.035
      if (sin(28 * x + 12 * y) + cos(56 * x) < 0.14) continue
      t.spot(
        S,
        x,
        y,
        0.748,
        0.002 + 0.019 * r() ** 3,
        0.001 + 0.006 * r(),
        r() < 0.66 ? 0x83452a : 0xaa8462,
        6,
      )
    }
    // Seam piping, individual stitches and cushion folds.
    for (let j = 0; j < 2 && d > 0; j++) {
      const x = j ? 0.738 : 0.344
      c.tube([v(x, 1.014, -0.62), v(x, 1.014, 0.62)], 0.0051, 0x594033, 6)
      for (let k = 0; k < 86; k++)
        c.tube([v(x, 1.037, -0.578 + 0.0134 * k), v(x, 1.037, -0.57 + 0.0134 * k)], 0.001, 0x8b6846, 4)
    }
    const z = 0.622 * d
    c.tube([v(0.349, 1.01, z), v(0.722, 1.01, z)], 0.0042, 0x614438, 6)
    for (let i = 0; i < 13; i++) {
      const x = 0.365 + 0.029 * i
      c.tube([v(x, 0.941, z), v(x + 0.008, 0.974, z), v(x + 0.002, 0.998, z)], 0.0013, 0x503c2e, 4)
    }
  }
  for (let i = 0; i < 45; i++) {
    const x = 0.324 + 0.0098 * i
    b.tube([v(x, 0.426, 0.577), v(x, 0.885, 0.577)], 0.0017, i % 7 ? 0x554734 : 0x80725a, 4)
  }
  for (const x of [0.307, 0.775])
    for (let j = 0; j < 4; j++) rivet(b, x, 0.426 + 0.156 * j, 0.589, 1, 0.009)
  for (const x of [-1.93, -0.05]) {
    b.tube([v(x, 0.641, -0.63), v(x, 0.641, 0.63)], 0.041, 0x4d4334, 6)
    for (const z of [-0.56, 0.56]) {
      b.tube([v(x, 0.635, z), v(x + 0.134, 0.714, z)], 0.019, 0x6f5640, 6)
    }
  }
  for (let i = 0; i < 165; i++) {
    const x = -1.97 + 2.02 * r(),
      z = 1.31 * (r() - 0.5),
      l = 0.04 + 0.21 * r()
    t.tube(
      [v(x, 0.806, z), v(x + 0.46 * l, 0.807, z + 0.004), v(Math.min(0.136, x + l), 0.806, z + 0.004)],
      [0.0005, 0.002 + r() * 0.002, 0.0004],
      i % 2 ? 0x7a7261 : 0x6b412b,
      4,
    )
  }
  const tail = front(-2.03, 0, 0, -PI / 2)
  for (const sign of sides) {
    b.block(tail, 0.38 * sign, 1.03, 0.046, 0.064, 0.388, 0.025, 0x305888)
    b.block(tail, 0.44 * sign, 0.835, 0.054, 0.161, 0.087, 0.024, 0x415d77)
    b.line(tail, 0x52402e, 0.017, [0.44 * sign - 0.12, 0.789, 0.054], [0.44 * sign + 0.12, 0.789, 0.054])
    for (const j of sides) b.dome(tail, 0.44 * sign + j * 0.052, 0.85, 0.057, 0.011, 0x8a7056)
    for (const h of [0.89, 1.166]) b.dome(tail, 0.38 * sign, h, 0.049, 0.011, 0x967450)
    b.block(tail, sign * 0.427, 0.5, 0.099, 0.093, 0.12, 0.039, 0x513829)
    b.block(tail, sign * 0.427, 0.5, 0.102, 0.059, 0.081, 0.021, 0x292422)
  }
  finish(host, b, 'truck-steel', { roughness: 0.66, metalness: 0.23 }, 'oxide')
  finish(host, t, 'truck-dust', { roughness: 0.93 })
  finish(host, c, 'truck-seat', { roughness: 0.61 }, 'oil')
}
export function garage(root) {
  roadster(root.getObjectByName('bicycle'))
  truck(root.getObjectByName('tricycle'))
}
