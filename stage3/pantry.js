import {
  front,
  Relief,
  tau,
  v,
  sin,
  cos,
  tone,
  loop,
  mix,
  PI,
  gauss,
  sides,
  floor,
  finish,
  board,
  screw,
  turn,
} from './workshop.js'
import { random } from '../stage1/relief.js'
// Repeat the original stacking sequence, splitting along the grain instead of using cuboids.
function logs(b, ends) {
  const r = random(4311)
  for (let i = 0; i < 26; i++) {
    const x = ((i % 6) - 2.5) * 0.112 + 0.015 * r() - 6.84,
      y = 0.111 + Math.floor(i / 6) * 0.105,
      z = 2.345 + r() * 0.07,
      F = front(x, y, z, 0.16 * (r() - 0.5)),
      theta = 0.36 * r(),
      lean = 0.02 - 0.09 * r(),
      len = 0.45 + r() * 0.143
    const shape = [
      [-0.049, -0.039],
      [0.035, -0.047],
      [0.052, -0.023],
      [0.048, 0.012],
      [0.033, 0.038],
      [0.005, 0.051],
      [-0.038, 0.04],
      [-0.051, 0.018],
    ]
    const p = (j, d, t = 1) => {
      const [u, h] = shape[j % 8]
      return F((u * cos(theta) - h * sin(theta)) * t, (u * sin(theta) + h * cos(theta)) * t - d * lean, d)
    }
    for (let j = 0; j < 8; j++) {
      b.grid(4, 5, (u, h) => [
        p(j, (h - 0.5) * len).lerp(p(j + 1, (h - 0.5) * len), u),
        tone(j === 0 || j >= 6 ? 0xb78852 : 0x533923, 0.64 + b.r() * 0.68),
        u * 0.18,
        h,
      ])
      for (const s of sides)
        ends.grid(1, 6, (u, t) => [
          p(j + u, (s * len) / 2, 0.001 + t * 0.999),
          tone(0xc19054, 0.76 + 0.16 * sin(t * 24) + b.r() * 0.19),
        ])
    }
    for (let k = 1; k < 5; k++)
      ends.tube(
        Array.from({ length: 9 }, (_, j) => p(j, -len / 2 - 0.0004, k * 0.183)),
        0.0007,
        0x865630,
        4,
      )
    for (let k = 0; k < 3; k++) {
      const j = Math.floor(b.r() * 8)
      ends.tube(
        [p(j, -len / 2 - 0.001, 0.98), p(j, -len / 2 - 0.001, 0.72), p(j + 1, -len / 2 - 0.001, 0.18)],
        [0.0018, 0.001, 0.0001],
        0x3b2418,
        4,
      )
    }
  }
}
export function rims(m, P, R, color) {
  loop(m, P, R, 0.0036, color, 56)
  for (let i = 0; i < 18; i++) {
    const a = m.r() * tau
    m.oval(
      P.clone().add(v(R * cos(a), 0.002, R * sin(a))),
      0.002 + m.r() * 0.005,
      0.0024,
      0.003,
      i % 2 ? 0x714232 : 0x312c27,
      5,
    )
  }
}
export function pantry(g) {
  const w = new Relief(1943),
    b = new Relief(202),
    m = new Relief(572),
    clay = new Relief(681),
    cloth = new Relief(371),
    coal = new Relief(444),
    r = b.r
  logs(b, w)
  const S = front(-4.96, 0.05, 1.45, -PI / 2)
  for (const h of [0.197, 0.78]) {
    board(w, S, 0, h - 0.044, 0.179, 0.89, 0.052, 0x85512b)
    board(w, S, 0, h - 0.013, 0.204, 1, 0.026, 0xb78b59)
    for (const x of [-0.47, 0.47]) screw(m, S, x, h - 0.044, 0.203, 0.007)
  }
  for (const x of [-0.469, 0.469]) {
    w.block(S, x, 0.39, 0.199, 0.042, 0.775, 0.007, 0x87542f)
    for (const y of [0.167, 0.74]) screw(m, S, x, y, 0.201)
  }
  const stool = front(-5.42, 0.05, -0.95)
  board(w, stool, 0, 0.232, 0.149, 0.209, 0.034, 0x91673f)
  for (const s of sides) screw(m, stool, s * 0.048, 0.232, 0.15)
  for (const [x, h, z, R] of [
    [-0.305, 0.78, 0.004, 0.177],
    [0.208, 0.197, 0.03, 0.083],
    [0.095, 0.78, 0.092, 0.05],
  ]) {
    const y = h + (R === 0.05 ? 0.107 : 0.55 * R)
    rims(m, S(x, y + 0.004, z), R + 0.001, 0x273f69)
    for (const dh of [0.013, 0.017])
      loop(m, S(x, y - dh, z), R * (R === 0.05 ? 1 : 0.94), 0.00145, 0x285680)
  }
  for (const h of [0.025, 0.041, 0.181, 0.208])
    loop(m, S(-0.227, 0.197 + h, 0), h < 0.05 ? 0.14 : 0.147, 0.0021, 0x9e9685)
  for (const h of [0.038, 0.045, 0.264, 0.272])
    loop(m, S(0.025, 0.78 + h, -0.078), 0.074, 0.0017, 0xc89e52)
  // Salt-glazed crocks and cloth covers with a gathered hem and twisted hemp tie.
  for (const [F, R] of [
    [front(-5.25, 0.05, -1.5), 0.202],
    [front(-4.934, 0.83, 1.787, -PI / 2), 0.127],
  ]) {
    const profile = [
      [0.63, 0.015, 0x835233],
      [0.78, 0.092, 0x583424],
      [0.974, 0.815, 0x593325],
      [0.994, 1.05, 0x452416],
      [1.006, 1.14, 0x251c18],
      [1.02, 1.55, 0x332623],
      [0.94, 1.94, 0x221c17],
      [0.77, 2.08, 0x684329],
    ]
    turn(
      clay,
      F,
      profile.map(([x, y, c]) => [x * R, y * R, c]),
      60,
      0.006,
    )
    for (const h of [1.25, 1.32, 1.65]) loop(clay, F(0, h * R), R * 1.014, 0.0022, 0x513222, 64)
    const pleat = (a, t) => {
      const fold = sin(13 * a) + 0.45 * sin(23 * a)
      const d = (Math.min(1, t * 1.72) * 0.846 + Math.max(0, t - 0.68) * (0.98 + 0.14 * fold)) * R
      const y = (2.425 - t * 0.115 - Math.max(t - 0.57, 0) * (1.26 + 0.09 * fold + 0.13 * cos(a * 4))) * R
      return F(d * cos(a), y, d * sin(a))
    }
    cloth.grid(108, 24, (u, t) => [
      pleat(u * tau, 0.0004 + t),
      tone(t > 0.94 ? 0x886333 : 0xc5ae88, 0.96 + 0.055 * sin(13 * u * tau)),
      u * 4,
      t * 1.8,
    ])
    for (const s of sides)
      cloth.tube(
        Array.from({ length: 193 }, (_, j) => {
          const a = (j * tau) / 192,
            d = R * (0.865 + 0.012 * s * sin(30 * a))
          return F(d * cos(a), R * (2.196 + 0.013 * s * cos(30 * a)), d * sin(a))
        }),
        R * 0.016,
        0x765328,
        5,
      )
  }
  // Leave all 120 flues intact. Add chipped cylindrical surfaces and loose fines.
  for (const [x, z, n] of [
    [-5.7, -1.6, 5],
    [-5.872, -1.573, 3],
    [-5.768, -1.433, 2],
  ]) {
    for (let j = 0; j < n; j++) {
      const F = front(x, 0.052 + 0.118 * j, z)
      coal.grid(43, 8, (u, t) => {
        const a = tau * u,
          d = 0.0793 + 0.002 * r()
        return [F(d * cos(a), t * 0.114, d * sin(a)), tone(0x332f2c, 0.52 + r() * 0.72), u, t]
      })
      for (let k = 0; k < 46; k++) {
        const a = r() * tau,
          d = 0.077 + r() * 0.003
        coal.oval(F(d * cos(a), 0.114, d * sin(a)), 0.0028, 0.0019, 0.0031, 0x292420, 4)
      }
    }
    for (let j = 0; j < 48; j++) {
      const a = r() * tau,
        d = 0.086 + r() * 0.104
      coal.oval(
        v(x + d * cos(a), 0.053, z + d * sin(a)),
        0.001 + r() * 0.006,
        0.001 + r() * 0.004,
        0.004,
        0x332b24,
        4,
      )
    }
  }
  // Corn silk, small torn husks and the seam along the flour sack.
  for (let j = 0; j < 46; j++) {
    const a = r() * tau,
      d = 0.172 + r() * 0.046
    const F = front(-5.6, 0.05, 0.72, a)
    const h = 0.323 + 0.109 * r()
    w.grid(4, 8, (u, t) => [
      F(
        (u - 0.5) * 0.025 * sin(PI * t * 0.99) + 0.023 * t,
        0.195 + t * (h - 0.195),
        d - 0.049 + 0.063 * t + 0.006 * sin(4 * t + u * 3),
      ),
      tone(0xddb557, 0.62 + u * 0.48),
    ])
  }
  for (let j = 0; j < 39; j++) {
    const a = r() * tau,
      d = r() * 0.178
    w.line(
      front(-5.6, 0.05, 0.72),
      0xab7227,
      0.0008,
      [d * cos(a), 0.366, d * sin(a)],
      [d * cos(a) + 0.008, 0.417, d * sin(a) + 0.015],
      [d * cos(a) + 0.027, 0.438, d * sin(a) + 0.018],
      [d * cos(a) + 0.042, 0.431, d * sin(a) + 0.026],
    )
  }
  for (const s of sides) {
    const F = front(-5, 0.05, 0.65, PI / 2)
    const pts = [
      [0.183, 0.028],
      [0.211, 0.088],
      [0.204, 0.153],
      [0.19, 0.355],
      [0.162, 0.502],
      [0.05, 0.628],
    ].map(([x, y]) => F(x * s + 0.01 * sin(15 * y), y, -0.035 * y))
    cloth.tube(pts, 0.004, 0xac9d80, 5)
  }
  for (let j = 0; j < 5; j++) loop(cloth, v(-5.022, 0.682 + 0.004 * j, 0.65), 0.044, 0.0022, 0x90633b)
  // Bent sieve rim and metal ferrule on the strainer.
  for (let j = 0; j < 24; j++) {
    const a = (j * tau) / 24,
      F = front(-5.56, 1.38, -1.701)
    w.line(
      F,
      0xe2b268,
      0.0026,
      [0.217 * cos(a), 0.217 * sin(a), 0.037],
      [0.23 * cos(a), 0.23 * sin(a), 0.049],
      [0.241 * cos(a), 0.241 * sin(a), 0.039],
      [0.241 * cos(a), 0.241 * sin(a), 0],
    )
  }
  for (let j = 0; j < 5; j++) loop(m, v(-5.12, 1.34 + j * 0.006, -1.697), 0.017, 0.0031, 0x97754b)
  for (const [o, key, map, R, M] of [
    [b, 'split', 'bark', 0.92, 0],
    [w, 'rack', 'oil', 0.79, 0],
    [m, 'enamel', 'oxide', 0.32, 0.25],
    [clay, 'pickle', 'lime', 0.26, 0.13],
    [cloth, 'hemp', 'cloth', 0.96, 0],
    [coal, 'briquettes', 'loess', 1, 0],
  ])
    finish(g, o, key, map, R, M, 'kitchen')
}
