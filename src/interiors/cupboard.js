import { MeshStandardMaterial } from 'three'
import { WEST_ROOM as W } from '../layout.js'
import { oval, stroke } from '../textures/paint.js'
import { gold, painted, flower, porcelain, clock } from './craft.js'

export function cupboard(root, k) {
  const { frame, solid, box, drum, ring, pot } = k
  function finish(bird = false) {
    return painted(
      '#83ac93',
      (c, r) => {
        for (let i = 0; i < 45; i++) {
          const x = i % 2 ? 512 * r() : r() * 510,
            y = i % 2 ? (i % 3 ? 5 : 506) : r() * 512
          oval(c, '#eee1b9', x, y, 2 + r() * 5, r() * 4)
          oval(c, '#83482d', x, y, r() * 3, r() * 2)
        }
        if (!bird) return
        for (let i = 0; i < 4; i++) {
          let x = 250,
            y = 345
          for (let j = 0; j < 7; j++) {
            const nx = x + 75 * (r() - 0.15),
              ny = y - r() * 80
            stroke(c, '#3e2d1b', 9 - j, [
              [x, y],
              [nx, ny],
            ])
            if (j > 1) flower(c, nx, ny, 6, j % 2 ? '#c53738' : '#fff8da')
            x = nx
            y = ny
          }
        }
        oval(c, '#26272c', 228, 287, 47, 22, -0.55)
        oval(c, '#f5f3da', 238, 290, 31, 13, -0.55)
        oval(c, '#161b20', 259, 254, 16)
        stroke(c, '#191929', 13, [
          [209, 290],
          [99, 372],
        ])
        stroke(c, '#16191a', 5, [
          [266, 251],
          [294, 258],
        ])
        oval(c, '#fff', 263, 252, 3)
      },
      0.32,
    )
  }
  const paint = finish()
  let alarm
  for (const [name, { z0, w, h, d }] of Object.entries(W.cabinets)) {
    const g = frame(root, name, W.size.w, 0, z0 + w / 2, -Math.PI / 2)
    const panel = (...args) => {
      const o = box(g, 0, ...args)
      o.material = paint
      return o
    }
    solid(g, 0, h / 2, d / 2, w, h, d)
    for (const side of [-1, 1]) {
      panel(side * (w / 2 - 0.022), h / 2, d / 2, 0.044, h, d)
      panel(side * (w / 2 - 0.06), 0.065, d - 0.05, 0.071, 0.13, 0.073)
    }
    panel(0, h / 2, 0.03, w, h - 0.12, 0.055)
    panel(0, h - 0.026, d / 2, w + 0.018, 0.052, d + 0.02)
    panel(0, 0.1, d / 2, w, 0.052, d)
    if (name === 'wardrobe') {
      for (const [lo, hi] of [
        [0.15, 1.207],
        [1.262, 1.78],
      ]) {
        for (const side of [-1, 1]) panel(side * 0.356, (lo + hi) / 2, d + 0.005, 0.022, hi - lo, 0.013)
        for (const y of [lo, hi]) panel(0, y, d + 0.005, 0.734, 0.023, 0.013)
      }
      for (const y of [0.25, 1.1, 1.4, 1.68]) {
        drum(g, 0x906d37, -0.39, y, d + 0.012, 0.005, 0.005, 0.08)
        for (const dy of [-0.021, 0.021])
          drum(g, 0x46341f, -0.382, y + dy, d + 0.011, 0.0025, 0.0025, 0.004, 8).rotation.x = Math.PI / 2
      }
      panel(0, 0.68, d / 2, w - 0.082, 1.09, d)
      panel(0, 1.52, d / 2, w - 0.082, 0.554, d).material = finish(true)
      for (const y of [0.25, 1.1, 1.4, 1.68]) box(g, gold, -0.39, y, d, 0.032, 0.072, 0.018)
      for (const y of [0.93, 1.36])
        drum(g, gold, 0.31, y, d, 0.018, 0.018, 0.034).rotation.x = Math.PI / 2
    } else {
      for (const side of [-1, 1]) {
        panel(side * 0.25, 0.284, d / 2, 0.49, 0.31, d)
        drum(g, gold, side * 0.05, 0.36, d, 0.012, 0.012, 0.024).rotation.x = Math.PI / 2
        box(g, 0, side * 0.246, 0.68, d, 0.495, 0.438, 0.006).material = new MeshStandardMaterial({
          color: 0x92cec5,
          opacity: 0.22,
          transparent: true,
          depthWrite: false,
          roughness: 0.12,
        })
      }
      for (const y of [0.461, 0.884]) panel(0, y, d + 0.007, w - 0.076, 0.019, 0.022)
      for (const side of [-1, 1]) panel(side * 0.009, 0.679, d + 0.008, 0.012, 0.435, 0.012)
      for (const y of [0.46, 0.689]) {
        panel(0, y - 0.012, d / 2, w, 0.024, d)
        for (let j = 0; j < 5; j++) {
          const x = (j - 2) * 0.194,
            r = j === 4 ? 0.046 : 0.085
          for (let i = 0; i < (j % 2 ? 4 : 1); i++) {
            const Y = y + i * 0.023,
              H = j % 2 ? 0.031 : 0.086
            pot(g, porcelain, x, Y, 0.317, [
              [0, 0],
              [0.026, 0],
              [0.03, 0],
              [0.032, 0.003],
              [0.033, 0.008],
              [(r + 0.037) * 0.5, H * 0.34],
              [r * 0.91, H * 0.75],
              [r, H],
              [r - 0.006, H],
              [0.03, 0.009],
              [0, 0.009],
            ])
            ring(g, j % 2 ? 0x315786 : 0xaa4038, x, Y + H, 0.317, r, 0.003).rotation.x = Math.PI / 2
          }
        }
      }
      alarm = clock(g, 0.23, h + 0.09, 0.323, 0.083, k)
    }
  }
  return alarm
}
