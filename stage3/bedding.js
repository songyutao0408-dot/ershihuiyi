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
  finish,
  board,
  screw,
} from './workshop.js'
// The top, bottom and rolled edges use the same surface. Darts pinch toward the interior.
function quilt(b, F, w, d, h, base, seed) {
  const ripple = (x, z) =>
    0.005 * sin(21 * x + 8 * z + seed) + 0.002 * sin(43 * z - 7 * x) + 0.002 * cos(33 * x - z)
  function point(u, t, side) {
    const x = (u - 0.5) * w,
      z = (t - 0.5) * d
    const edge = Math.min((0.5 - Math.abs(u - 0.5)) * w, (0.5 - Math.abs(t - 0.5)) * d)
    const seam = 0.006 * gauss(6 * sin(14 * x + z * 3)) + 0.004 * gauss(6 * sin(z * 17 - x * 2))
    const y = (h / 2 - 0.023 * gauss(edge / 0.032) - seam) * side + ripple(x, z)
    return F(x + 0.009 * sin(z * 9 + seed), y, z + 0.009 * sin(x * 11 + seed))
  }
  for (const s of sides)
    b.grid(38, 34, (u, t) => {
      const p = point(u, t, s),
        c = mix(base, 0xffdea0, 0.025 + 0.03 * cos((u - t) * tau * 7))
      return [p, tone(c, 0.9 + 0.1 * s + 0.055 * sin(28 * u + 11 * t)), u * w * 5, t * d * 5]
    })
  for (const axis of [0, 1])
    for (const s of sides) {
      const path = (u, t) => {
        const at = (k) => (axis ? point(u, (1 + s) / 2, k) : point((1 + s) / 2, u, k))
        const p = at(-1).lerp(at(1), t)
        const bow = 0.02 * sin(PI * t) - 0.018 * gauss((t - 0.5) / 0.125)
        return p.add(
          F(axis ? 0 : bow * s, 0.004 * sin(u * 29 + seed) * sin(t * PI), axis ? bow * s : 0).sub(
            F(0, 0, 0),
          ),
        )
      }
      b.grid(46, 14, (u, t) => [
        path(u, t),
        tone(Math.abs(t - 0.5) < 0.2 ? 0xf0dcbc : base, 0.72 + 0.24 * sin(PI * t) + 0.08 * cos(47 * u)),
        u * 4,
        t * 0.64,
      ])
      for (const t of [0.288, 0.712])
        b.tube(
          Array.from({ length: 47 }, (_, j) => path(j / 46, t)),
          0.0023,
          0xd7b288,
          5,
        )
    }
  // Block-printed rosettes and paired leaves on the visible fold.
  for (let j = 0; j < 5; j++)
    for (let k = 0; k < 6; k++) {
      const u = (k + 0.35 + 0.26 * (j % 2)) / 6,
        t = (j + 0.5) / 5
      for (let n = 0; n < 6; n++) {
        const a = (n * tau) / 6
        const p = point(u + 0.012 * cos(a), t + 0.013 * sin(a), 1)
        b.oval(p, 0.006, 0.0018, 0.006, mix(base, 0xffe4b9, 0.68), 5)
      }
      b.oval(point(u, t, 1), 0.006, 0.002, 0.006, 0xe7a64c, 5)
    }
}
export function bedding(g) {
  const reed = new Relief(5001),
    w = new Relief(513),
    c = new Relief(395),
    east = new Relief(832),
    ew = new Relief(191)
  for (const inner of [false, true]) {
    const F = inner ? front(-1.38, 0.45, -8.76) : front(-7.26, 0.45, -4.24, PI / 2)
    const len = inner ? 2.76 : 4.52,
      d = inner ? 1.85 : 1.62,
      h = inner ? 0.62 : 0.6
    // Matting in alternating chevrons, with bound ends under the rail.
    const n = Math.floor(len / 0.023)
    reed.grid(n, 108, (u, t, i, j) => {
      const y = h + 0.0125 + 0.0019 * cos((i + j) * PI) + 0.001 * sin(i * 2.2 + j * 0.15)
      const f = 0.85 + 0.09 * sin(41 * tau * t) + 0.11 * cos(i * 3.1) + 0.13 * reed.r()
      return [
        F(u * len, y, t * (d - 0.026)),
        tone(j > 105 || j < 2 ? 0x865530 : 0xdebc7e, f),
        u * len * 5,
        t * d * 5,
      ]
    })
    board(w, F, len / 2, h - 0.031, d + 0.03, len, 0.085, 0x794228, 58)
    for (let j = 0.055; j < len; j += 0.32) screw(w, F, j, h - 0.03, d + 0.031)
    for (let j = 0; j < 5; j++) {
      const C = F(inner ? len - 0.62 : len * 0.56, h + 0.083 + 0.15 * j, 0.44)
      quilt(
        c,
        front(C.x, C.y, C.z, (inner ? 0 : PI / 2) + 0.027 * sin(j * 4)),
        0.99,
        0.78,
        0.153,
        [0x953735, 0x46785a, 0xcd7f8c, 0x3c5273, 0xa52623][j],
        j,
      )
    }
  }
  for (const z of [-8.71, -4.29])
    for (const x of [-5.64, -7.22]) {
      for (let j = 0; j < 6; j++) {
        const y = 1.13 + j * 0.301
        loop(w, v(x, y, z), 0.019, 0.0039, 0x694528, 14)
        loop(w, v(x, y + 0.006, z), 0.019, 0.0024, 0xe7be75, 14)
      }
      for (let j = 0; j < 7; j++) loop(w, v(x, 2.7 + j * 0.006, z), 0.02, 0.003, 0xb99d6a, 16)
    }
  for (const s of sides) {
    const z = -6.5 + s * 1.795
    for (let j = 0; j < 6; j++) loop(c, v(-5.64, 1.68 + j * 0.01, z), 0.089 - j * 0.002, 0.004, 0xddc692)
  }
  for (let j = 0; j < 2; j++)
    quilt(
      east,
      front(6.335, 1.144 + j * 0.156, -4.97, PI + 0.036 - 0.065 * j),
      0.66,
      1.06,
      0.159,
      j ? 0x9b3442 : 0x396954,
      7 + j,
    )
  const E = front(5.77, 0.45, -5.023, PI)
  board(ew, E, 0, 0.433, 0.75, 1.88, 0.12, 0x85532f, 49)
  for (const x of [-0.85, 0.85]) for (const h of [0.415, 0.456]) screw(ew, E, x, h, 0.752, 0.007)
  // Leave the old checked sheet visible between raised, stitched checks.
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.154
    east.tube(
      Array.from({ length: 25 }, (_, k) =>
        E(x + 0.001 * sin(k), 0.612 + 0.0005 * sin(k * 4), -0.7 + k * 0.058),
      ),
      0.0013,
      j % 2 ? 0x994737 : 0x495968,
      4,
    )
  }
  for (const [b, key, map, host] of [
    [w, 'kang', 'oil', 'inner-kang'],
    [reed, 'rush', 'cloth', 'inner-kang'],
    [c, 'quilts', 'cloth', 'inner-kang'],
    [east, 'covers', 'cloth', 'east-bed'],
    [ew, 'bedrail', 'oil', 'east-bed'],
  ])
    finish(g, b, key, map, 0.88, 0, host)
}
