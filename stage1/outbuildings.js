import { KITCHEN as K, GATE, DETAIL, MODEL, EARTH_WALLS } from '../src/layout.js'
import { Relief, front, tone, v, PI, sin, cos, gauss, abs, min, max, clamp } from './relief.js'
import { joinery } from './north.js'

// Shallow forks split out of the wider rammed-earth fissures.
function check(b, F, u, y, d, span, c, radius = 0.0025) {
  const r = b.r
  for (let i = 0; i < 10; i++) {
    const x = u + (r() - 0.47) * span * 0.129,
      h = y - span * (0.06 + r() * 0.066)
    b.line(F, c, [radius * (1 - i * 0.08), radius * (0.93 - i * 0.08)], [u, y, d], [x, h, d])
    if (i === 3 || i === 6)
      b.line(
        F,
        c,
        [radius * 0.6, 0.00055],
        [x, h, d],
        [x + (i === 3 ? 1 : -1) * span * 0.085, h - span * 0.068],
      )
    u = x
    y = h
  }
}
function kitchen(s) {
  const a = new Relief(401),
    roof = new Relief(12),
    iron = new Relief(35),
    film = new Relief(22),
    r = a.r
  const F = front(K.rect.x1, 0, 0, PI / 2)
  for (const o of [K.door, ...K.windows])
    joinery(front(-4.5, K.floor + (o.sill || 0), o.z, PI / 2), o, true, a, iron, film)
  // Exposed lime and straw plaster. Torn lips have thickness and a shaded return.
  for (const [u, h, len, depth] of [
    [1.35, 1.84, 0.63, 0.102],
    [-0.19, 1.58, 0.49, 0.094],
    [-2.96, 0.866, 0.79, 0.12],
  ]) {
    const n = Math.floor(len * 76)
    const lips = Array.from(
      { length: n + 1 },
      (_, j) => h + depth * (0.26 * sin((11 * j) / n) + 0.23 * cos((42 * j) / n) + 0.33 * r() - 0.54),
    )
    a.grid(n, 4, (t, q, i, j) => {
      const x = u + t * len,
        y = lips[i] * (1 - q) + (h + 0.061) * q
      return [
        F(x, y, [0.01, 0.024, 0.025, 0.023, 0.013][j] + 0.001 * r()),
        tone(0xb9a38a, (0.86 + 0.25 * r()) * [0.46, 0.7, 1.05, 1, 0.98][j]),
        x,
        y,
      ]
    })
    for (let i = 0; i < n * 2; i++) {
      const x = u + r() * len
      a.spot(
        F,
        x,
        h + 0.011 + r() * 0.04,
        0.025,
        0.001 + 0.006 * r(),
        0.001 + 0.003 * r(),
        r() < 0.45 ? 0x91816e : 0xdac4a5,
        5,
      )
    }
  }
  for (const [x, h, l] of [
    [-0.63, 2.135, 0.31],
    [1.59, 2.14, 0.62],
    [-2.73, 1.65, 0.48],
    [-0.021, 1.993, 0.24],
    [-0.43, 0.96, 0.42],
  ])
    check(a, F, x, h, 0.021, l, 0x665443)
  for (let i = 0; i < 730; i++) {
    const x = r() * 4.95 - 2.98
    if (x > 0.32 && x < 1.28) continue
    const y = 0.015 + 0.22 * r() ** 2
    a.spot(F, x, y, 0.01, 0.001 + 0.009 * r(), 0.001 + 0.005 * r(), r() < 0.36 ? 0xceb48e : 0x745642, 5)
  }
  // Break the slab silhouette with a projecting drip and patches of damp moss.
  for (const [E, l] of [
    [front(-4.37, 0, 0.5, PI / 2), 5.26],
    [front(-6, 0, 3.13), 3.26],
    [front(-6, 0, -2.13, PI), 3.26],
    [front(-7.63, 0, 0.5, -PI / 2), 5.26],
  ]) {
    roof.grid(Math.round(l * 50), 8, (u, t) => {
      const x = (u - 0.5) * l
      const f = 0.67 + 0.26 * r() + 0.14 * sin(11 * x + t) + 0.24 * t
      return [
        E(
          x,
          2.153 + t * 0.145 + 0.003 * cos(x * 26),
          0.008 + 0.003 * r() + 0.006 * gauss((t - 0.78) / 0.24),
        ),
        tone(0x85755f, f),
        x,
        t * 0.14,
      ]
    })
    for (let i = 0; i < 500; i++) {
      const x = (r() - 0.5) * l
      if (sin(9 * x) + cos(15 * x) < 0.2) continue
      roof.spot(
        E,
        x,
        2.285 - 0.034 * r(),
        0.018,
        0.004 + 0.018 * r(),
        0.002 + 0.008 * r(),
        r() < 0.4 ? 0x776939 : 0x575334,
      )
    }
    roof.block(E, 0, 2.17, 0.021, l, 0.016, 0.029, 0x534a39)
  }
  const { x, z, size } = K.chimney
  for (let i = 0; i < 4; i++) {
    const C = front(x, 0, z, (i * PI) / 2)
    for (let row = 0; row < 13; row++) {
      const ends = row % 2 ? [-0.25, -0.125, 0.125, 0.25] : [-0.25, 0, 0.25]
      for (let j = 1; j < ends.length; j++) {
        const w = ends[j] - ends[j - 1],
          u = (ends[j] + ends[j - 1]) / 2
        roof.block(
          C,
          u,
          2.337 + row * 0.073,
          0.258,
          w - 0.007,
          0.068,
          0.014,
          tone(0xb17961, (0.83 + r() * 0.37) * (1 - 0.73 * (row / 13) ** 3)),
        )
      }
    }
    roof.block(C, 0, 3.369, 0.288, 0.576, 0.07, 0.11, 0x443930)
    for (let j = 0; j < 2; j++)
      roof.block(C, (j - 0.5) * 0.258, 3.408, 0.267, 0.253, 0.027, 0.091, tone(0x43342a, 0.8 + 0.4 * r()))
    for (let j = 0; j < 55; j++)
      roof.spot(C, r() * 0.51 - 0.255, 3.38 - 0.041 * r(), 0.289, r() * 0.013, r() * 0.016, 0x282320)
  }
  a.flush(s, 'kitchen-finish')
  iron.flush(s, 'kitchen-iron', { roughness: 0.62, metalness: 0.45 })
  film.flush(s, 'kitchen-film', { roughness: 0.79, transparent: true, opacity: 0.38, depthWrite: false })
  roof.flush(s, 'kitchen-coping')
}
function gate(s) {
  const b = new Relief(512),
    r = b.r
  const L = (GATE.z1 - GATE.z0) * 0.5
  for (const dir of [-1, 1]) {
    const F = front(GATE.x, 0, dir === 1 ? GATE.z0 : GATE.z1, PI / 2 + dir * MODEL.gateLeaf.angle)
    for (const side of [1, -1]) {
      const S = (x, y, d) => F(-dir * x, y, side * d)
      for (const h of [0.19, 0.96, 1.14, 1.83]) {
        b.block(S, 0.108, h, 0.047, 0.22, 0.081, 0.019, 0x463129)
        for (const x of [0.033, 0.155, 0.202]) b.dome(S, x, h, 0.048, 0.009, 0xa97546)
      }
      for (let i = 0; i <= 7; i++) {
        const x = 0.013 + ((L - 0.026) * i) / 7
        for (const y of [1.14, 1.83]) {
          b.dome(S, x, y, 0.042, 0.009, 0x9b6137)
          b.block(S, x, y + 0.035, 0.026, 0.041, 0.023, 0.023, 0x374a40)
        }
      }
      b.block(S, L * 0.47, 0.052, 0.019, L * 0.94, 0.076, 0.018, 0x3b4741)
      for (let i = 0; i < 440; i++) {
        const x = r() * (L - 0.016),
          y = 0.018 + 1.096 * r() ** 2
        if (sin(x * 27 + cos(y * 35)) + cos(26 * y) < 0.72 && y > 0.145) continue
        b.spot(
          S,
          x,
          y,
          y < 0.09 ? 0.021 : 0.016,
          0.005 + 0.019 * r(),
          0.004 + 0.014 * r(),
          r() < 0.4 ? 0x954827 : 0x653b28,
        )
      }
      for (let j = 0; j < 9; j++) b.dome(S, ((j + 0.5) * L) / 9, 0.05, 0.022, 0.008, 0x78543c)
    }
    for (const h of [0.25, 1.55]) {
      b.line(F, 0x382820, 0.026, [0, h - 0.13, 0], [0, h + 0.13, 0])
      for (const y of [h - 0.105, h + 0.105]) {
        b.line(F, 0x785138, 0.037, [0, y - 0.021, 0], [0, y + 0.021, 0])
        b.tube(
          [F(0, y, 0), v(GATE.x, y, (dir === 1 ? GATE.z0 : GATE.z1) - dir * 0.14)],
          0.02,
          0x483429,
          9,
        )
      }
    }
  }
  b.flush(s, 'gate-hardware', { roughness: 0.76, metalness: 0.31 })
}
function walls(s) {
  for (const { id, rect: q } of EARTH_WALLS) {
    const b = new Relief(100 + id.length),
      r = b.r
    const east = id === 'east',
      south = id === 'south'
    const F = south
      ? front(0, 0, 8.6, PI)
      : front(east ? q.x0 : q.x1, 0, (q.z1 + q.z0) / 2, east ? -PI / 2 : PI / 2)
    const l = south ? 15 : q.z1 - q.z0
    for (let i = 0; i < l * 2; i++) {
      const x = (r() - 0.5) * (l - 0.22)
      const h = 0.19 + r() ** 2 * 0.95
      const pts = Array.from({ length: 17 }, (_, i) => x + 0.02 * sin(i * 0.42 + x * 7) + 0.014 * r())
      b.grid(6, 16, (u, t, j, k) => {
        const w = (0.023 + 0.026 * r()) * (1.2 - t * 0.76)
        const f = sin(u * PI)
        return [
          F(pts[k] + (u - 0.5) * w * 2, 2.185 - t * h, 0.011 + 0.015 * f + 0.004 * r()),
          tone(0xc08852, 0.92 + 0.04 * cos(u * PI * 2) + 0.33 * r() + t * 0.24),
        ]
      })
      if (i % 2 === 0) check(b, F, x, 2.195, 0.023, h * 0.5, 0x88623e, 0.0015)
    }
    b.flush(s, 'wall-' + id + '-runnels')
  }
}
function small(s) {
  const b = new Relief(803),
    r = b.r
  // Set grout strips just proud of the original hand-painted 11 × 8 mural.
  const W = front(-3.45, 0, 6.5, -PI / 2)
  for (let i = 0; i <= 11; i++)
    b.block(W, (i - 5.5) * 0.2, 1.24, 0.032, 0.003, 1.601, 0.004, 0xd6cdb7, 0.0006)
  for (let i = 0; i <= 8; i++) b.block(W, 0, 0.44 + i * 0.2, 0.032, 2.2, 0.003, 0.004, 0xd6cdb7, 0.0006)
  for (const side of [-1, 1]) {
    b.block(W, 1.128 * side, 1.24, 0.036, 0.037, 1.68, 0.041, 0xb1a690)
    b.block(W, 0, 1.24 + 0.82 * side, 0.036, 2.218, 0.04, 0.039, 0xbeb39b)
  }
  for (let i = 0; i < 106; i++)
    b.spot(W, (r() - 0.5) * 2.55, 2.32 + r() * 0.076, 0.072, r() * 0.014, r() * 0.006, 0x7f7666)
  b.flush(s, 'screen-grout')
  const a = new Relief(15),
    A = front(1.5, 0.45, -4)
  for (const side of [-1, 1]) {
    a.block(A, 0.278 * side, 0.664, 0.231, 0.058, 0.588, 0.019, 0x9c8167)
    for (const y of [0.4, 0.95]) a.block(A, side * 0.278, y, 0.247, 0.084, 0.031, 0.068, 0x80664c)
  }
  a.block(A, 0, 0.336, 0.346, 0.683, 0.019, 0.045, 0x80674d)
  a.block(A, 0, 0.997, 0.346, 0.684, 0.021, 0.032, 0x625040)
  for (let i = 0; i < 125; i++) {
    const t = r() * PI * 2,
      w = 0.061 * Math.sqrt(r())
    a.oval(
      A(w * cos(t), 0.496 + 0.003 * r(), 0.246 + w * sin(t)),
      0.002,
      0.002,
      0.003,
      i % 4 ? 0x8c7964 : 0x413933,
      4,
    )
  }
  for (let j = 0; j <= 10; j++) {
    const u = (j - 5) * 0.07
    a.line(A, 0x393733, 0.004, [u - 0.018, 1.023, 0.36], [u, 1.042, 0.366], [u + 0.018, 1.023, 0.36])
  }
  a.flush(s, 'north-shrine')
  const p = new Relief(303),
    T = front(5.1, 0, 4.15, -PI / 2)
  // Wicket crosspieces, hinge straps and nail heads face into the yard.
  for (const h of [0.22, 0.78]) {
    p.block(T, 0, h, -0.093, 0.707, 0.069, 0.042, 0x815335)
    p.block(T, -0.289, h, -0.089, 0.153, 0.043, 0.009, 0x4e3e2d)
    for (let j = 0; j < 6; j++) p.dome(T, ((j - 2.5) * 0.7) / 6, h, -0.087, 0.009, 0x68503b)
    p.line(T, 0x493227, 0.013, [-0.353, h - 0.069, -0.096], [-0.353, h + 0.069, -0.096])
  }
  p.line(T, 0x77543c, 0.019, [-0.317, 0.244, -0.109], [0.31, 0.757, -0.109])
  p.block(T, 0.295, 0.69, -0.065, 0.156, 0.027, 0.044, 0x624f3b)
  p.flush(s, 'pigpen-latch')
  const q = new Relief(612),
    U = front(5.1, 0, 6.3, -PI / 2)
  for (const [lo, hi] of [
    [-0.7, -0.35],
    [0.35, 2.3],
  ]) {
    const n = Math.ceil((hi - lo) / 0.123)
    for (let j = 0; j < n; j++) {
      q.block(
        U,
        lo + ((hi - lo) * (j + 0.5)) / n,
        1.276,
        0.013,
        (hi - lo) / n - 0.005,
        0.064,
        0.262,
        tone(0xb78873, 0.73 + 0.44 * r()),
      )
      q.grid(3, 5, (u, t) => [
        U(lo + ((hi - lo) * (j + u)) / n + 0.003 * (1 - 2 * u), 1.309 + 0.0008 * r(), 0.012 - 0.258 * t),
        tone(0xb28069, 0.84 + 0.28 * r()),
      ])
    }
  }
  for (const side of [-1, 1]) {
    const R = front(5.22, 0, 6.3 + side * 0.35, side === 1 ? PI : 0)
    for (let i = 0; i < 17; i++)
      q.block(R, 0, 0.038 + 0.075 * i, 0.006, 0.237, 0.069, 0.015, tone(0xc08a74, 0.74 + 0.39 * r()))
  }
  q.flush(s, 'toilet-brick')
}
export function outbuildings(s) {
  kitchen(s)
  gate(s)
  walls(s)
  small(s)
}
