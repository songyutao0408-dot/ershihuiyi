import { EAST_ROOM } from '../src/layout.js'
import { random } from '../stage1/relief.js'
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
  screw,
  turn,
  edging,
} from './workshop.js'
export function storage(g) {
  const lime = new Relief(1401),
    oak = new Relief(143),
    paint = new Relief(844),
    metal = new Relief(734),
    wax = new Relief(894),
    r = paint.r
  for (const [d, h, w, z] of [
    [0.56, 1.86, 0.86, -6.4],
    [0.46, 0.96, 1.1, -5.38],
  ]) {
    const F = front(1.38, 0.45, z, -PI / 2)
    for (const y of [0.103, h - 0.025]) {
      paint.block(F, 0, y, d + 0.017, w + 0.018, 0.044, 0.025, 0x6d8768)
      paint.block(F, 0, y + 0.016, d + 0.021, w + 0.016, 0.006, 0.01, 0x9ca88a)
      for (let j = 0; j < 42; j++)
        paint.spot(
          F,
          (r() - 0.5) * w,
          y - 0.019 + 0.006 * r(),
          d + 0.021,
          0.012 * r() + 0.001,
          0.002 * r() + 0.001,
          tone(0x855433, 0.5 + r()),
        )
    }
    for (const s of sides) {
      const x = s * (w / 2 - 0.021)
      paint.block(F, x, h / 2, d + 0.006, 0.04, h - 0.105, 0.012, 0x768a6b)
      for (let j = 0; j < 46; j++) {
        const y = 0.04 + (h - 0.09) * r() ** 1.65
        paint.spot(
          F,
          x + s * (0.013 + 0.006 * r()),
          y,
          d + 0.007,
          0.001 + 0.004 * r(),
          0.002 + 0.013 * r(),
          tone(0x885938, 0.68 + r()),
        )
      }
    }
    if (h > 1) {
      for (const [lo, hi] of [
        [0.15, 1.207],
        [1.262, 1.78],
      ]) {
        edging(paint, F, 0, (lo + hi) / 2, d + 0.014, 0.72, hi - lo, 0.012, 0x526849)
        edging(paint, F, 0, (lo + hi) / 2, d + 0.014, 0.692, hi - lo - 0.022, 0.006, 0x94a583)
      }
      for (const y of [0.93, 1.36]) {
        metal.dome(F, 0.31, y, d + 0.019, 0.022, 0xa07c48)
        for (let j = 0; j < 32; j++)
          paint.spot(
            F,
            0.306 + 0.062 * (r() - 0.5),
            y + 0.094 * (r() - 0.5),
            d + 0.002,
            0.003 * r(),
            0.006 * r(),
            0x857954,
          )
      }
    } else {
      for (const s of sides) edging(paint, F, s * 0.25, 0.286, d + 0.008, 0.446, 0.267, 0.012, 0x57694b)
      for (const y of [0.46, 0.689]) {
        for (let j = -2; j <= 2; j++) {
          const R = j === 2 ? 0.046 : 0.085
          for (let k = 0; k < (j % 2 ? 4 : 1); k++)
            loop(
              metal,
              F(j * 0.194, y + (j % 2 ? 0.031 : 0.086) + k * 0.023 - 0.006, 0.317),
              R - 0.001,
              0.0017,
              j % 2 ? 0x426388 : 0x91332b,
              24,
            )
        }
      }
    }
  }
  const rnd = random(748)
  for (const x of [-0.25, 0.57]) {
    const F = front(x, 0.45, -4.45, PI)
    for (let j = 0; j < 72; j++) {
      const h = 0.847 + rnd() * 0.073,
        p = F((11.5 - (j % 24)) * 0.031, h, (1 - Math.floor(j / 24)) * 0.078)
      wax.tube(
        [p, p.clone().add(v(0.0008, 0.004, 0)), p.clone().add(v(0.002, 0.009, 0.002))],
        0.00089,
        0x957552,
        5,
      )
      loop(wax, p.clone().add(v(0, 0.825 - h, 0)), 0.012, 0.0023, 0xf1d798, 10)
    }
    for (const y of [0.355, 0.803])
      for (let j = 0; j < 5; j++) screw(metal, F, (j - 2) * 0.184, y, 0.183 - 0.113 * (0.804 - y), 0.006)
    for (let j = 0; j < 30; j++) {
      const u = r() * 0.769 - 0.384,
        h = 0.78 - r() ** 2 * 0.35
      const at = (y) => F(u + 0.003 * sin(y * 57 + j), y, 0.155 + 0.114 * (y - 0.58))
      wax.tube(
        [at(0.813), at(0.78), at((0.78 + h) / 2), at(h)],
        [0.004, 0.003, 0.0016, 0.003],
        0xffe1a0,
        6,
      )
      wax.oval(at(h), 0.0036, 0.006, 0.003, 0xf5d79b)
    }
  }
  loop(metal, v(1.146, 1.127, -4.512), 0.19, 0.006, 0x8a816d, 44)
  loop(wax, v(1.146, 1.075, -4.512), 0.168, 0.004, 0xffe6bf, 40)
  const V = front(-1.02, 0.45, -4.635)
  turn(
    metal,
    V,
    [
      [0.213, 0.006, 0x542e20],
      [0.34, 0.445, 0x462c24],
      [0.331, 0.565, 0x2f2320],
      [0.279, 0.65, 0x271d18],
      [0.287, 0.698, 0x534438],
      [0.264, 0.704, 0x271c15],
    ],
    58,
    0.005,
  )
  for (const { x, z, fill } of EAST_ROOM.vats) {
    const X = x + 1.62,
      Z = z - 8.76,
      F = front(X, 0.45, Z, z < 0.86 ? 0 : PI / 2)
    // Preserve label and contents. Vary the lime, reveal worn aggregate around each lip.
    lime.grid(72, 8, (u, t) => {
      const a = tau * u,
        d = [0.403, 0.419, 0.435, 0.438, 0.434, 0.418, 0.381, 0.373, 0.367][Math.round(8 * t)]
      const y = [0.865, 0.889, 0.896, 0.916, 0.94, 0.952, 0.953, 0.942, 0.923][Math.round(8 * t)]
      return [
        F(d * cos(a), y + 0.002 * sin(7 * a) + 0.001 * r(), d * sin(a)),
        tone(0xccbda3, 0.72 + 0.27 * r() + 0.06 * sin(5 * a)),
        u * 5,
        t * 0.3,
      ]
    })
    for (let j = 0; j < 44; j++) {
      const a = r() * tau,
        d = 0.387 + 0.027 * r()
      lime.oval(
        F(d * cos(a), 0.953, d * sin(a)),
        0.001 + r() * 0.005,
        0.002,
        0.003,
        tone(0x8b7d65, 0.6 + r()),
        5,
      )
    }
    if (fill === 'lid') {
      const L = front(X, 1.415, Z, 0.31 + (z < 0.86 ? 0 : PI / 2))
      for (let j = -3; j <= 3; j++) {
        const t = j * 0.12
        oak.grid(12, 8, (u, q) => {
          const z = t + 0.116 * (q - 0.5),
            x = (u * 2 - 1) * Math.sqrt(0.426 ** 2 - z * z)
          return [
            L(x, 0.016 + 0.0015 * sin(j + x * 12), z),
            tone(0xb07b47, 0.92 + 0.11 * sin(j * 8) + 0.075 * r()),
            x,
            z,
          ]
        })
        for (let k = 0; k < 12; k++) {
          const x = (r() - 0.5) * 0.37,
            z = t + 0.1 * (r() - 0.5)
          oak.tube([L(0.5 * x, 0.018, z), L(x, 0.018, z + 0.001)], 0.0007, 0x60391d, 4)
        }
      }
    }
    if (fill === 'corn' || fill === 'wheat') {
      const S = front(X + 0.024, 1.348, Z - 0.045, 0.9208),
        s = (x, y, z) => S(x * cos(0.53) - y * sin(0.53), x * sin(0.53) + y * cos(0.53), z)
      oak.tube(
        Array.from({ length: 39 }, (_, i) =>
          s(0.114 * cos((tau * i) / 38), 0.099, 0.088 * sin((tau * i) / 38)),
        ),
        0.004,
        0x89502c,
        6,
      )
      oak.tube(
        [s(0.092, 0.061, 0), s(0.156, 0.088, 0), s(0.299, 0.126, 0)],
        [0.022, 0.02, 0.022],
        0xa4703e,
        12,
      )
    }
  }
  finish(g, paint, 'lacquer', 'oil', 0.46, 0, 'wardrobe')
  finish(g, metal, 'hardware', 'oxide', 0.39, 0.31, 'wardrobe')
  finish(g, wax, 'wax', null, 0.43, 0, 'indoor-vat')
  finish(g, lime, 'plaster', 'lime', 0.93, 0, 'interior-anchor-east')
  finish(g, oak, 'lids', 'oil', 0.68, 0, 'interior-anchor-east')
}
