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
  edging,
} from './workshop.js'
import { rims } from './pantry.js'
export function outer(g) {
  const w = new Relief(715),
    m = new Relief(215),
    towel = new Relief(443),
    r = w.r
  const A = front(-3.96, 0.45, -8.76),
    T = front(-3.81, 1.25, -8.09)
  const brass = 0xb38e52,
    nickel = 0xaaa093
  board(w, A, 0, 0.773, 0.883, 1.19, 0.051, 0x7b4227, 24)
  board(w, A, 0, 0.949, 0.425, 1.59, 0.055, 0x713417, 25)
  for (const s of sides) {
    const x = s * 0.283
    board(w, A, x, 0.44, 0.874, 0.434, 0.458, 0x773b20, 32)
    edging(w, A, x, 0.44, 0.891, 0.43, 0.454, 0.013, 0x995831)
    edging(w, A, x, 0.44, 0.894, 0.47, 0.486, 0.007, 0x512a17)
    for (const h of [0.247, 0.634]) {
      m.block(A, s * 0.542, h, 0.898, 0.045, 0.051, 0.006, 0x876544)
      for (const a of sides) screw(m, A, s * 0.544, h + 0.016 * a, 0.899, 0.0037)
    }
    for (const h of [0.428, 0.501]) m.dome(A, s * 0.073, h, 0.892, 0.013, brass)
    const cx = 0.88 * s
    board(w, A, cx, 0.458, 0.904, 0.437, 0.047, 0x844b2e)
    board(w, A, cx, 0.88, 0.539, 0.434, 0.065, 0x71341a)
    for (const j of sides) {
      screw(m, A, cx + 0.185 * j, 0.458, 0.906, 0.005)
      screw(m, A, cx + 0.185 * j, 0.88, 0.54, 0.005)
      for (const h of [0.059, 0.379]) w.block(A, cx + 0.185 * j, h, 0.9, 0.055, 0.017, 0.015, 0x57311e)
    }
    for (let j = 0; j < 4; j++)
      w.block(A, cx + 0.085 * (j - 1.5), 0.665, 0.526, 0.009, 0.331, 0.005, 0x854a2a)
  }
  // Rounded chrome bezel leaves the entire animated CRT raster and dial exposed.
  for (const [d, R, c] of [
    [0.179, 0.004, 0x292929],
    [0.175, 0.0024, nickel],
  ]) {
    const path = []
    for (let j = 0; j < 4; j++)
      for (let k = 0; k <= 9; k++) {
        const a = ((j + k / 9) * PI) / 2
        path.push(
          T(
            -0.047 + (j === 0 || j === 3 ? 1 : -1) * 0.13 + 0.028 * cos(a),
            0.184 + (j < 2 ? 1 : -1) * 0.102 + 0.028 * sin(a),
            d,
          ),
        )
      }
    m.tube([...path, path[0]], R, c, 7)
  }
  edging(m, T, 0.172, 0.183, 0.166, 0.085, 0.296, 0.003, 0x81796d)
  for (const h of [0.292, 0.228])
    for (let j = 0; j < 19; j++) {
      const a = j * 0.239 - 0.55
      m.line(
        T,
        0x352c22,
        j % 3 ? 0.0005 : 0.0009,
        [0.18 + 0.026 * cos(a), h + 0.026 * sin(a), 0.165],
        [0.18 + 0.03 * cos(a), h + 0.03 * sin(a), 0.165],
      )
    }
  for (const x of [-0.204, 0.206]) for (const y of [0.04, 0.326]) screw(m, T, x, y, 0.165, 0.003)
  // Telescoping rods pivot from the rear of the cabinet.
  for (const s of sides) {
    const E = (k) => T(-0.018 + s * (0.037 + k * 0.187), 0.344 + k * 0.284, -0.023 - k * 0.022)
    m.tube([E(0), E(0.46), E(0.47), E(1)], [0.0036, 0.0036, 0.002, 0.0017], nickel, 8)
    m.oval(E(1), 0.003, 0.004, 0.003, 0x382f27)
    m.oval(E(0), 0.011, 0.013, 0.011, 0x493c2e)
  }
  const ring = (x, y, z, R, t, c) =>
    m.tube(
      Array.from({ length: 65 }, (_, i) =>
        A(x + R * cos((i * tau) / 64), y + R * sin((i * tau) / 64), z),
      ),
      t,
      c,
      8,
    )
  for (const [R, c] of [
    [0.124, brass],
    [0.13, 0x58311d],
  ])
    ring(-0.46, 1.126, 0.312, R, 0.0035, c)
  for (const x of [0.51, 0.657]) {
    for (const h of [1.01, 1.023, 1.284, 1.293])
      loop(m, A(x, h, 0.14), h > 1.2 ? 0.063 : 0.069, 0.0027, brass)
    loop(m, A(x, 1.364, 0.14), 0.034, 0.005, nickel)
  }
  edging(m, A, 0.48, 0.997, 0.41, 0.503, 0.023, 0.004, brass)
  loop(m, A(0.375, 1.093, 0.31), 0.062, 0.0021, 0x3f6580)
  for (const i of [0, 1]) loop(m, A(0.09, 1.015 + i * 0.093, 0.172), 0.054, 0.002, brass)
  const S = front(-1.85, 0.45, -7.36, -PI / 2)
  board(w, S, 0, 0.746, 0.235, 0.919, 0.05, 0xa46832, 30)
  edging(w, S, -0.321, 0.674, 0.201, 0.194, 0.075, 0.009, 0x673517)
  for (const side of sides) {
    screw(m, S, -0.32 + side * 0.078, 0.674, 0.202, 0.004)
    for (let j = 0; j < 3; j++)
      m.block(S, side * 0.34, 0.24 + j * 0.018, 0.032, 0.045, 0.007, 0.064, 0x453c30)
    const path = Array.from({ length: 57 }, (_, i) =>
      S(0.289 + side * 0.011, 0.365 + 0.182 * cos((i * tau) / 56), 0.182 * sin((i * tau) / 56)),
    )
    m.tube(path, 0.0038, 0x736150, 6)
  }
  // Treadle linkage, tensioner and a continuous strand from spool to needle.
  m.line(S, 0x5a4836, 0.006, [0.289, 0.301, 0.067], [0.204, 0.181, 0.093], [0.174, 0.123, 0.108])
  m.line(
    S,
    0xad3b25,
    0.0013,
    [0.086, 1.11, 0.021],
    [-0.124, 1.06, 0.034],
    [-0.148, 0.966, 0.066],
    [-0.189, 0.926, 0.051],
    [-0.177, 0.806, 0.005],
    [-0.229, 0.802, 0.019],
  )
  for (let j = 0; j < 12; j++) {
    const x = -0.11 + j * 0.018
    m.line(S, brass, 0.0013, [x, 0.989, 0.049], [x + 0.009, 0.995, 0.05], [x + 0.018, 0.989, 0.05])
  }
  for (const h of [0.858, 0.897, 0.919, 0.95]) loop(m, S(0.158, h, 0), 0.058, 0.0016, brass)
  const P = floor(-4.76, 1.19, -4.91)
  w.grid(92, 28, (u, t) => {
    const d = 0.0002 + 0.399 * t,
      x = d * cos(u * tau),
      y = d * sin(u * tau)
    return [
      P(x, y, 0.002),
      tone(0x85512b, 0.82 + 0.095 * sin(106 * y + 2 * sin(7 * x)) + 0.13 * r() + 0.27 * t ** 7),
      x * 1.7,
      y * 1.7,
    ]
  })
  for (let j = 0; j < 150; j++) {
    const x = (r() - 0.5) * 0.54,
      h = (r() - 0.5) * 0.51
    w.line(
      P,
      j % 2 ? 0x55371e : 0x997048,
      0.00065,
      [x, h, 0.0026],
      [x * 0.8, h + 0.001, 0.0028],
      [x * 0.73, h + 0.001, 0.0027],
    )
  }
  for (const [x, z, R] of [
    [0.171, -0.117, 0.044],
    [-0.092, 0.164, 0.049],
    [-0.071, 0.153, 0.044],
  ])
    loop(w, v(-4.76 + x, 1.193, -4.91 + z), R, 0.0011, 0xae8057, 36)
  for (const s of sides) {
    m.tube([v(-4.76, 0.8, -4.91 + s * 0.15), v(-4.76, 0.8, -4.91 + s * 0.225)], 0.015, 0x675443, 9)
    m.oval(v(-4.76, 0.8, -4.91 + s * 0.224), 0.019, 0.019, 0.01, nickel)
  }
  const B = front(-1.9, 0.45, -4.56)
  rims(m, B(0, 0.833), 0.234, 0xb63225)
  for (const h of [0.173, 0.726]) loop(m, B(0, h), 0.221, 0.007, 0x46684b, 44)
  // Terry towel draped over the bar, selvage and short tassels.
  const fold = (u, t) =>
    B(
      (u - 0.5) * 0.235,
      1.429 - 0.419 * t + 0.004 * sin(u * 14) * t,
      0.099 + 0.006 * sin(29 * u + 1.6 * t) + 0.003 * cos(13 * u + t),
    )
  towel.grid(42, 56, (u, t) => [
    fold(u, t),
    tone([45, 46, 49, 51].includes(Math.round(t * 56)) ? 0x386282 : 0xc5cfbd, 0.9 + 0.08 * sin(29 * u)),
    u,
    t * 2,
  ])
  for (let i = 0; i < 36; i++) {
    const p = fold(i / 36, 1)
    towel.tube([p, p.clone().add(v(0.002, -0.009 - r() * 0.009, -0.002))], 0.0013, 0xb4b097, 4)
  }
  finish(g, w, 'joinery', 'oil', 0.52, 0, 'altar-desk')
  finish(g, m, 'fittings', 'oxide', 0.37, 0.51, 'altar-desk')
  finish(g, towel, 'towel', 'cloth', 0.98, 0, 'enamel-basin')
}
