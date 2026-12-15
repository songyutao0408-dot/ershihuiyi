import { NORTH_HOUSE as N, DETAIL as D } from '../src/layout.js'
import { Relief, front, tone, v, PI, sin, cos, gauss, abs, min, max, clamp } from './relief.js'

export function joinery(F, o, kitchen, b, iron, light) {
  const { width: w, height: h } = o
  const r = b.r
  // Narrow casting line and honeycomb voids in exposed concrete above each opening.
  b.block(F, 0, h + 0.008, 0.032, w + 0.279, 0.014, 0.017, 0x736552)
  for (let i = 0; i < 85; i++) {
    const a = r() * 0.006 + 0.001
    b.spot(
      F,
      (r() - 0.5) * (w + 0.25),
      h + 0.018 + r() * 0.091,
      0.0305,
      a * 1.5,
      a,
      r() > 0.42 ? 0x928472 : 0x605343,
    )
  }
  if (o.sill) {
    // Recessed glazing beads. The north fanlights span pairs of the lower panes.
    const f = D.frame,
      rows = kitchen ? 2 : 3
    for (let row = 0; row < rows; row++) {
      const n = kitchen || row === 2 ? 2 : 4
      for (let j = 0; j < n; j++) {
        const l = w * (j / n - 0.5) + (j ? 0.015 : f),
          a = w * ((j + 1) / n - 0.5) - (j === n - 1 ? f : 0.015)
        const lo = (h * row) / rows + (row ? 0.018 : f),
          hi = (h * (row + 1)) / rows - (row === rows - 1 ? f : 0.018)
        const mid = (l + a) / 2
        for (const x of [l, a])
          b.block(F, x, (lo + hi) / 2, -0.033, 0.015, hi - lo + 0.01, 0.04, 0x755337)
        for (const y of [lo, hi]) b.block(F, mid, y, -0.032, a - l, 0.014, 0.04, 0x856044)
        for (const x of [l + 0.008, a - 0.008]) b.line(F, 0xb39976, 0.003, [x, lo, -0.05], [x, hi, -0.05])
        // Nonuniform dust at the putty line. A shallow billow in the kitchen film.
        light.grid(10, 10, (u, t) => {
          const wave = kitchen
            ? 0.007 * sin(29 * u + t * 3) * sin(4 * u - 12 * t) * sin(PI * t) * sin(PI * u)
            : 0.0006 * cos(t * 4 + u * 7)
          const k = 0.52 + 0.4 * t + 0.11 * sin(5 * u + 3 * t) + 0.14 * gauss(t / 0.07)
          return [
            F(l + u * (a - l), lo + t * (hi - lo), -0.056 + wave),
            tone(kitchen ? 0xffedc3 : 0xb9d1d3, k),
            u,
            t,
          ]
        })
        for (let i = 0; i < 13; i++)
          b.spot(
            F,
            l + (a - l) * r(),
            lo + 0.008 + r() ** 4 * 0.014,
            -0.048,
            0.001 + r() * 0.004,
            0.001 + r() * 0.003,
            0xc5ad89,
            5,
          )
      }
    }
    for (const side of [-1, 1]) {
      const u = side * (w / 2 - 0.022)
      for (const y of [0.18 * h, 0.56 * h]) {
        iron.block(F, u, y, 0.006, 0.042, 0.082, 0.013, 0x56412e)
        iron.line(
          F,
          0x634633,
          0.008,
          [u - side * 0.016, y - 0.05, 0.008],
          [u - side * 0.016, y + 0.05, 0.008],
        )
        for (const j of [-1, 1]) iron.dome(F, u, y + j * 0.028, 0.007, 0.005, 0x9c8262)
      }
      for (let i = 0; i < 19; i++)
        b.spot(
          F,
          u + 0.025 * (r() - 0.5),
          r() * h,
          0.0003,
          0.001 + r() * 0.003,
          0.004 + r() * 0.023,
          0xa27a56,
        )
    }
    if (!kitchen) {
      iron.block(F, 0, h * 0.315, 0.021, 0.126, 0.024, 0.018, 0x554637)
      for (const s of [-1, 1]) iron.dome(F, s * 0.043, h * 0.315, 0.024, 0.007, 0x977654)
    }
    const count = Math.round((w + 0.12) / D.floorPitch)
    for (let i = 0; i < count; i++) {
      const pitch = (w + 0.12) / count,
        x = (i - (count - 1) * 0.5) * pitch
      b.block(F, x, -0.061, 0.099, pitch - 0.005, 0.118, 0.018, tone(0xb48570, 0.69 + 0.38 * r()), 0.005)
      for (let j = 0; j < 51; j++) {
        const u = x + (r() - 0.5) * pitch * 0.84,
          y = -0.111 + r() * 0.102
        b.spot(
          F,
          u,
          y,
          0.0999,
          0.004 * r() + 0.001,
          0.001 + r() * 0.0024,
          r() > 0.58 ? 0x765849 : 0xcaa589,
        )
      }
    }
  } else {
    const half = w * 0.5 - D.frame
    for (const side of [-1, 1]) {
      const pivot = side * half
      const a = -side * D.doorAngle
      const leaf = (u, y, d) =>
        F(pivot + u * cos(a) + d * sin(a), y, -2 * D.frame - u * sin(a) + d * cos(a))
      for (const y of [0.18 * h, 0.8 * h]) {
        iron.line(F, 0x493426, 0.014, [pivot, y - 0.069, -0.089], [pivot, y + 0.069, -0.089])
        for (const offset of [-0.062, 0, 0.062]) iron.dome(F, pivot, y + offset, -0.077, 0.013, 0x795537)
        iron.block(leaf, -side * 0.09, y, 0.024, 0.18, 0.035, 0.007, 0x533826)
        for (const u of [0.032, 0.12, 0.164]) iron.dome(leaf, -side * u, y, 0.024, 0.005, 0xab8360)
      }
      b.block(leaf, -side * half * 0.5, 0.07, 0.023, half - 0.006, 0.065, 0.026, 0x593820)
      const x = -side * half * 0.79
      iron.dome(leaf, x, h * 0.47 + 0.04, 0.026, 0.017, 0xa6784d)
      if (side < 0) {
        iron.block(leaf, -side * (half - 0.103), 0.5 * h, 0.036, 0.193, 0.023, 0.015, 0x59402c)
        for (const u of [0.044, 0.145])
          iron.block(leaf, -side * (half - u), 0.5 * h, 0.041, 0.021, 0.056, 0.022, 0x896147)
      }
    }
  }
}

