import { Batch, tau, v, tint } from '../src/trees/geometry.js'
import { random } from '../src/textures/paint.js'
import data from './profiles.json' with { type: 'json' }
import { unpack } from './skin.js'
const { floor, PI, sin, cos, abs, exp, min, max } = Math
const blend = (x, y, t) => x + t * (y - x)
const ramp = (x, a, b) => {
  let t = max(0, min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
function ribbon(b, path, width, color) {
  const start = b.points.length / 3
  for (let j = 0; j < path.length; j++) {
    const p = path[j],
      t = j / (path.length - 1)
    const dir = path[min(path.length - 1, j + 1)].clone().sub(path[max(0, j - 1)])
    const across = dir
      .cross(p)
      .normalize()
      .multiplyScalar(width * (1 - t ** 3 * 0.98))
    for (const s of [-1, 1]) b.vertex(p.clone().addScaledVector(across, s), color, (s + 1) / 2, t)
    const k = start + 2 * j
    if (j) b.indices.push(k - 2, k - 1, k, k - 1, k + 1, k)
  }
}
export function comb(head, id) {
  const dad = id === 'father',
    bob = id === 'mother',
    girl = id === 'girl',
    little = id === 'rider'
  const cap = unpack(data[id].cap),
    b = new Batch(),
    r = random(47 + id.length)
  function radius(a, h) {
    const x = (a / tau + 2.5) * 96,
      y = min(50.999, (h / 2.53) * 51)
    const sample = (j) =>
      blend(cap[j * 96 + (floor(x) % 96)], cap[j * 96 + ((floor(x) + 1) % 96)], x % 1)
    return blend(sample(floor(y)), sample(floor(y) + 1), y % 1) / 100
  }
  function border(a) {
    const w = abs(a),
      side = ramp(w, 0.58, 1.22),
      nape = ramp(w, 1.54, 2.27)
    const edge = dad
      ? 0.966 - 0.117 * sin(a * 3.2) ** 2 + 0.058 * sin(a * 4)
      : little
        ? 1.35 + 0.076 * sin(4 * a) + 0.055 * a
        : girl || bob
          ? 1.36 + 0.022 * sin(8 * a)
          : 1.093 + 0.078 * sin(a * 4 + 0.56)
    return (
      blend(edge, 1.47, side) +
      0.69 * nape +
      0.016 * sin(15 * a) +
      0.014 * sin(31 * a) +
      0.176 * exp(-(((w - 1.24) / 0.101) ** 2))
    )
  }
  function point(a, t, border, extra = 0) {
    const curtain = bob ? ramp(abs(a), 0.68, 1.31) : 0
    const h = t * blend(border, 1.66, curtain)
    const mass = dad ? 7 : little ? 12 : girl ? 6 : bob ? 13 : 8
    const loft =
      mass * (1 - ramp(t, 0.53, 1)) +
      (1.7 * sin(5 * a + h * 2) + 0.8 * cos(a * 14 + h * 4)) * sin(PI * t)
    const d = radius(a, h) + loft + extra + 2.75 + curtain * 9 * t * t
    return v(
      d * sin(h) * sin(a),
      6 + d * cos(h) - curtain * (62 + 4 * sin(21 * a)) * t ** 5,
      -6 + d * sin(h) * cos(a),
    ).multiplyScalar(0.001)
  }
  const N = 160,
    M = 34
  for (let j = 0; j <= M; j++)
    for (let i = 0; i <= N; i++) {
      const a = tau * (i / N - 0.5),
        t = j / M,
        k = j * (N + 1) + i
      b.vertex(
        point(a, t, border(a), -0.2),
        tint(dad ? 0x302c2b : 0x191615, 0.74 + 0.25 * r()),
        i / N,
        t,
      )
      if (i && j) b.indices.push(k - N - 2, k - N - 1, k, k - N - 2, k, k - 1)
    }
  // Grouped roots, irregular tips and a few lighter strands at the temples.
  for (let i = 0; i < 2050; i++) {
    const a = (r() - 0.5) * tau,
      side = abs(a),
      edge = border(a)
    const tip = 1 + r() * (side < 0.92 && !dad ? (little ? 0.122 : 0.092) : 0.04) - r() * 0.098
    const start = r() * 0.69,
      length = tip - start
    const bend = (dad ? -0.34 : little ? 0.45 : girl ? -0.22 : bob ? -0.13 : 0.32) + sin(a * 6) * 0.094
    const height = 0.9 + r() * 2.4 + (!dad && !bob && !girl ? 1.65 * sin(a * 7.3) ** 2 : 0)
    const grey = dad && r() < 0.11 + 0.33 * ramp(side, 0.85, 1.45)
    const shade = grey ? 0x938d84 : r() < 0.4 ? 0x231e1d : 0x382d28
    const path = []
    for (let j = 0; j <= 10; j++) {
      const t = j / 10,
        s = start + t * length
      const ang = a + bend * (1 - t) * length + 0.028 * sin(5 * a + 4 * t) + 0.016 * cos(a * 14 + t * 5)
      const p = point(ang, min(1, s), blend(border(ang), edge, t), height * sin(t * PI) + 0.53)
      if (s > 1) {
        p.y -= (s - 1) * 0.135
        p.x += (s - 1) * (0.039 * sin(a * 19) + (little ? -0.061 : 0.035))
      }
      path.push(p)
    }
    ribbon(b, path, (grey ? 0.00018 : 0.00046) * (0.48 + 1.29 * r()), tint(shade, 0.42 + 0.7 * r()))
  }
  // Separate fine, overlapping tufts on the last few mm of the hairline.
  // Trace the actual forehead curvature so the tips stay in front of the skin.
  for (let j = 0; j < 176; j++) {
    const center = (r() - 0.5) * 2.82
    const turn = (dad ? -0.36 : little ? 0.44 : bob ? 0.1 : -0.32) + 0.17 * sin(10 * center)
    const reach = (dad ? 0.028 : girl || bob ? 0.041 : little ? 0.093 : 0.048) * (0.6 + 0.91 * r())
    for (let hair = 0; hair < 8; hair++) {
      const a = center + (r() - 0.5) * 0.057
      const end = reach * (0.43 + 0.93 * r()),
        span = 0.128 + 0.235 * r()
      const path = []
      for (let i = 0; i <= 7; i++) {
        const t = i / 7,
          k = a + turn * span * (1 - t) + 0.008 * sin(7 * t + center * 13)
        const h = border(k) + (t - 1) * span + end * t
        path.push(point(k, 1, h, 0.65 + 1.74 * sin(t * PI) - 1.12 * t))
      }
      const grey = dad && r() < 0.14 + 0.26 * ramp(abs(a), 0.66, 1.34)
      ribbon(
        b,
        path,
        (grey ? 0.00019 : 0.00028) * (0.45 + r()),
        tint(grey ? 0x837d77 : r() < 0.5 ? 0x312722 : 0x171415, 0.68 + r() * 0.57),
      )
    }
  }
  if (girl) {
    b.oval(v(0, 0.047, -0.079), 0.041, 0.039, 0.035, 0x1d1717, 20)
    b.oval(v(0.001, 0.047, -0.106), 0.032, 0.032, 0.012, 0x9e241b, 20)
    for (let i = 0; i < 89; i++) {
      const a = i * 2.399,
        w = r() ** 0.5
      const path = [],
        rad = []
      for (let j = 0; j <= 16; j++) {
        const t = j / 16
        path.push(
          v(
            0.021 * w * sin(a) + 0.014 * t * t + 0.005 * sin(t * 6 + a),
            0.044 - 0.22 * t * t + 0.014 * sin(t * 5) - 0.009 * t * r(),
            -0.113 - 0.075 * sin(PI * 0.87 * t) + 0.018 * w * cos(a),
          ),
        )
        rad.push(0.0056 * (1 - 0.92 * t ** 5))
      }
      b.tube(path, rad, i % 4 ? 0x1d1716 : 0x2f2620, 5)
    }
  }
  return b.build(head, 'kin_hair_' + id, { roughness: 0.67 })
}
