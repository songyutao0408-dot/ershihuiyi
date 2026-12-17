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
  arc,
  curve,
  attach,
  find,
  groom,
  oval,
  strand,
} from './fiber.js'
import { CatmullRomCurve3 } from 'three'
// A cambered vane follows the shaft. Barbs sweep back on both sides,
// with narrow breaks along the tips and a separate raised rachis.
export function feather(b, points, normal, w, c, steps = 14) {
  const spline = new CatmullRomCurve3(points),
    phase = b.r() * tau
  const P = (u, t) => {
    const p = spline.getPoint(t),
      T = spline.getTangent(t),
      B = T.clone().cross(normal).normalize()
    const width =
      w * (0.08 + 0.92 * Math.pow(Math.max(0, sin(PI * t)), 0.57)) * (1 + 0.075 * sin(phase + 37 * t))
    return p
      .addScaledVector(B, width * u)
      .addScaledVector(normal, -w * 0.28 * u * u)
      .addScaledVector(T, Math.abs(u) * width * 0.57)
  }
  b.grid(6, steps, (u, t, i, j) => {
    const x = 2 * u - 1
    const shade = 0.81 + 0.29 * cos(u * PI + 0.4) + 0.09 * sin(phase + j * 2.4) + 0.21 * t
    return [P(x, t), tone(c, shade * (i === 3 ? 0.49 : 1)), u, t]
  })
  const quill = mix(c, 0xf6df9b, 0.112)
  b.tube(
    arc(steps, (t) => P(0, t).addScaledVector(normal, 0.025 * w)),
    arc(steps, (t) => w * (0.061 - 0.051 * t)),
    quill,
    4,
  )
  for (const s of sides)
    for (let j = 3; j < steps - 1; j += 2) {
      const t = j / steps
      b.tube(
        [P(0, t), P(s * 0.47, t + 0.019).addScaledVector(normal, w * 0.024), P(s, t + 0.025)],
        [w * 0.028, w * 0.015, w * 0.003],
        tone(c, 1.48),
        3,
      )
    }
}
function crown(head) {
  const b = new Relief(319),
    r = b.r
  // One scalloped crest, with small asymmetries in height and a drooping rear lobe.
  const tip = (t) =>
    0.058 + 0.057 * sin(PI * (0.04 + t * 0.93)) - 0.025 * (1 - Math.abs(2 * ((t * 6.77) % 1) - 1)) ** 0.72
  function crest(t, u, s) {
    const y = 0.033 - 0.019 * t + u * (tip(t) - 0.033 + 0.019 * t)
    const z = 0.061 - 0.143 * t - 0.023 * u * t + 0.004 * sin(5 * tau * t) * u
    const w = 0.012 * (1 - 0.84 * u ** 2) * (0.42 + 0.57 * sin(t * PI))
    return v(s * w + 0.009 * sin(6 * t) * u, y, z)
  }
  for (const s of sides) {
    b.grid(132, 12, (t, u) => [
      crest(t, u, s),
      tone(mix(0x8b1513, 0xe33622, u), 0.82 + 0.22 * r() + 0.11 * sin(t * 41)),
    ])
    for (let i = 0; i < 330; i++) {
      const t = r(),
        u = 0.09 + 0.82 * r(),
        d = 0.0003 + 0.00086 * r()
      b.oval(crest(t, u, s), d, d, d, tone(0xb92318, 0.58 + r() * 0.74), 4)
    }
  }
  b.grid(132, 1, (t, u) => [crest(t, 1, 2 * u - 1), 0xe74a35])
  for (const t of [0, 1]) b.grid(1, 12, (q, u) => [crest(t, u, 2 * q - 1), 0xb4201a])
  // Bare facial skin surrounds the eye, fading into short gold feathers at the ear.
  for (const s of sides) {
    const eye = v(s * 0.061, 0.011, 0.031)
    b.grid(44, 9, (u, t) => {
      const a = tau * u,
        d = 0.011 + 0.021 * t * (1 + 0.12 * sin(a * 4))
      return [
        eye
          .clone()
          .add(v(-s * (0.002 + 0.011 * t * t + 0.013 * t * sin(a)), d * cos(a), d * 1.06 * sin(a))),
        tone(0xb82b16, 0.61 + 0.5 * r()),
      ]
    })
    for (let j = 0; j < 146; j++) {
      const a = tau * r(),
        d = 0.012 + 0.013 * r()
      b.oval(
        eye.clone().add(v(s * (-0.001 - d * 0.28 * sin(a)), d * cos(a), d * sin(a))),
        0.0014,
        0.0015,
        0.0014,
        tone(0xbb311b, 0.46 + 0.8 * r()),
        5,
      )
    }
    oval(b, eye, 0.0057, 0.0098, 0.0097, 0xd68930)
    oval(b, eye.clone().add(v(s * 0.004, 0, 0.0008)), 0.0032, 0.0058, 0.0056, 0x170f0b)
    oval(b, eye.clone().add(v(s * 0.007, 0.0026, 0.0021)), 0.0009, 0.0016, 0.0014, 0xfff5d9, 10)
    for (let j = 0; j < 125; j++) {
      const a = r() * tau,
        h = r() * 2 - 1,
        d = Math.sqrt(1 - h * h)
      strand(
        b,
        v(s * 0.058 * d * Math.abs(cos(a)), 0.067 * h, -0.067 * d * Math.abs(sin(a))),
        v(s * d, h, 0),
        v(0.15 * s, -0.73, -0.61),
        0.009 + r() * 0.016,
        0.0016,
        tone(0xd48926, 0.74 + 0.52 * r()),
      )
    }
    b.grid(34, 18, (u, t) => {
      const a = u * tau,
        d = 0.019 * Math.pow(sin(PI * (0.002 + 0.996 * t)), 0.42)
      return [
        v(
          s * (0.019 + d * cos(a) + 0.003 * cos(t * 8)),
          -0.019 - 0.095 * t,
          0.049 + 0.025 * sin(t * PI) ** 0.45 * sin(a) + 0.004 * t,
        ),
        tone(0xc72319, 0.69 + 0.22 * r() + 0.17 * sin(7 * a + t)),
      ]
    })
  }
  // The dark cutting edge belongs to the upper bill. Leave the animated lower mandible free.
  b.grid(32, 18, (u, t) => {
    const a = PI * u,
      d = 0.024 * (1 - t) ** 0.73
    return [
      v(
        d * cos(a),
        -0.004 + 0.009 * sin(t * PI) + 0.018 * sin(a) * (1 - t) - 0.008 * t * t,
        0.053 + 0.061 * t,
      ),
      mix(0xb97021, 0xf7ce70, t * 0.6 + 0.32 * sin(a)),
    ]
  })
  for (const s of sides) {
    b.tube(
      curve([
        v(s * 0.023, -0.006, 0.055),
        v(s * 0.016, -0.005, 0.078),
        v(s * 0.007, -0.006, 0.103),
        v(0, -0.012, 0.114),
      ]),
      0.00125,
      0x784124,
      5,
    )
    oval(b, v(s * 0.015, 0.012, 0.074), 0.0017, 0.0015, 0.005, 0x69411d, 10)
  }
  attach(head, b, 'crest', 0.48)
}
export function scutes(foot, id, small = false) {
  const b = new Relief(274 + id)
  for (let j = 0; j < (small ? 9 : 17); j++) {
    const y = 0.018 + j * (small ? 0.01 : 0.0062),
      R = 0.0098 + y * 0.037
    b.tube(
      arc(11, (t) => v(R * cos(t * PI), y - 0.002 * sin(PI * t), R * sin(t * PI))),
      0.0018,
      tone(j % 3 ? 0xc08432 : 0xe9b151, 0.74 + b.r() * 0.33),
      4,
    )
  }
  for (let j = -1; j <= 1; j++) {
    for (let k = 0; k < 5; k++) {
      const t = 0.22 + 0.144 * k
      b.oval(v(j * 0.033 * t, 0.011, 0.059 * t), 0.0052, 0.0037, 0.0031, 0xd49b49, 6)
    }
    b.tube(
      [v(j * 0.028, 0.009, 0.049), v(j * 0.032, 0.007, 0.058), v(j * 0.036, 0.002, 0.065)],
      [0.0038, 0.0026, 0.00036],
      0x886344,
      6,
    )
  }
  if (!small)
    b.tube(
      [v(0, 0.062, -0.009), v(0, 0.056, -0.028), v(0.001, 0.055, -0.042)],
      [0.007, 0.004, 0.0005],
      0x9c7032,
      8,
    )
  attach(foot, b, 'claw' + id, 0.67)
}
export function rooster(root) {
  const g = find(root, 'rooster'),
    neck = find(g, 'hackles'),
    tail = find(g, 'sickle-feathers')
  crown(find(neck, 'rooster-head'))
  const wings = new Relief(313),
    cape = new Relief(441),
    plumes = new Relief(709)
  for (const [i, s] of sides.entries()) {
    scutes(find(g, 'bird-foot', i), i)
    for (let j = 0; j < 10; j++) {
      const y = 0.322 - 0.013 * j
      feather(
        wings,
        [
          v(s * 0.105, y, 0.028),
          v(s * 0.143, y - 0.023, -0.072),
          v(s * 0.121, y - 0.055, -0.204 + j * 0.006),
        ],
        v(s, 0, 0),
        0.017,
        j > 5 ? 0x123638 : 0x853411,
      )
    }
    for (let row = 0; row < 4; row++)
      for (let j = 0; j < 8; j++) {
        const h = 0.358 - 0.017 * j - 0.005 * row,
          z = 0.081 - 0.039 * row,
          x = 0.109 + 0.031 * sin(0.36 * (j + 1))
        feather(
          wings,
          [
            v(s * (x - 0.014), h, z),
            v(s * (x + 0.009), h - 0.023, z - 0.043),
            v(s * (x + 0.013), h - 0.048, z - 0.083),
          ],
          v(s, 0, 0),
          0.016,
          tone([0xc65419, 0x9d3816, 0x943716, 0x612816][row], 0.79 + 0.38 * wings.r()),
        )
      }
    for (let j = 0; j < 8; j++) {
      const x = s * (0.011 + j * 0.01),
        h = 0.596 - j * 0.031,
        z = -0.36 + j * 0.01
      const pts = [
        v(x, 0.31, -0.105),
        v(x, 0.424 - 0.02 * j, -0.198),
        v(x * 1.35, h - 0.038, z + 0.097),
        v(x * 1.5, h, z),
        v(x * 1.55, h - 0.026, z - 0.085),
        v(x * 1.59, h - 0.12, z - 0.151),
      ]
      feather(
        plumes,
        pts.map((p) => p.sub(tail.position)),
        v(s, 0, 0),
        0.021,
        [0x143f46, 0x1a5350, 0x203745][j % 3],
        30,
      )
    }
  }
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 34; i++) {
      const a = (tau * (i + 0.37 * row)) / 34,
        x = sin(a),
        z = cos(a)
      const point = (d, h, k) => v(x * d, h, k + d * z)
      feather(
        cape,
        [
          point(0.043, 0.182, 0.031),
          point(0.077, 0.123, 0.026),
          point(0.099, 0.071, 0.01),
          point(0.114 + 0.006 * row, -0.062 + 0.071 * row + 0.017 * sin(a * 9), -0.008),
        ],
        v(x, 0, z),
        0.011 + cape.r() * 0.006,
        tone(i % 3 ? 0xe89c2b : 0xaf5818, 0.74 + 0.44 * cape.r()),
        17,
      )
    }
  for (let i = 0; i < 22; i++)
    for (let j = 0; j < 4; j++) {
      const a = (i * tau) / 22,
        x = sin(a),
        z = cos(a)
      const P = (h, d) => v(d * x, h, 0.012 + d * 1.31 * z)
      const h = 0.255 - 0.026 * j
      feather(
        wings,
        [P(h, 0.115), P(h - 0.025, 0.119 - j * 0.007), P(h - 0.063, 0.113 - j * 0.011)],
        v(x, 0, z),
        0.018,
        tone(0x292929, 0.62 + wings.r() * 0.58),
        10,
      )
    }
  attach(g, wings, 'flight', 0.52)
  attach(tail, plumes, 'sickles', 0.35)
  attach(neck, cape, 'hackle', 0.6)
}
