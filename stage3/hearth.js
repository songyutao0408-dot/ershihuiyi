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
} from './workshop.js'
export function hearth(g) {
  const a = new Relief(939),
    ash = new Relief(192),
    w = new Relief(49),
    iron = new Relief(118),
    r = a.r
  const F = front(-6, 0.05, -1.03, PI / 2),
    top = (x, h, z) => F(x, 0.8 + z, -0.63 - h)
  // Keep the original 42 cm mouth and 22 cm air slot completely open.
  function plaster(x0, x1, y0, y1) {
    a.grid(Math.ceil((x1 - x0) * 72), Math.ceil((y1 - y0) * 75), (u, t) => {
      const x = x0 + (x1 - x0) * u,
        y = y0 + (y1 - y0) * t
      const edge = Math.max(Math.abs(x) - 0.21, Math.abs(y - 0.39) - 0.14)
      const plume = gauss((x + 0.028 * sin(y * 17)) / (0.26 + 0.13 * y)) * gauss((y - 0.5) / 0.35)
      const heat = Math.min(
        0.98,
        plume * (0.65 + 0.42 * r()) + 0.54 * gauss(edge / 0.049) + 0.24 * gauss(y / 0.13),
      )
      return [
        F(x, y, 0.004 + r() * 0.0025),
        tone(
          mix(0xad8c67, 0x201715, 1 - (1 - heat) ** 2),
          0.81 +
            0.29 * r() +
            0.073 * sin(x * 72 + y * 7) * cos(y * 39) +
            0.092 * sin(y * 15 + cos(x * 32)),
        ),
        x * 1.46,
        y * 1.46,
      ]
    })
  }
  for (const s of sides) {
    plaster(0.47 * s - 0.26, 0.47 * s + 0.26, 0.002, 0.8)
    plaster(0.16 * s - 0.05, 0.16 * s + 0.05, 0, 0.162)
  }
  plaster(-0.21, 0.21, 0.162, 0.254)
  plaster(-0.21, 0.21, 0.53, 0.8)
  for (let i = 0; i < 520; i++) {
    const x = (r() - 0.5) * 1.4,
      y = r() * 0.79
    if (Math.abs(x) < 0.232 && y < 0.56) continue
    a.spot(
      F,
      x,
      y,
      0.0065,
      r() ** 3 * 0.018 + 0.001,
      r() * 0.004 + 0.001,
      tone(Math.abs(x) > 0.36 ? 0x917659 : 0x37251a, 0.4 + r() * 1.25),
    )
  }
  // Carbon, lime scale and burnished contact ring around the opening.
  a.grid(112, 17, (u, t) => {
    const angle = tau * u,
      d = 0.377 + (0.092 + 0.013 * sin(9 * angle) + 0.009 * sin(17 * angle) + 0.007 * cos(29 * angle)) * t
    return [
      top(-0.15 + d * cos(angle), d * sin(angle), 0.001 + 0.006 * (1 - t) + 0.004 * r() - 0.005 * t ** 7),
      mix(0x211c18, 0x886538, t * t * (0.29 + 0.71 * r())),
    ]
  })
  for (let i = 0; i < 370; i++) {
    const x = (r() - 0.5) * 1.27,
      h = (r() - 0.5) * 1.07
    if (Math.hypot(x + 0.15, h) > 0.475)
      a.spot(top, x, h, 0.0017, 0.002 + r() ** 4 * 0.015, r() * 0.005 + 0.001, tone(0x635039, 0.5 + r()))
  }
  for (let i = 0; i < 280; i++) {
    const x = (r() - 0.5) * 0.48,
      z = 0.02 + r() ** 2 * 0.42,
      sz = 0.002 + r() ** 4 * 0.012
    ash.oval(
      F(x, Math.abs(x) < 0.11 && z < 0.115 ? 0.038 : 0.005, z),
      sz,
      sz * 0.65,
      sz * 1.28,
      tone(i % 5 ? 0x807365 : 0x302823, 0.39 + r()),
      5,
    )
  }
  for (const side of sides)
    for (let i = 0; i < 12; i++) {
      const x = side * (0.22 + r() * 0.18)
      a.line(
        F,
        0x5a4431,
        0.001,
        [x, 0.795, 0.007],
        [x + 0.003, 0.772, 0.007],
        [x - 0.001, 0.77, 0.007],
        [x - 0.003, 0.756 - r() * 0.046, 0.007],
      )
    }
  const W = front(-6.63, 0.922, -0.88, PI / 2)
  // Drawn iron, concentric spatula marks, rolled lip and worn inner ears.
  iron.grid(100, 38, (u, t) => {
    const d = 0.0005 + 0.427 * t,
      a = u * tau
    const c = mix(
      0x1a1716,
      0x858079,
      0.1 + 0.29 * gauss((t - 0.39) / 0.23) + 0.25 * t ** 8 + 0.048 * sin(99 * t) + r() * 0.08,
    )
    return [W(d * cos(a), 0.24 * ((d / 0.43) ** 2 - 1) + 0.0029, d * sin(a)), c, d * cos(a), d * sin(a)]
  })
  for (let j = 0; j < 92; j++) {
    const a = r() * tau,
      d = 0.072 + r() * 0.333
    iron.tube(
      Array.from({ length: 7 }, (_, i) => {
        const h = a + i * 0.068,
          R = d + 0.00045 * i
        return W(R * cos(h), 0.24 * ((R / 0.43) ** 2 - 1) + 0.0034, R * sin(h))
      }),
      0.00043,
      tone(0x70695e, 0.35 + r() * 0.51),
      4,
    )
  }
  loop(iron, W(0, 0.007), 0.435, 0.008, 0x746759, 90)
  const B = front(-6.51, 0.05, -0.13),
    E = front(-6.51, 0.05, -0.13, PI / 2),
    lid = floor(-6.51, 0.05, -0.13)
  for (let j = 0; j < 5; j++) {
    board(w, B, 0, (j + 0.5) * 0.116, 0.18, 0.68, 0.113, tone(0xb5673d, 0.76 + 0.105 * j), 23)
    for (let i = 0; i < 116; i++) {
      const x = (r() - 0.5) * 0.67,
        y = 0.116 * (j + 0.055 + 0.89 * r())
      w.spot(
        B,
        x,
        y,
        0.181,
        0.002 + r() ** 3 * 0.023,
        0.0005 + r() ** 4 * 0.008,
        tone(0xd19a61, 0.32 + r() * 0.84),
      )
    }
  }
  for (const s of sides) {
    board(w, lid, 0, s * 0.085, 0.6, 0.833, 0.165, 0xaa7343, 26)
    w.block(B, s * 0.36, 0.285, 0.183, 0.044, 0.563, 0.012, 0x42362c)
    for (const y of [0.052, 0.52]) screw(iron, B, s * 0.36, y, 0.184, 0.008)
    for (const y of [0.1566, 0.4234]) {
      const hole = E(0, y, 0.409)
      iron.tube([hole, E(0, y, 0.414)], [0.029, 0.025], 0x514038, 18)
    }
  }
  for (const [b, key, map, R, M] of [
    [a, 'hob', 'lime', 0.95, 0],
    [ash, 'cinders', 'loess', 0.98, 0],
    [w, 'boards', 'oil', 0.77, 0],
    [iron, 'iron', 'oxide', 0.43, 0.43],
  ])
    finish(g, b, key, map, R, M, 'stove')
  // The worn front boards and lime have no lettering to preserve.
  for (const name of ['room_boards', 'room_hob']) {
    const m = g.getObjectByName(name).material
    m.userData.keep = false
    m.color.multiplyScalar(name === 'room_boards' ? 2.38 : 1.55)
  }
  const grip = new Relief(419)
  grip.tube(
    Array.from({ length: 135 }, (_, j) =>
      v(-6.003 + 0.0264 * cos(j * 0.42), 0.269 + j * 0.00105, -0.13 + 0.0264 * sin(j * 0.42)),
    ),
    0.0032,
    0x98704a,
    6,
  )
  finish(g, grip, 'handle', 'oil', 0.64, 0, 'bellows-slide')
}
