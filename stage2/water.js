import { WELL, PLANTING, WATER_VAT } from '../src/layout.js'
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

function scoop(pump) {
  const b = new Relief(1331),
    r = b.r
  const A = 0.67
  const F = (x, y, z) =>
    v(WELL.x + 0.324 + x * cos(A) + z * sin(A), 0.203 + y, WELL.z + 0.207 + z * cos(A) - x * sin(A))
  const point = (u, t) => {
    const z = 0.113 - 0.366 * t
    const w =
      (t < 0.3
        ? 0.112 * Math.sqrt(max(0.000001, 1 - ((t - 0.3) / 0.3) ** 2))
        : 0.112 * gauss((t - 0.3) / 0.269)) +
      0.031 * gauss((t - 0.92) / 0.225)
    const radius =
      w * clamp((1 - t) * 13) ** 0.44 * (0.992 + 0.032 * cos(u * 9 + t * 3) + 0.027 * cos(3 * u + t * 6))
    const x = radius * cos(u) + 0.021 * t * t * t
    const y = 0.87 * radius * sin(u) + 0.007 + 0.004 * cos(17 * t) + 0.021 * t ** 4
    return F(x, y, z)
  }
  b.grid(48, 84, (u, t) => {
    const a = u * PI,
      stain =
        0.245 +
        0.15 * sin(14 * a + t * 23) +
        0.09 * cos(34 * a - t * 9) +
        0.16 * r() +
        0.35 * gauss((t - 0.69) / 0.12)
    return [point(a, t), tone(mix(0xe6a549, 0x875223, stain), 0.89 + 0.15 * r() + 0.12 * sin(a)), u, t]
  })
  for (let j = 0; j < 440; j++) {
    const p = point(r() * PI, r()),
      d = 0.00054 + r() ** 4 * 0.0028
    b.oval(p, d, d * 0.79, d, tone(j % 3 ? 0x85502b : 0xf0c277, 0.76 + 0.39 * r()), 4)
  }
  for (const a of [0, PI]) {
    const edge = Array.from({ length: 63 }, (_, i) => point(a, i / 62))
    b.tube(edge, 0.0031, 0xcd9646, 6)
  }
  const end = point(1, 1)
  b.tube(
    [end, end.clone().add(v(0.003, 0.018, -0.008)), end.clone().add(v(0.012, 0.023, -0.016))],
    [0.011, 0.007, 0.004],
    0x675130,
    7,
  )
  finish(pump, b, 'calabash', { roughness: 0.61 }, 'oil')
}
function zinc(pump) {
  const b = new Relief(86),
    r = b.r
  const { x, z } = WELL.bucket,
    y = WELL.platform.height
  const { rim, bucketHeight: h } = PLANTING.pump
  const P = (a, t, d = 0) => {
    const R =
      0.11 +
      (rim - 0.11) * t +
      0.0012 * sin(11 * a + t * 4) +
      0.0007 * cos(18 * a - t * 6) -
      0.004 * gauss((a - 0.83) / 0.22) * gauss((t - 0.56) / 0.18) +
      d
    return v(x + cos(a) * R, y + 0.004 + (h - 0.004) * t, z + sin(a) * R)
  }
  for (const d of [0, -0.003])
    b.grid(108, 63, (u, t) => {
      const a = u * tau,
        f =
          0.57 +
          0.25 * r() +
          0.114 * sin(7 * a + t * 3) +
          0.13 * cos(41 * a + cos(t * 16)) +
          0.17 * cos(t * 36 + sin(18 * a))
      const rust =
        0.63 * gauss(t / 0.075) +
        0.185 * sin(23 * a) * gauss(t / 0.19) +
        0.33 * gauss((t - 0.986) / 0.024)
      return [P(a, t, d), tone(mix(0xb0b5b0, 0x804927, rust), f * (d && t < 0.55 ? 0.44 : 1)), u, t]
    })
  for (let j = 0; j < 6; j++) {
    const a = 0.3 + 0.003 * j,
      pts = Array.from({ length: 32 }, (_, i) => P(a, i / 31, 0.0023))
    b.tube(pts, 0.0013, j < 2 ? 0x6a6054 : 0xafada3, 5)
  }
  for (let j = 0; j < 360; j++) {
    const a = r() * tau,
      t = j % 4 ? r() ** 3 * 0.2 : 1 - r() ** 2 * 0.061
    const w = 0.0004 + r() ** 2 * 0.0027
    b.oval(P(a, t, 0.00024), w, w * 0.68, w, tone(j % 3 ? 0x825436 : 0xa89981, 0.76 + 0.44 * r()), 3)
  }
  for (const t of [0.027, 0.83, 0.975])
    b.tube(
      ring((a) => P(a, t, 0.0008), 68),
      0.0018,
      0x696e68,
      6,
    )
  finish(pump, b, 'zinc', { roughness: 0.46, metalness: 0.51 }, 'oxide')
}
function ironwork(pump) {
  const b = new Relief(301),
    r = b.r
  const {
    x,
    z,
    platform: { height: y },
  } = WELL
  const P = (a, h, w) => v(x + w * cos(a), y + h, z - PLANTING.pump.setback + w * sin(a))
  for (const a of [0, PI, PI * 1.5, PI * 0.5]) {
    const edges = [P(a, 0.034, 0.13), P(a, 0.057, 0.12), P(a, 0.135, 0.079), P(a, 0.218, 0.078)]
    b.tube(edges, [0.013, 0.016, 0.009, 0.003], 0x31473b, 9)
  }
  for (const h of [0.153, 0.61]) {
    loop(b, P(0, h, 0), h < 0.2 ? 0.079 : 0.076, 0.0043, 0x31453c, 36)
    loop(b, P(0, h - 0.004, 0), h < 0.2 ? 0.078 : 0.075, 0.0026, 0x65452b, 36)
  }
  for (let i = 0; i < 800; i++) {
    const h = 0.145 + 0.48 * r(),
      a = r() * tau
    const streak = sin(9 * a + 8 * h) + 0.6 * cos(35 * a - 31 * h)
    if (streak < 0.63 && r() < 0.68) continue
    const d = 0.0006 + 0.0051 * r() ** 3
    b.oval(
      P(a, h, 0.0786 - 0.0085 * (h - 0.13)),
      d,
      d * (1 + 0.81 * r()),
      d,
      tone(i % 3 ? 0x744321 : 0xb27540, 0.66 + 0.43 * r()),
      4,
    )
  }
  for (const side of sides) {
    const x0 = 1.504
    b.tube([v(x0, 1.096, -0.88 + side * 0.055), v(x0, 1.096, -0.88 + side * 0.063)], 0.025, 0x77604a, 6)
  }
  loop(b, v(x, 0.682, -0.6), 0.035, 0.0032, 0x916446)
  finish(pump, b, 'casting', { roughness: 0.65, metalness: 0.31 }, 'oxide')
  const handle = pump.getObjectByName('pump-handle'),
    g = new Relief(475)
  for (let i = 0; i < 8; i++) {
    g.tube(
      ring((a) => v(0.824 + 0.024 * i, 0.0228 * cos(a), 0.0228 * sin(a)), 16),
      0.0015,
      i % 7 === 0 ? 0x463424 : 0x918164,
      5,
    )
  }
  for (let i = 0; i < 88; i++) {
    const x = 0.11 + 0.689 * r()
    g.oval(v(x, 0.019, 0.013), r() * 0.004 + 0.0002, 0.0017, 0.0018, i % 4 ? 0x87562e : 0xa39986, 3)
  }
  finish(handle, g, 'grip', { roughness: 0.32, metalness: 0.58 }, 'oxide')
}
function plinth(pump) {
  const b = new Relief(427),
    r = b.r
  const { x, z, platform: p } = WELL
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? p.depth : p.width,
      d = (i % 2 ? p.width : p.depth) / 2,
      F = front(x, 0, z, (i * PI) / 2)
    for (let j = 0; j < 2; j++) {
      const n = 4 + j
      const pitch = (side - 0.04) / n
      for (let k = 0; k < n; k++)
        b.block(
          F,
          (k - (n - 1) / 2) * pitch,
          0.032 + 0.065 * j,
          d - 0.013,
          pitch - 0.005,
          0.059,
          0.035,
          tone(0x956147, 0.68 + 0.42 * r()),
          0.004,
        )
    }
    for (let j = 0; j < 124; j++) {
      const a = (side - 0.01) * (r() - 0.5)
      b.spot(
        F,
        a,
        0.139 + r() * 0.052,
        d + 0.001,
        0.001 + 0.005 * r(),
        0.001 + 0.005 * r(),
        j % 3 ? 0x65503a : 0xa59785,
        6,
      )
    }
  }
  for (let j = 0; j < 430; j++) {
    const a = r() * tau,
      w = 0.14 + 0.33 * r()
    const P = v(x + w * cos(a), 0.2, z + 0.03 + w * 0.78 * sin(a))
    b.oval(P, 0.001 + 0.007 * r(), 0.0016, 0.001 + 0.005 * r(), j % 4 ? 0x695646 : 0xbfb29a, 4)
  }
  finish(pump, b, 'brick', { roughness: 0.96 }, 'lime')
}
function vessel(parent) {
  const b = new Relief(873),
    clay = new Relief(703),
    r = b.r
  const { height: h, bellyRadius: W } = WATER_VAT
  const profile = [
    [0.27, 0],
    [0.275, 0.05],
    [0.305, 0.103],
    [0.354, 0.181],
    [0.39, 0.28],
    [0.422, 0.41],
    [W, 0.52],
    [0.424, 0.61],
    [0.404, 0.683],
    [0.37, 0.763],
    [0.343, 0.793],
    [0.346, 0.811],
    [0.365, 0.815],
    [0.372, 0.825],
    [0.373, 0.849],
    [0.365, h],
    [0.332, h],
    [0.317, 0.85],
    [0.319, 0.81],
    [0.346, 0.737],
    [0.385, 0.65],
    [0.388, 0.48],
    [0.247, 0.041],
  ]
  const form = (w, y, a) => v(cos(a) * w, y, sin(a) * w)
  // Throwing grooves turn around the belly and the dark glaze ends in uneven runs.
  const shade = (a, y) =>
    0.84 +
    0.12 * cos(7 * a + y * 3) +
    0.064 * sin(a * 33 - y) +
    0.078 * r() +
    0.049 * cos(221 * y + sin(a * 2) + sin(y * 42)) +
    0.058 * sin(55 * y + sin(a * 6))
  const boundary = (a) =>
    0.299 +
    0.014 * sin(3 * a) +
    0.011 * cos(6 * a) +
    0.005 * sin(29 * a) -
    0.051 * max(0, cos(21 * a)) ** 17
  const radius = (w, a, y) =>
    w * (1 + 0.007 * sin(4 * a) + 0.003 * cos(7 * a + y)) +
    0.00051 * cos(221 * y + sin(a * 2) + sin(y * 42))
  for (let j = 0; j < profile.length - 1; j++) {
    const [w0, y0] = profile[j],
      [w1, y1] = profile[j + 1],
      earth = j < 4
    const n = 1 + Math.ceil(abs(y1 - y0) * 134)
    ;(earth ? clay : b).grid(156, n, (u, t) => {
      const a = tau * u,
        weight = j === 3 ? t : j === 4 ? 1 - t : 0,
        delta = weight * (boundary(a) - 0.28)
      const y = y0 + t * (y1 - y0) + delta,
        w = radius(w0 + t * (w1 - w0) + delta * 0.3, a, y)
      const worn = gauss((y - 0.852) / 0.018) * max(0, cos(6 * a)) * 0.56
      const col = earth
        ? mix(0xb0764e, 0x58412f, gauss(y / 0.086))
        : mix(0x421e10, 0x965933, worn + 0.15 * cos(17 * a))
      return [form(w, y, a), tone(col, shade(a, y) * (j > 16 ? 0.67 : 1)), u * 2, y]
    })
  }
  for (let j = 0; j < 600; j++) {
    const a = tau * r(),
      y = r() * 0.145,
      d = 0.001 + r() ** 3 * 0.006
    const w =
      y < 0.05 ? 0.27 + y * 0.1 : y < 0.103 ? 0.275 + 0.566 * (y - 0.05) : 0.305 + 0.628 * (y - 0.103)
    clay.oval(
      form(radius(w, a, y), y, a),
      d,
      d * 0.68,
      d,
      tone(j % 4 ? 0x694132 : 0xd48d5e, 0.68 + 0.46 * r()),
      3,
    )
  }
  for (let j = 0; j < 100; j++) {
    const a = tau * r(),
      w = 0.334 + r() * 0.029
    b.oval(form(w, h, a), 0.001 + 0.003 * r(), 0.0017, 0.003, j % 4 ? 0x955e33 : 0xcd9261, 4)
  }
  for (let j = 0; j < 150; j++) {
    const a = tau * r(),
      y = 0.312 + 0.195 * r(),
      d = 0.0008 + r() ** 2 * 0.003
    const w = y < 0.41 ? 0.39 + 0.246 * (y - 0.28) : 0.422 + 0.073 * (y - 0.41)
    b.oval(form(radius(w, a, y), y, a), d, d * 0.76, d, tone(0x986233, 0.51 + 0.32 * r()), 3)
  }
  finish(parent, b, 'glaze', { roughness: 0.35, metalness: 0.04 })
  finish(parent, clay, 'pottery', {}, 'lime')
  const board = new Relief(93)
  for (const [i, lid] of parent.children.filter((o) => o.name === 'half-lid').entries()) {
    const cover = new Relief(13 + i)
    for (let k = 0; k < 7; k++) {
      const x0 = -0.373 + (0.373 * k) / 7
      const c = tone(0x81603f, 0.78 + 0.34 * r())
      const loc = (u, t, y) => {
        const x = x0 + 0.0013 + u * (0.373 / 7 - 0.0026)
        return v(x, y, (2 * t - 1) * Math.sqrt(0.373 ** 2 - x * x))
      }
      for (const y of [0, 0.027])
        cover.grid(7, 23, (u, t) => {
          const p = loc(u, t, y)
          p.y += 0.00095 * cos(46 * u + sin(t * 6))
          return [p, tone(c, 0.78 + 0.15 * r() + 0.19 * sin(31 * u + sin(t * 5))), p.x * 3, p.z]
        })
      for (const edge of [0, 1]) {
        cover.grid(14, 1, (t, v0) => [loc(edge, t, 0.027 * v0), tone(c, 0.49)])
        cover.grid(7, 1, (u, v0) => [loc(u, edge, 0.027 * v0), tone(c, 0.63)])
      }
    }
    for (const s of sides)
      for (let j = 0; j < 3; j++) {
        const x = -0.266 + 0.099 * j,
          z = s * 0.16
        cover.tube([v(x, 0.05, z), v(x, 0.055, z)], 0.006, 0x392c23, 8)
        cover.oval(v(x, 0.055, z), 0.006, 0.001, 0.006, 0x856141, 6)
      }
    finish(lid, cover, 'lid' + i, {}, 'oil')
  }
  board.grid(72, 30, (u, t) => {
    const a = u * tau,
      w = 0.0001 + t * 0.345
    const h =
      0.769 +
      0.00037 * sin(47 * w + sin(4 * a) * t) +
      0.00021 * cos(w * 22 + cos(a * 3) * t) +
      0.0021 * t ** 31
    return [
      v(w * cos(a), h, w * sin(a)),
      tone(0x425654, 0.6 + 0.19 * t * cos(a * 3) + 0.19 * sin(t * 4) + 0.53 * t ** 33),
    ]
  })
  finish(parent, board, 'meniscus', { roughness: 0.16 })
}
export function waterWork(root) {
  const pump = root.getObjectByName('pump'),
    vat = root.getObjectByName('vat')
  const g = pump.getObjectByName('gourd')
  for (const o of [
    g,
    pump.getObjectByName('zinc-bucket')?.children[0],
    ...vat.children.filter((o) => o.userData.solid),
    ...vat.children.filter((o) => o.name === 'half-lid').map((o) => o.children[0]),
  ]) {
    if (o) o.removeFromParent()
  }
  scoop(pump)
  zinc(pump)
  ironwork(pump)
  plinth(pump)
  vessel(vat)
}
