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
function disc(head, id) {
  const b = new Relief(983 + id),
    r = b.r
  // The aperture deepens before the nostril. A rolled lip catches skylight above it.
  function patch(u, t) {
    const a = tau * u,
      x = t * cos(a),
      y = t * sin(a)
    const d = Math.hypot((Math.abs(x) - 0.39) * 4.95, (y - 0.01) * 2.55)
    const ridge = gauss((d - 1.01) / 0.21)
    const z = 0.36 + 0.025 * Math.sqrt(1 - t * t) + 0.003 * ridge - 0.014 * gauss(d / 0.78)
    const c = mix(0xbf897c, 0x472825, clamp((1 - d) * 4))
    return [
      v(x * 0.086 * (1 - 0.07 * y), -0.036 + 0.0665 * y + 0.005 * x * x, z),
      tone(c, 0.83 + 0.25 * r() + 0.085 * y - 0.11 * t * t),
    ]
  }
  b.grid(84, 32, (u, t) => patch(u, 0.0002 + t * 0.9998))
  for (let j = 0; j < 245; j++) {
    const u = r(),
      t = 0.24 + 0.72 * r(),
      [p, c] = patch(u, t)
    if (p.z < 0.379) continue
    b.oval(p, 0.0013, 0.0011, 0.00063, tone(c, 0.44 + r() * 0.43), 5)
  }
  for (const s of sides) {
    b.tube(
      arc(19, (t) =>
        v(
          s * (0.033 + 0.016 * cos(t * PI)),
          0.002 + 0.012 * sin(t * PI) - 0.015,
          0.385 - 0.004 * cos(PI * t),
        ),
      ),
      0.0013,
      0xc89484,
      5,
    )
    for (let j = 0; j < 40; j++) {
      const y = r() * 0.085 - 0.081,
        x = 0.078 - 0.022 * gauss((y + 0.082) / 0.019)
      strand(
        b,
        v(s * x, y, 0.32 + r() * 0.03),
        v(s, 0, 0),
        v(s * 0.49, -0.45, 0.64),
        0.012 + r() * 0.016,
        0.00058,
        0xb9aa94,
      )
    }
    b.tube(
      curve([
        v(s * 0.059, -0.078, 0.36),
        v(s * 0.077, -0.073, 0.331),
        v(s * 0.088, -0.081, 0.292),
        v(s * 0.097, -0.087, 0.266),
      ]),
      0.0033,
      0x5b403d,
      6,
    )
  }
  b.line(v, 0x86534e, 0.0013, [0, 0.023, 0.369], [0, 0.002, 0.38], [0, -0.031, 0.385], [0, -0.047, 0.385])
  attach(head, b, 'nose' + id, 0.39)
}
function legs(g, id) {
  const b = new Relief(551 + id),
    r = b.r
  for (const s of sides)
    for (const end of sides) {
      const x = s * 0.144,
        z = end * 0.285
      for (const j of sides) {
        const X = x + 0.034 * j,
          Z = z + (id ? 0.131 : 0.025)
        // Narrow cloven horn wall, raised at the heel and abraded at the tip.
        b.grid(28, 6, (u, t) => {
          const a = u * tau,
            f = 0.66 + 0.34 * sin(t * 2.23 + 0.54)
          return [
            v(
              X + f * 0.032 * cos(a) + j * 0.009 * sin(a),
              0.019 + 0.077 * t + 0.004 * sin(a),
              Z + f * 0.079 * sin(a),
            ),
            tone(t < 0.17 ? 0x8c6947 : 0x453732, 0.7 + r() * 0.47 + 0.17 * cos(a * 13)),
          ]
        })
      }
      for (let j = 0; j < 124; j++) {
        const a = tau * r(),
          q = r() * 1.27 - 1.07,
          y = (id ? 0.097 : 0.182) + (id ? 0.065 : 0.168) * sin(q)
        if (y < 0.047) continue
        const P = v(x + 0.072 * cos(a) * cos(q), y, z + (id ? 0.154 : 0.079) * sin(a) * cos(q))
        const d = 0.001 + r() ** 3 * 0.008
        b.oval(P, d, d * (0.84 + r()), d * 0.78, tone(j % 6 ? 0x705033 : 0x37241e, 0.51 + r() * 0.68), 5)
      }
    }
  attach(g, b, 'hoof' + id, 0.82)
}
export function pigs(root) {
  for (const [id, suffix] of ['eat', 'lie'].entries()) {
    const g = find(root, 'pig-' + suffix),
      back = find(g, 'pig-back'),
      head = find(g, 'snout-' + suffix)
    const coat = new Relief(740 + id),
      face = new Relief(102 + id)
    groom(coat, back, 10300, (p, n) => {
      const crest = gauss(p.x / 0.095) * clamp(n.y)
      const c = mix(0x312c2b, 0x524b44, 0.33 * crest + 0.2 * (1 - n.y))
      return [v(0.4 * n.x, -0.54, -1), 0.015 + 0.021 * crest, 0.00077, c, 0.27]
    })
    attach(back, coat, 'bristle' + id)
    groom(face, find(head, 'pig-face'), 4900, (p, n) => [
      v(p.x * 4, -0.48, -1),
      p.z > 0.25 ? 0.005 : 0.012,
      0.00063,
      mix(0x413937, 0x926e60, clamp((p.z - 0.236) * 5)),
      0.28,
    ])
    for (const [j, s] of sides.entries()) {
      const e = find(head, 'floppy-ear', j),
        fold = find(e, 'ear-fold'),
        A = fold.geometry.attributes.position
      const b = new Relief(65 + j + id)
      for (const side of sides) {
        const pts = arc(18, (t) =>
          v().fromBufferAttribute(A, Math.round(t * 18) * 17 + (side === 1 ? 16 : 0)),
        )
        b.tube(
          pts,
          pts.map((p, k) => 0.0028 + 0.0035 * sin((PI * k) / 18)),
          (k) => tone(0x825f56, 0.56 + 0.27 * sin(k * 0.28)),
          7,
        )
      }
      for (let k = 0; k < 10; k++) {
        const u = 3 + Math.floor(b.r() * 11)
        const pts = arc(11, (t) => {
          const p = v().fromBufferAttribute(A, (2 + Math.round(t * 11)) * 17 + u)
          p.z += 0.0007
          return p
        })
        b.tube(pts, 0.00087, k % 2 ? 0x644b46 : 0x362928, 4)
      }
      attach(e, b, 'lobe' + id + j)
      const eyelid = arc(14, (t) =>
        v(s * (0.127 + 0.016 * sin(t * PI)), 0.024 + 0.009 * sin(PI * t), 0.151 + 0.035 * t),
      )
      face.tube(eyelid, 0.0031, 0x362d28, 6)
      oval(face, v(s * 0.138, 0.026, 0.168), 0.002, 0.0017, 0.0018, 0xcab49a, 8)
    }
    attach(head, face, 'jowl' + id)
    disc(head, id)
    legs(g, id)
    const tail = find(g, 'curled-tail'),
      tuft = new Relief(362 + id)
    for (let j = 0; j < 84; j++) {
      const a = (22 * tau) / 13,
        r = tuft.r
      strand(
        tuft,
        v(0.044 * sin(a), 0.044 * (1 - cos(a)), -0.132),
        v(0, 1, 0),
        v(-0.3 + r() * 0.77, -0.54 + r() * 0.37, -0.8),
        0.013 + r() * 0.032,
        0.00092,
        tone(0x40332e, 0.64 + r()),
      )
    }
    attach(tail, tuft, 'tuft' + id)
  }
  const meal = new Relief(1913),
    r = meal.r
  for (let i = 0; i < 600; i++) {
    const x = (r() - 0.5) * 0.231,
      z = (r() - 0.5) * 0.583
    const h = 0.13 + 0.003 * r() + 0.009 * gauss((z + 0.15) / 0.076)
    meal.oval(
      v(x, h, z),
      0.002 + r() * 0.004,
      0.0015 + r() * 0.004,
      0.005,
      tone([0xc39b55, 0x948053, 0x885b32, 0xb89054][i % 4], 0.53 + 0.62 * r()),
      5,
    )
  }
  attach(find(root, 'trough'), meal, 'bran', 0.56)
}