export function north(scene) {
  const b = new Relief(422),
    iron = new Relief(19),
    light = new Relief(99),
    roof = new Relief(31)
  const r = b.r,
    F = front(0, 0, -4)
  for (const room of N.rooms)
    for (const o of [room.door, ...room.windows])
      joinery(front(o.x, N.floor + (o.sill || 0), -4), o, false, b, iron, light)
  // Exposed joints, irregular lime repairs and efflorescence around the splash line.
  for (const side of [-1, 1]) {
    const a = side < 0 ? -7.5 : 4.8,
      end = side < 0 ? -4.5 : 7.5
    b.grid(125, 15, (u, t) => {
      const x = a + (end - a) * u
      const h = t * (0.346 + 0.005 * sin(33 * x) + 0.003 * cos(49 * x))
      const mottled = 0.77 + 0.16 * sin(8 * x + 3 * t) + 0.093 * sin(23 * x - 5 * t) + 0.36 * r()
      return [
        F(x, h, 0.019 + 0.003 * r() + 0.003 * cos(31 * x + h * 61)),
        tone(0xab9780, mottled * (0.58 + 0.46 * t)),
        x,
        h,
      ]
    })
    for (let i = 0; i < 530; i++) {
      const x = a + (end - a) * r(),
        y = 0.04 + 0.22 * r() ** 1.9
      b.spot(
        F,
        x,
        y,
        0.025,
        0.002 + 0.015 * r() ** 3,
        0.002 + 0.009 * r(),
        r() < 0.56 ? 0xd1c0a2 : 0x70533d,
      )
    }
  }
  // Shallow mortar, never across the doorway or the paper inscriptions.
  const holes = N.rooms.flatMap((room) => [room.door, ...room.windows])
  for (let j = 0; j < 41; j++) {
    const y = 0.35 + 0.075 * j
    for (let i = 0; i < 30; i++) {
      const x = -7.25 + 0.5 * i
      if (
        holes.some(
          (o) =>
            abs(x - o.x) < o.width * 0.5 + 0.28 &&
            y > N.floor + (o.sill || 0) - 0.04 &&
            y < N.floor + (o.sill || 0) + o.height + 0.12,
        )
      )
        continue
      if (r() < 0.4)
        b.line(F, 0xb5a48c, 0.0027, [x - 0.25, y, 0.002], [x, y + 0.0009, 0.002], [x + 0.25, y, 0.002])
    }
  }
  // Drip edge and lime-washed parapet cap with individual joints.
  for (const [face, len] of [
    [F, 15],
    [front(0, 0, -9, PI), 15],
    [front(-7.5, 0, -6.5, -PI / 2), 5],
    [front(7.5, 0, -6.5, PI / 2), 5],
  ]) {
    for (let i = 0; i < len * 2; i++) {
      const x = -len * 0.5 + (i + 0.5) * 0.5
      roof.block(face, x, 3.836, 0.021, 0.498, 0.028, 0.274, tone(0x9b8873, 0.85 + 0.24 * r()))
      roof.block(face, x, 3.367, 0.014, 0.5, 0.03, 0.028, tone(0x7d6c5c, 0.83 + 0.23 * r()))
      for (let k = 0; k < 7; k++)
        roof.spot(
          face,
          x - 0.235 + 0.47 * r(),
          3.846 - r() * 0.022,
          0.022,
          0.004 + 0.009 * r(),
          0.002 + r() * 0.004,
          0x645b4c,
        )
    }
  }
  // Scalloped repairs and exposed river aggregate follow the three risers.
  for (let j = 0; j < 3; j++) {
    const H = (3 - j) * 0.15,
      S = front(0, H, -3.7 + 0.3 * j)
    for (let n = 0; n < 680; n++) {
      const x = -4.49 + 9.28 * r(),
        y = -0.145 + 0.133 * r()
      const w = 0.001 + 0.006 * r() ** 3
      b.spot(S, x, y, 0.002, w, w * (0.34 + r() * 0.48), r() > 0.5 ? 0x726052 : 0xcdb99b, 5)
    }
    for (const x of [-3.97, -1.3, 0.67, 2.73, 4.07]) {
      let u = x + 0.16 * r()
      for (let i = 0; i < 9; i++) {
        const a = u + 0.028 * (r() - 0.5)
        b.line(S, 0x63554a, 0.0016, [u, -0.014 * i, 0.0016], [a, -0.014 * (i + 1), 0.0016])
        u = a
      }
    }
  }
  b.flush(scene, 'north-finish')
  roof.flush(scene, 'north-coping')
  iron.flush(scene, 'north-iron', { roughness: 0.57, metalness: 0.49 })
  light.flush(scene, 'north-panes', {
    transparent: true,
    depthWrite: false,
    opacity: 0.22,
    roughness: 0.27,
  })
}

// Low flanged iron feet support the original treadle without moving its table or controls.
export function feet(scene) {
  const shoe = new Relief(8)
  for (const x of [-2.055, -1.645])
    for (const z of [-7.7, -7.02]) {
      shoe.tube(
        [v(x, 0.45, z), v(x, 0.462, z), v(x, 0.48, z), v(x, 0.4801, z)],
        [0.031, 0.032, 0.023, 0.0001],
        0x45362b,
        14,
      )
    }
  shoe.flush(scene, 'north-treadle', { metalness: 0.41 })
}
