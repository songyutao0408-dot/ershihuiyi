import { canvas, fill, gradient, stroke, oval, random, grain } from './paint.js'
import { DETAIL } from '../layout.js'

// Paint one continuous ceramic landscape, then grout it into square tiles.
export function lotusLake() {
  const { cols, rows } = DETAIL.tile
  const c = canvas(cols * 100, rows * 100),
    r = random(44)
  const patch = (col, pts) => {
    c.beginPath()
    for (const p of pts) c.lineTo(...p)
    c.fillStyle = col
    c.fill()
  }
  gradient(c, [
    [0, '#559ed0'],
    [0.44, '#fff1cb'],
    [0.455, '#a1cfc3'],
    [1, '#186494'],
  ])
  for (let j = 0; j < 11; j++) {
    const x = r() * 1100,
      y = 50 + r() * 200
    for (let i = 0; i < 19; i++) oval(c, '#fffdf42a', x + r() * 158, y - r() * 17, 5 + r() * 53, 3 + r() * 16)
  }
  for (let j = 0; j < 3; j++) {
    const pts = [[0, 370]]
    for (let i = 0; i <= 110; i++)
      pts.push([i * 10, 247 + j * 38 + Math.sin(i * 0.18 + j * 3) * 24 + Math.cos(i * 0.33) * 11 + r() * 10])
    patch(['#81a6b7', '#668e91', '#49796a'][j], [...pts, [1100, 370]])
  }
  for (let j = 0; j < 1300; j++) {
    const x = r() * 1100,
      y = 370 + r() * 430
    fill(c, j % 3 ? '#fffeca69' : '#3058775b', x, y, r() * 47, r() * 2)
  }
  function pavilion(x, y, s, n) {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    for (let i = 0; i < n; i++) {
      const w = 60 - i * 4
      fill(c, '#d08849', -w * 0.65, -44, w * 1.3, 44)
      for (let k = -2; k <= 2; k++) fill(c, '#56352a', k * w * 0.27 - 4, -38, 8, 37)
      const pts = [
        [-w, -52],
        [-w * 0.75, -46],
        [0, i === n - 1 ? -76 : -64],
        [w * 0.75, -46],
        [w, -52],
        [w * 0.83, -40],
        [-w * 0.83, -40],
      ]
      patch('#243f44', pts)
      stroke(c, '#fac666', 2, pts)
      if (i === n - 1)
        stroke(c, '#483832', 3, [
          [0, -70],
          [0, -96],
        ])
      c.translate(0, -54)
    }
    c.restore()
  }
  pavilion(890, 333, 0.54, 6)
  for (const [x, y, size] of [
    [160, 365, 265],
    [933, 364, 230],
    [600, 424, 164],
  ]) {
    oval(c, '#b0bb78', x, y + 9, size, 11)
    for (let i = 0; i < 130; i++) {
      const dx = r() * 2 - 1
      oval(
        c,
        ['#336a52', '#406c40', '#608c45', '#90a84f'][i % 4],
        x + dx * size,
        y - 37 * r() * (1 - dx * dx),
        5 + r() * 14,
        6 + r() * 18,
      )
    }
    oval(c, '#4c753e', x, y, size, 7)
    for (let i = 0; i < 40; i++)
      fill(c, '#507b5849', x + (r() * 2 - 1) * size, y + 10 + r() * 29, 42 * r(), 3)
  }
  pavilion(597, 405, 1.14, 1)
  for (let i = 0; i < 30; i++) {
    const x = 10 + i * 16,
      y = 14 + i * 0.09
    const pts = []
    for (let j = 0; j < 21; j++)
      pts.push([x + Math.sin(j * 0.3) * 18 + j * 3, y + j * (12 + 5 * Math.sin(i * 0.8)) - i * 4])
    stroke(c, '#325f39', 2, pts)
    for (const [a, b] of pts) oval(c, i % 2 ? '#407d40' : '#78a541', a + 4, b, 4, 13, 0.55)
  }
  stroke(c, '#564730', 16, [
    [0, 85],
    [110, 63],
    [212, 12],
    [355, -10],
  ])
  for (const [x, y, flip] of [
    [463, 505, 1],
    [564, 525, -1],
  ]) {
    c.save()
    c.translate(x, y)
    c.scale(flip, 1)
    oval(c, '#fefce7', 0, 0, 31, 12, -0.12)
    c.beginPath()
    c.moveTo(19, 0)
    c.bezierCurveTo(30, -9, 7, -42, 34, -36)
    c.strokeStyle = '#ffffed'
    c.lineWidth = 7
    c.stroke()
    oval(c, 'white', 34, -36, 6, 5)
    oval(c, 'black', 35, -37, 1.5)
    patch('#dc671e', [
      [39, -38],
      [49, -33],
      [39, -33],
    ])
    fill(c, '#fff6e998', -34, 14, 66, 2)
    c.restore()
  }
  for (let i = 0; i < 115; i++) {
    const x = r() * 1100,
      y = 600 + r() * 217,
      d = (y - 480) / 6
    const g = c.createLinearGradient(0, y - d, 0, y + d)
    g.addColorStop(0, '#b5ce54')
    g.addColorStop(1, '#116044')
    oval(c, g, x, y, d, d * 0.52)
    for (let j = 0; j < 9; j++)
      stroke(c, '#ecf59969', 1, [
        [x, y],
        [x + Math.cos(j * 0.7) * d * 0.88, y + Math.sin(j * 0.7) * d * 0.44],
      ])
  }
  for (const [x, y, s] of [
    [93, 567, 0.9],
    [251, 650, 1.2],
    [405, 604, 0.74],
    [707, 589, 1.05],
    [945, 485, 1.22],
    [1020, 652, 1.48],
    [632, 722, 0.8],
  ]) {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    stroke(c, '#4e782d', 5, [
      [0, 0],
      [-6, 60],
      [0, 143],
    ])
    for (let a = -3; a <= 3; a++) {
      c.save()
      c.rotate(0.41 * a)
      const g = c.createLinearGradient(0, -54, 0, 0)
      g.addColorStop(0, '#d82165')
      g.addColorStop(1, '#ffe7d5')
      c.beginPath()
      c.moveTo(0, 0)
      c.quadraticCurveTo(-23, -18, 0, -54)
      c.quadraticCurveTo(23, -18, 0, 0)
      c.fillStyle = g
      c.fill()
      c.restore()
    }
    oval(c, '#fbc145', 0, -4, 11, 4)
    c.restore()
  }
  grain(c, 0.26)
  for (let i = 0; i <= cols; i++) fill(c, '#fffcee', 100 * i - 1.5, 0, 3, 800)
  for (let i = 0; i <= rows; i++) fill(c, '#fffcee', 0, 100 * i - 1.5, 1100, 3)
  return c
}
