import { WEST_ROOM as W } from '../layout.js'
import { fill, oval, stroke } from '../textures/paint.js'
import { water } from '../well/pump.js'
import { gold, black, painted, flower } from './craft.js'

export function outer(root, k) {
  const { table: t, sewing: s, washstand: w } = W.outer
  const { frame, solid, drum, ring, box, line, pot, ball } = k
  const g = frame(root, 'folding-table', t.x, 0, t.z)
  solid(g, 0, 0.37, 0, 0.67, 0.74, 0.67)
  drum(g, 0, 0, t.h - 0.025, 0, t.r, t.r, 0.05, 56).material = painted('#59341e', (c, r) => {
    for (let i = 0; i < 600; i++) oval(c, '#d68d502f', 512 * r(), 512 * r(), r() * 19, r() * 5)
    for (let i = 0; i < 100; i++) {
      const x = 512 * r(),
        y = 512 * r()
      stroke(c, '#ffc17864', 0.8, [
        [x, y],
        [x + 56 * r(), y + r() * 25],
      ])
    }
    for (const x of [150, 298, 321]) {
      c.strokeStyle = '#f6e6ce99'
      c.lineWidth = 3
      c.beginPath()
      c.arc(x, 116 + (x % 132), 44, 0, 6)
      c.stroke()
    }
  })
  ring(g, 0x955e34, 0, t.h - 0.021, 0, 0.397, 0.012).rotation.x = Math.PI / 2
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      line(
        g,
        0x774530,
        0.017,
        [a * 0.26, 0.02, b * 0.19],
        [a * 0.01, 0.35, b * (0.19 + a * 0.016)],
        [-a * 0.23, 0.69, b * 0.19],
      )
  const m = frame(root, 'sewing-machine', W.partition.x - 0.12 - s.depth / 2, 0, s.z, -Math.PI / 2)
  solid(m, 0, 0.379, 0, s.len, 0.76, s.depth)
  box(m, 'wood', 0, 0.746, 0, s.len, 0.056, s.depth)
  for (const dir of [-1, 1]) {
    for (const end of [-1, 1])
      line(
        m,
        black,
        0.022,
        [dir * 0.34, 0.02, end * 0.205],
        [dir * 0.34, 0.42, 0],
        [dir * 0.34, 0.72, end * 0.17],
      )
    ring(m, black, dir * 0.34, 0.405, 0, 0.097, 0.012).rotation.y = Math.PI / 2
  }
  box(m, black, 0, 0.215, 0, 0.71, 0.026, 0.034)
  box(m, black, 0, 0.11, 0.05, 0.36, 0.018, 0.19).rotation.x = 0.28
  for (let i = -7; i <= 7; i++)
    box(m, 0x635e51, 0.022 * i, 0.126, 0.05, 0.005, 0.013, 0.17).rotation.x = 0.28
  for (const [y, r] of [
    [0.365, 0.182],
    [0.974, 0.081],
  ]) {
    ring(m, black, 0.289, y, 0, r, 0.016).rotation.y = Math.PI / 2
    for (let i = 0; i < 5; i++) box(m, black, 0.289, y, 0, 0.017, 0.011, r * 2).rotation.x = i * 0.628
  }
  for (const d of [-1, 1]) line(m, 0x7c442a, 0.005, [0.289, 0.365, d * 0.181], [0.289, 0.974, d * 0.081])
  box(m, 'wood', -0.321, 0.674, 0, 0.216, 0.092, 0.39, 0xbc7941)
  ball(m, gold, -0.32, 0.673, 0.202, 0.013)
  box(m, black, 0, 0.784, 0, 0.52, 0.022, 0.205)
  line(m, 0x171717, 0.049, [0.158, 0.808, 0], [0.157, 0.959, 0], [0.088, 1, 0], [-0.168, 0.989, 0])
  line(
    m,
    gold,
    0.004,
    [0.158, 0.808, 0.05],
    [0.157, 0.959, 0.05],
    [0.088, 1, 0.05],
    [-0.168, 0.989, 0.05],
  )
  drum(m, black, -0.177, 0.957, 0, 0.056, 0.035, 0.153)
  drum(m, 0xbbbbb3, -0.177, 0.843, 0, 0.004, 0.004, 0.096)
  drum(m, 0xb8211a, 0.086, 1.086, 0, 0.022, 0.022, 0.078)
  for (let i = -3; i <= 3; i++) ball(m, gold, 0.044 * i, 0.799, 0.079, 0.008, 0.003, 0.008)
  // Thread follows the guides down to the needle. A separate presser foot sits on the plate.
  for (const y of [1.047, 1.126]) drum(m, 0x674226, 0.086, y, 0, 0.026, 0.026, 0.006, 22)
  for (let j = 0; j < 12; j++)
    ring(m, 0xa61f18, 0.086, 1.052 + j * 0.006, 0, 0.022, 0.0017).rotation.x = Math.PI / 2
  line(
    m,
    0x8e2522,
    0.0008,
    [0.068, 1.094, 0],
    [-0.064, 1.058, 0.012],
    [-0.161, 1.045, 0.036],
    [-0.187, 0.935, 0.038],
    [-0.177, 0.801, 0],
  )
  box(m, 0x928779, -0.177, 0.798, 0, 0.106, 0.005, 0.09)
  box(m, 0x464642, -0.177, 0.807, 0, 0.026, 0.009, 0.043)
  box(m, 0x877d68, -0.191, 0.839, 0.012, 0.005, 0.06, 0.006)
  drum(m, 0xdacdb5, -0.177, 0.817, 0, 0.0012, 0.00068, 0.047)
  // Flared cast foot, handwheel spindle and the two tension discs.
  const nickel = 0xbeb5a0
  pot(m, 0x262321, 0.158, 0.791, 0, [
    [0, 0],
    [0.073, 0],
    [0.074, 0.006],
    [0.069, 0.014],
    [0.06, 0.018],
    [0.052, 0.03],
    [0.049, 0.058],
    [0, 0.058],
  ])
  for (const [x, r, len] of [
    [0.218, 0.018, 0.105],
    [0.27, 0.036, 0.029],
    [0.288, 0.024, 0.045],
    [0.315, 0.015, 0.021],
  ]) {
    drum(m, x === 0.315 ? nickel : black, x, 0.974, 0, r, r, len, 28).rotation.z = Math.PI / 2
  }
  for (const x of [0.277, 0.302]) ring(m, nickel, x, 0.974, 0, 0.083, 0.0028).rotation.y = Math.PI / 2
  for (const [z, r] of [
    [0.043, 0.022],
    [0.054, 0.018],
    [0.06, 0.018],
    [0.068, 0.008],
  ]) {
    drum(m, z === 0.054 ? black : nickel, -0.148, 0.966, z, r, r, 0.008, 28).rotation.x = Math.PI / 2
  }
  for (const side of [-1, 1]) {
    box(m, gold, 0.008, 0.796, side * 0.092, 0.487, 0.0015, 0.002)
    box(m, gold, side * 0.236, 0.796, 0, 0.002, 0.0015, 0.184)
    drum(m, nickel, -0.177 + side * 0.035, 0.8015, 0, 0.0032, 0.0032, 0.003, 12)
  }
  for (const x of [-0.115, 0.007, 0.125]) {
    for (const side of [-1, 1]) {
      line(
        m,
        gold,
        0.0013,
        [x, 0.797, 0.072],
        [x + side * 0.014, 0.797, 0.053],
        [x + side * 0.023, 0.797, 0.062],
        [x + side * 0.011, 0.797, 0.066],
      )
    }
  }
  for (const y of [0.897, 0.907, 1.02])
    ring(m, nickel, -0.177, y, 0, y > 1 ? 0.054 : 0.04, 0.0017).rotation.x = Math.PI / 2
  for (const x of [-0.12, -0.076, -0.032, 0.012, 0.056]) {
    const y = 1.019 + x * 0.041
    ball(m, gold, x, y, 0.045, 0.007, 0.005, 0.003)
    for (const sign of [-1, 1])
      line(
        m,
        gold,
        0.0014,
        [x, y, 0.045],
        [x + 0.008, y + sign * 0.008, 0.044],
        [x + 0.016, y, 0.046],
        [x + 0.008, y - sign * 0.007, 0.049],
        [x, y, 0.045],
      )
  }
  const b = frame(root, 'enamel-basin', w.x, 0, w.z)
  solid(b, 0, 0.404, 0, 0.425, 0.81, 0.425)
  const green = 0x2e6045
  for (const y of [0.17, 0.725]) ring(b, green, 0, y, 0, 0.213, 0.014).rotation.x = Math.PI / 2
  for (const d of [-1, 1]) line(b, green, 0.012, [d * 0.163, 0.01, 0.158], [d * 0.15, 1.41, 0.15])
  line(b, green, 0.012, [0, 0.01, -0.22], [0, 0.727, -0.21])
  line(b, green, 0.014, [-0.15, 1.41, 0.15], [0.15, 1.41, 0.15])
  box(b, 0xbac8bf, 0, 1.22, 0.126, 0.229, 0.401, 0.035)
  for (const y of [1.055, 1.073]) box(b, 0x326283, 0, y, 0.105, 0.228, 0.007, 0.006)
  pot(b, 0, 0, 0.687, 0, [
    [0, 0],
    [0.15, 0],
    [0.237, 0.137],
    [0.229, 0.137],
    [0.15, 0.01],
    [0, 0.01],
  ]).material = painted('#fff7e5', (c) => {
    c.font = 'bold 68px serif'
    c.fillStyle = '#ac1919'
    for (let i = 0; i < 6; i++) {
      c.fillText('囍', 85 * i, 118, 54)
      flower(c, 85 * i + 66, 89, 8, '#b51818')
    }
  })
  ring(b, 0xbb1717, 0, 0.826, 0, 0.233, 0.011).rotation.x = Math.PI / 2
  drum(b, 0, 0, 0.7, 0, 0.15, 0.15, 0.002, 48).material = painted('#fff7e5', (c) => {
    for (let i = 0; i < 2; i++) {
      oval(c, '#c62b18', 205, 166, 74, 43, -0.42)
      oval(c, '#e74b1f', 305, 153, 54, 18, 0.37)
      oval(c, '#e74b1f', 295, 115, 47, 19, -0.66)
      oval(c, '#161514', 166, 174, 8)
      c.translate(512, 512)
      c.rotate(Math.PI)
    }
  })
  drum(b, 0, 0, 0.759, 0, 0.185, 0.185, 0.003, 36).material = water
}
