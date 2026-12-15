import { Batch, v } from '../trees/geometry.js'
import { WEST_ROOM as W, NORTH_HOUSE } from '../layout.js'
import { canvas, fill, random, grain, wash, oval } from '../textures/paint.js'
import { water } from '../well/pump.js'
import { black, painted } from './craft.js'
import { CylinderGeometry, InstancedMesh, Matrix4 } from 'three'

export function workshop(root, { frame, box, ball, drum, solid, line, pot, ring, face, paint }) {
  const rand = random(748),
    wax = 0xffefd0
  const { height: h, rimRadius: r, baseRadius: b, bellyRadius: R } = W.vat
  const vat = frame(root, 'indoor-vat', 6.24, 0, 4.125)
  solid(vat, 0, h / 2, 0, 0.56, h, 0.56)
  pot(vat, 'pottery', 0, 0, 0, [
    [0, 0],
    [b, 0],
    [R, 0.44],
    [R - 0.011, 0.56],
    [r, h - 0.05],
    [r + 0.01, h],
    [r - 0.02, h],
    [r - 0.032, h - 0.064],
    [b, 0.08],
  ])
  drum(vat, 0, 0, 0.61, 0, 0.261, 0.261, 0.002).material = water
  for (let i = 0; i < 4; i++)
    box(
      vat,
      'wood',
      0,
      0.72,
      0.041 + i * 0.07,
      Math.sqrt(0.089 - (0.041 + i * 0.07) ** 2) * 2,
      0.027,
      0.067,
    )
  const { length: l, depth: d } = W.candles
  for (const X of [7.01, 7.83]) {
    const g = frame(root, 'candle-mould', X, 0, 4.31)
    solid(g, 0, 0.41, 0, l, 0.82, d)
    for (const x of [-0.346, 0.346])
      for (const z of [-0.12, 0.12]) box(g, black, x, 0.204, z, 0.041, 0.408, 0.036)
    for (const y of [0.12, 0.345]) box(g, black, 0, y, 0, 0.773, 0.027, d)
    box(g, 0x735930, 0, 0.578, 0.027, l - 0.012, 0.44, d - 0.06)
    const shell = box(g, 0, 0, 0.578, -0.142, l, 0.44, 0.015)
    shell.rotation.x = -0.113
    shell.material = painted(
      '#916d30',
      (c, r) => {
        for (let i = 0; i < 200; i++) {
          const x = r() * 512,
            n = r() ** 3 * 468
          fill(c, '#53401d88', x - 1, 0, 6, n + 6)
          fill(c, '#fbeac388', x, 0, 4, n)
          oval(c, '#fff2cdad', x + 2, n, 3, 7)
        }
      },
      0.35,
    )
    box(g, X < 7.5 ? 0xc5a75a : 0x575449, 0, 0.808, 0, l, 0.032, d)
    const drips = new Batch()
    for (let i = 0; i < 53; i++) {
      const x = (i / 53 - 0.49) * (l - 0.018),
        y = 0.79 - 0.37 * (0.5 + 0.5 * Math.sin(i * 14 + X)) ** 3
      const p = (h, offset = 0) =>
        v(x + 0.003 * Math.sin(28 * h + i) + offset, h, -0.155 + 0.114 * (0.58 - h))
      const color = i % 3 ? 0xd5ad69 : 0xe3c890
      drips.tube([p(0.804), p((0.804 + y) / 2, 0.002), p(y)], [0.004, 0.002, 0.003], color, 6)
      drips.oval(p(y), 0.004, 0.008, 0.004, color, 6)
    }
    drips.build(g, 'wax-runs')
    const heads = new InstancedMesh(new CylinderGeometry(0.009, 0.012, 1, 10), paint(wax), 72)
    g.add(heads)
    heads.name = 'wax-heads'
    for (let i = 0; i < 72; i++) {
      const height = 0.025 + rand() * 0.073
      heads.setMatrixAt(
        i,
        new Matrix4()
          .makeScale(1, height, 1)
          .setPosition(((i % 24) - 11.5) * 0.031, 0.822 + height / 2, (Math.floor(i / 24) - 1) * 0.078),
      )
    }
  }
  line(
    root,
    black,
    0.013,
    [6.7, 0.73, 4.25],
    [6.63, 1.61, 4.48],
    [6.58, 1.77, 4.49],
    [6.425, 1.52, 4.413],
    [6.5, 1.056, 4.45],
  )
  drum(root, black, 6.59, 1.756, 4.47, 0.016, 0.016, 0.09).rotation.x = Math.PI / 2
  const stove = frame(root, 'wax-stove', 8.406, 0, 4.248)
  solid(stove, 0, 0.27, 0, 0.36, 0.54, 0.36)
  drum(stove, 0x5f3930, 0, 0.25, 0, 0.188, 0.178, 0.48)
  for (const y of [0.058, 0.476]) ring(stove, black, 0, y, 0, 0.18, 0.017).rotation.x = Math.PI / 2
  box(stove, black, 0, 0.132, -0.178, 0.11, 0.103, 0.027)
  pot(stove, 0xaca69c, 0, 0.491, 0, [
    [0, 0],
    [0.145, 0],
    [0.193, 0.186],
    [0.185, 0.186],
    [0.131, 0.013],
    [0, 0.013],
  ])
  drum(stove, wax, 0, 0.618, 0, 0.175, 0.175, 0.01)
  for (const i of [-1, 1]) ring(stove, black, i * 0.18, 0.639, 0, 0.04, 0.009)
  drum(stove, 0x918575, -0.233, 0.093, -0.356, 0.073, 0.097, 0.18)
  line(stove, 0x918575, 0.018, [-0.28, 0.066, -0.356], [-0.34, 0.125, -0.356], [-0.39, 0.24, -0.356])
  ring(stove, black, -0.145, 0.109, -0.356, 0.063, 0.009)
  for (let i = 0; i < 18; i++)
    ball(
      root,
      0xe4d4b8,
      6.8 + rand() * 1.45,
      0.006,
      3.76 + rand() * 0.38,
      rand() * 0.094,
      0.007,
      rand() * 0.06,
    )
  // Mask out the exact south window opening.
  const c = canvas(512),
    { w, h: H, d: D } = W.size,
    x0 = W.partition.x + W.partition.thickness / 2
  for (let i = 0; i < 95; i++) wash(c, rand() * 512, rand() ** 2 * 421, 88 + 100 * rand(), '#241e1624')
  grain(c, 0.31)
  const win = NORTH_HOUSE.rooms[0].windows.find((o) => o.inner)
  c.clearRect(
    ((win.x - W.origin.x - win.width / 2 - x0) / (w - x0)) * 512,
    (1 - (win.sill + win.height) / H) * 512,
    (win.width / (w - x0)) * 512,
    (win.height / H) * 512,
  )
  // Rear of the plane faces into the room, so UVs still run west to east.
  face(root, c, (x0 + w) / 2, H / 2, D - 0.006, w - x0, H)
  const ceiling = canvas(512)
  fill(ceiling, '#e5dcc6')
  for (let i = 0; i < 52; i++) wash(ceiling, 370 + rand() * 160, rand() * 54, 84, '#1e1b1936')
  const lime = face(root, ceiling, w / 2, H - 0.003, D / 2, w, D)
  lime.rotation.x = Math.PI / 2
  lime.userData.layer = 'roof'
}
