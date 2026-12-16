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
function gaze(eye, s) {
  const b = new Relief(235 + s)
  // Recessed tear line, radial amber iris, clear highlight, converging corners.
  b.grid(68, 10, (u, t) => {
    const a = u * tau,
      d = 0.0001 + t,
      h = sin(a),
      x = cos(a)
    return [
      v(0.0197 * d * x, 0.0147 * d * h + s * 0.002 * x * d, 0.006 + 0.0106 * Math.sqrt(1 - 0.97 * d * d)),
      t < 0.53 ? 0x110f0d : t > 0.88 ? 0x291c15 : tone(0x865029, 0.55 + b.r() * 0.62 - 0.25 * h),
    ]
  })
  for (const side of sides) {
    const path = arc(22, (t) =>
      v(
        (t - 0.5) * 0.047,
        side * (side === 1 ? 0.015 : 0.012) * sin(PI * t) + s * 0.004 * (t - 0.5),
        0.005 + 0.006 * sin(PI * t),
      ),
    )
    b.tube(
      path,
      path.map((_, j) => 0.0009 + 0.0016 * sin((j * PI) / 22)),
      0x352318,
      7,
    )
  }
  oval(b, v(-0.004, 0.006, 0.0173), 0.0021, 0.0016, 0.00095, 0xfff6dc, 10)
  oval(b, v(0.006, -0.004, 0.0162), 0.0012, 0.0006, 0.0005, 0xa98b69, 8)
  attach(eye, b, 'iris' + s, 0.19)
}
function muzzle(head) {
  const b = new Relief(455),
    r = b.r
  // Broad triangular nasal planum, depressed nostrils, central cleft.
  const surface = (a, t) => {
    const x = t * cos(a),
      y = t * sin(a)
    const pit = gauss((Math.abs(x) - 0.55) / 0.204) * gauss((y - 0.11) / 0.34)
    return [
      v(
        0.04 * x * (1 + 0.21 * y),
        -0.017 + 0.025 * y + 0.004 * x * x,
        0.198 + 0.028 * Math.sqrt(1 - 0.91 * t * t) - 0.004 * pit - 0.001 * gauss(x / 0.06),
      ),
      tone(0x302928, 0.68 + 0.54 * r() + 0.23 * y - 0.45 * pit),
    ]
  }
  b.grid(64, 24, (u, t) => surface(u * tau, 0.001 + 0.999 * t))
  for (let i = 0; i < 320; i++) {
    const [p] = surface(tau * r(), Math.sqrt(r()) * 0.96)
    b.oval(p, 0.00093, 0.00066, 0.00044, tone(0x3e3430, 0.5 + r() * 0.75), 4)
  }
  for (const s of sides) {
    oval(b, v(0.021 * s, -0.013, 0.222), 0.008, 0.0056, 0.0019, 0x110f10, 14)
    b.tube(
      curve([
        v(s * 0.012, -0.014, 0.223),
        v(s * 0.02, -0.007, 0.2238),
        v(s * 0.029, -0.01, 0.22),
        v(s * 0.034, -0.018, 0.216),
      ]),
      0.0016,
      0x403631,
      6,
    )
    b.tube(
      curve([
        v(0.043 * s, -0.06, 0.17),
        v(0.053 * s, -0.068, 0.136),
        v(0.065 * s, -0.068, 0.096),
        v(0.075 * s, -0.055, 0.073),
      ]),
      0.0025,
      0x4d3021,
      6,
    )
    for (let j = 0; j < 14; j++) {
      const y = -0.022 - r() * 0.029,
        z = 0.135 + 0.049 * r(),
        x = 0.056 - 0.35 * (z - 0.14)
      const start = v(s * x, y, z)
      b.oval(start, 0.0018, 0.0014, 0.0015, 0x735231, 6)
      const L = 0.033 + r() * 0.05
      b.tube(
        [
          start,
          start.clone().add(v(s * L * 0.44, 0.002, 0.016)),
          start.clone().add(v(s * L, -r() * 0.025, 0.014 + r() * 0.024)),
        ],
        [0.00056, 0.00042, 0.00005],
        j % 3 ? 0xe9d0a2 : 0x493523,
        4,
      )
    }
  }
  b.line(
    (x, y, z) => v(x, y, z),
    0x1e1917,
    0.0008,
    [0, -0.009, 0.225],
    [0, -0.024, 0.225],
    [0, -0.038, 0.217],
  )
  attach(head, b, 'muzzle', 0.41)
  const lip = new Relief(67)
  lip.grid(22, 19, (u, t) => {
    const x = u * 2 - 1,
      z = 0.105 + 0.077 * t,
      w = 0.0315 * Math.sqrt(1 - 0.99 * t * t)
    return [
      v(w * x, 0.009 + 0.012 * Math.sqrt(1 - x * x) - 0.005 * gauss(x * 10) - 0.013 * t ** 3, z),
      mix(0xa03f43, 0xe78b85, 0.25 + t * 0.57 - 0.25 * x * x),
    ]
  })
  for (const s of sides)
    lip.tube(
      curve([
        v(s * 0.049, 0, 0.043),
        v(s * 0.054, 0.004, 0.078),
        v(s * 0.038, 0.006, 0.121),
        v(s * 0.02, 0.006, 0.14),
      ]),
      0.003,
      0x44281c,
      6,
    )
  attach(find(head, 'pant'), lip, 'lower-lip', 0.37)
}
export function dog(root) {
  const dog = find(root, 'dog'),
    head = find(dog, 'dog-head'),
    coat = new Relief(144),
    fur = new Relief(545),
    paws = new Relief(563)
  const honey = 0xba762f,
    cream = 0xefe0be
  groom(fur, find(head, 'dog-profile'), 13400, (p, n) => {
    const a = Math.abs(p.x),
      brow = gauss((p.y - 0.036) / 0.027) * gauss((a - 0.061) / 0.036) * gauss((p.z - 0.093) / 0.042)
    if (brow > 0.57 || p.z > 0.192) return
    const blaze = clamp((p.z - 0.102 - p.y * 0.69) * 16)
    const c = mix(mix(0xcc883e, 0x86512a, clamp(p.y * 4 + 0.1)), cream, blaze)
    return [v(p.x * 8, -0.3 - p.y * 4, -1), p.z > 0.1 ? 0.006 : 0.014, 0.00066, tone(c, 1 - brow * 0.84)]
  })
  attach(head, fur, 'cheeks')
  muzzle(head)
  groom(coat, find(dog, 'dog-chest'), 17900, (p, n) => {
    const bib = clamp((n.z - 0.47 + 0.14 * cos(p.y * 36) + 0.06 * sin(p.x * 115)) * 3)
    return [
      v(0.5 * n.x, -1, -0.26),
      0.017 + 0.008 * bib,
      0.0012,
      mix(mix(0x925327, honey, 0.68 + 0.25 * n.z), cream, bib),
    ]
  })
  attach(dog, coat, 'bib')
  for (const [i, s] of sides.entries()) {
    gaze(find(head, 'dog-eye', i), s)
    const e = find(head, 'dog-ear', i),
      b = new Relief(481 + i)
    groom(b, find(e, 'ear-fold'), 1440, (p, n) => {
      if (n.z < 0) n.negate()
      return [
        v(-s * 0.27, 0.87, 0.31),
        0.009,
        0.00062,
        mix(0x8c4b2f, 0xf3ca80, Math.abs(p.x) / 0.047 + (0.3 * p.y) / 0.12),
      ]
    })
    attach(e, b, 'ear' + i)
    for (const key of ['foreleg', 'haunch']) {
      const o = find(dog, key, i),
        h = new Relief(832 + i)
      groom(h, o, 2700, (p, n) => [
        v(n.x * 0.22, -1, -0.33),
        key === 'haunch' ? 0.013 : 0.009,
        0.00084,
        key === 'foreleg' ? mix(cream, honey, clamp((p.y - 0.074) * 13)) : 0xb67235,
      ])
      attach(o, h, key + i)
    }
    for (let j = -1; j <= 1; j++) {
      const x = s * 0.073 + j * 0.023,
        z = 0.282 - 0.012 * Math.abs(j)
      paws.tube(
        [v(x, 0.023, z - 0.009), v(x, 0.019, z + 0.001), v(x, 0.012, z + 0.008)],
        [0.0045, 0.0034, 0.0007],
        0x866d53,
        7,
      )
      for (let k = 0; k < 78; k++) {
        const a = tau * paws.r(),
          d = 0.014 * paws.r()
        strand(
          paws,
          v(x + d * cos(a), 0.037 - d * 0.27, z - 0.024 + d * sin(a)),
          v(0, 1, 0),
          v(0.09, 0.18, 0.99),
          0.011,
          0.00075,
          tone(cream, 0.77 + paws.r() * 0.32),
        )
      }
    }
  }
  attach(dog, paws, 'paws')
  const tail = find(dog, 'wag'),
    brush = new Relief(567)
  groom(brush, find(tail, 'tail-coat'), 5000, (p, n) => {
    const f = clamp((p.y - 0.1) * 5)
    return [
      v(0.1, -(p.z + 0.116) * 8, (p.y - 0.14) * 8),
      0.021,
      0.0011,
      mix(0xc57b33, cream, clamp((p.z + 0.17) * 10) * f),
      0.47,
    ]
  })
  attach(tail, brush, 'brush')
}
