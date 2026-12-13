import { canvas, random, texture, grain, fill, stroke, oval, gradient, wash, crack } from './paint.js'
import { DETAIL as D, KITCHEN as K, NORTH_HOUSE as N } from '../layout.js'

function bricks(c, floor = false) {
  const r = random(72),
    h = c.canvas.height / 20,
    w = c.canvas.width / 10
  fill(c, floor ? '#887363' : '#cec5b4')
  for (let j = 0; j < 20; j++)
    for (let i = -1; i < 10; i++) {
      const x = (i + (j % 2) * 0.5) * w,
        y = j * h
      const v = r() * 23 - 10
      fill(c, `rgb(${193 + v},${146 + v + r() * 12},${127 + v + r() * 13})`, x + 1, y + 1, w - 2, h - 2)
      fill(c, '#68362364', x + 1, y + 1, w - 2, 1.5)
      fill(c, '#fff6d661', x + 1, y + h - 2, w - 2, 1)
      for (let n = 0; n < 14; n++)
        oval(
          c,
          r() < 0.65 ? '#f1e7ce88' : '#6a534063',
          x + r() * w,
          y + (r() < 0.5 ? 1 : h - 1),
          r() * 4,
          r() * 2,
        )
      if (r() < 0.16) crack(c, r, x + r() * w, y, 5)
    }
}
function timber(c, r) {
  fill(c, '#966039')
  for (let i = 0; i < 1000; i++) {
    const x = r() * 512,
      y = r() * 1024
    const points = []
    for (let j = 0; j < 21; j++) points.push([x + 2 * Math.sin((y + j * 9) / 52 + x * 0.13) + r(), y + j * 9])
    stroke(c, r() < 0.4 ? '#edbf7a40' : '#341e133f', r() * 2, points)
  }
  for (let i = 0; i < 15; i++) {
    const x = r() * 512,
      y = r() * 1024
    for (let n = 6; n > 0; n--) oval(c, n % 2 ? '#47251088' : '#b9774580', x, y, 1.6 * n, 4 * n)
  }
}
function earth(c, r) {
  fill(c, '#b29672')
  for (let i = 0; i < 10; i++) {
    const y = i * 102.4
    fill(c, i % 2 ? '#6745231a' : '#fff5d50a', 0, y, 1024, 102)
    stroke(
      c,
      '#60481b36',
      2,
      Array.from({ length: 80 }, (_, j) => [j * 13, y + r() * 6]),
    )
  }
  for (let i = 0; i < 95; i++) {
    const x = r() * 1024,
      y = r() * 38
    wash(c, x, y, 24, '#62412766')
    fill(c, '#693b2429', x, y, 2 + r() * 6, 60 + r() * 420)
    if (i % 6 === 0) crack(c, r, x, y, 15 + r() * 55)
  }
  for (let i = 0; i < 4600; i++) {
    const x = r() * 1024,
      y = r() * 1024
    stroke(c, i % 2 ? '#fff0b660' : '#62422378', 1.4, [
      [x, y],
      [x + 8 * r(), y + 5 * r() - 2],
    ])
  }
  gradient(c, [
    [0, '#402b1966'],
    [0.12, '#52311800'],
    [0.76, '#75350000'],
    [1, '#4d342684'],
  ])
}
function kitchen(c, side, inside, brick) {
  const r = random(35 + side.charCodeAt(0)),
    { width: w, height: h } = c.canvas
  const along = side === 'e' || side === 'w'
  const a0 = along ? K.rect.z0 : K.rect.x0
  const scale = w / ((along ? K.rect.z1 : K.rect.x1) - a0)
  const sy = h / K.height
  for (let x = 0; x < w; x += scale * brick.w)
    for (let y = h; y > 0; y -= sy * brick.h)
      c.drawImage(brick.map.image, x, y - sy * brick.h, scale * brick.w, sy * brick.h)
  const lime = canvas(w, h)
  fill(lime, inside ? '#bfc0c0' : '#c4a987')
  if (inside) fill(lime, '#797d80', 0, h - (K.inside.dado + K.floor) * sy, w, sy * (K.inside.dado + K.floor))
  for (let i = 0; i < 22; i++) crack(lime, r, r() * w, r() * h, 9 + r() * 46)
  const mask = canvas(w, h)
  const patches = inside
    ? K.inside.peel.filter((p) => p.wall === side)
    : K.outside.plaster[side] || K.outside.plaster.e
  for (const p of patches) {
    const l = ((p.a0 ?? p.z0 ?? p.x0) - a0) * scale,
      b = h - p.y0 * sy
    const right = ((p.a1 ?? p.z1 ?? p.x1) - a0) * scale,
      t = h - p.y1 * sy
    const cx = (l + right) / 2,
      cy = (t + b) / 2
    mask.beginPath()
    for (let i = 0; i < 220; i++) {
      const a = (i * Math.PI) / 110,
        dx = Math.cos(a),
        dy = Math.sin(a)
      const rad =
        (0.88 + r() * 0.22 + 0.08 * Math.sin(7 * a) + 0.07 * Math.cos(13 * a)) /
        Math.pow(dx ** 4 + dy ** 4, 0.25)
      mask.lineTo(cx + (dx * rad * (right - l)) / 2, cy + (dy * rad * (b - t)) / 2)
    }
    mask.fill()
  }
  if (inside) {
    // A thin strip of the rough base coat remains around each broken edge.
    mask.globalCompositeOperation = 'source-in'
    fill(mask, '#938675')
    mask.globalCompositeOperation = 'source-over'
    for (const [dx, dy] of [
      [-4, 1],
      [2, -3],
      [0, 4],
    ])
      lime.drawImage(mask.canvas, dx, dy)
  }
  lime.globalCompositeOperation = inside ? 'destination-out' : 'destination-in'
  lime.drawImage(mask.canvas, 0, 0)
  c.save()
  c.shadowColor = '#3b2b1a'
  c.shadowBlur = 5
  c.shadowOffsetY = 4
  c.drawImage(lime.canvas, 0, 0)
  c.restore()
  if (inside && (side === 'n' || side === 'w')) {
    wash(c, 0.64 * scale, sy * 0.6, 1.62 * sy, '#18120eef')
    for (let j = 0; j < 72; j++)
      wash(c, scale * (0.27 + r() * 0.96), sy * r() * 1.22, sy * (0.08 + r() * 0.38), '#1a141132')
  }
  if (!inside) {
    gradient(c, [
      [0, '#21190fed'],
      [0.25, '#36251525'],
      [0.52, '#40231500'],
      [1, '#55392259'],
    ])
    for (let i = 0; i < 150; i++) fill(c, '#27181020', w * r(), 0, r() * 5, sy * (0.15 + r() * 0.72))
  }
}
export function materials() {
  const library = {}
  const r = random(312)
  function make(id, w, h, pw, ph, draw, relief = 0.006, rough = 0.94) {
    const c = canvas(pw, ph)
    draw(c)
    grain(c, { wood: 0.55, brick: 0.54, cement: 0.57, soil: 0.65, yard: 0.5, floor: 0.52 }[id] ?? 0.78)
    const reliefMap = texture(c, false)
    library[id] = {
      w,
      h,
      map: texture(c),
      bumpMap: reliefMap,
      bumpScale: relief,
      roughness: rough,
      roughnessMap: reliefMap,
    }
  }
  make('brick', D.brick[0] * 10, D.brick[1] * 20, 1024, 640, (c) => bricks(c))
  make('floor', D.brick[0] * 10, D.floorPitch * 20, 768, 768, (c) => bricks(c, true))
  make('soil', 4, 2.2, 1024, 1024, (c) => earth(c, r), 0.018)
  make('wood', 0.52, 2, 512, 1024, (c) => timber(c, r))
  make('ochre', 0.52, 2, 512, 1024, (c) => {
    timber(c, random(683))
    fill(c, '#c79956a6')
    for (let j = 0; j < 8; j++) wash(c, 64 * j, 520, 60, '#53472d28')
  })
  make('plank', 0.52, 2, 512, 1024, (c) => {
    timber(c, r)
    gradient(c, [
      [0, '#3b211550'],
      [0.4, '#ffc95025'],
      [0.8, '#32180f4a'],
      [1, '#110703ad'],
    ])
  })
  make('straw', 1, 1, 384, 384, (c) => {
    fill(c, '#967349')
    for (let i = 0; i < 2400; i++) {
      const x = r() * 384,
        y = r() * 384
      stroke(c, i % 3 ? '#d6b972' : '#654b2e', r() * 3, [
        [x, y],
        [x + 60 * r() - 30, y + 60 * r() - 30],
      ])
    }
  })
  make(
    'yard',
    8,
    8,
    1024,
    1024,
    (c) => {
      fill(c, '#c4a577')
      for (let i = 0; i < 10500; i++)
        oval(c, i % 3 ? '#70563c65' : '#ffddaf79', r() * 1024, r() * 1024, r() * 1.5, r(), r() * 3)
    },
    0.015,
  )
  make('cement', 1.8, 1.8, 512, 512, (c) => {
    fill(c, '#b7afa1')
    for (let i = 0; i < 1800; i++) oval(c, '#51433369', r() * 512, r() * 512, r() * 1.6)
    for (let i = 0; i < 4; i++) crack(c, r, r() * 512, r() * 512, 16)
  })
  make('lime', 3, N.height, 768, 896, (c) => {
    fill(c, '#e1d7bd')
    fill(c, '#9a978e', 0, 896 * (1 - (N.floor + 0.55) / N.height), 768, 400)
    for (let i = 0; i < 40; i++) wash(c, r() * 768, r() * 896, 77, '#90735555')
  })
  make('plinth', 2, N.plinth, 768, 144, (c) => {
    fill(c, '#aaa499')
    for (let i = 0; i < 420; i++)
      oval(c, i % 2 ? '#624a3488' : '#f7f3dc8c', r() * 768, 144 - r() ** 2 * 135, r() * 5, r() * 3)
    gradient(c, [
      [0, '#45332700'],
      [1, '#4f392780'],
    ])
  })
  make('step', 2.5, 0.9, 1024, 384, (c) => {
    c.drawImage(library.brick.map.image, 0, 0, 1024, 384)
    const lime = canvas(1024, 384)
    fill(lime, '#ccc0a7')
    lime.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 25; i++) {
      const x = r() * 1024,
        y = Math.round(r() * 6) * 64
      for (let j = 0; j < 55; j++) oval(lime, 'black', x + r() * 70, y + r() * 14, 8 * r(), 8 * r())
    }
    c.drawImage(lime.canvas, 0, 0)
  })
  make(
    'rust',
    1.18,
    2,
    512,
    896,
    (c) => {
      fill(c, '#33554b')
      for (let i = 0; i < 165; i++) {
        const x = r() * 512,
          y = r() * 896
        for (let j = 0; j < 80; j++)
          oval(c, r() > 0.5 ? '#713b20b0' : '#9e5436bd', x + 25 * r(), y + 38 * r(), 7 * r(), 10 * r())
      }
      gradient(c, [
        [0, '#55290900'],
        [0.7, '#7d310e16'],
        [1, '#592006c0'],
      ])
    },
    0.009,
    0.78,
  )
  make(
    'plastic',
    0.8,
    0.7,
    384,
    336,
    (c) => {
      fill(c, '#d5d1b9')
      for (let i = 0; i < 38; i++) {
        const x = r() * 384
        stroke(c, '#ffffff66', 2, [
          [x, 0],
          [x + r() * 12, 125],
          [x - r() * 11, 336],
        ])
      }
    },
    0.014,
    0.48,
  )
  for (const side of 'news')
    for (const inside of [true, false]) {
      const w = side === 'e' || side === 'w' ? K.rect.z1 - K.rect.z0 : K.rect.x1 - K.rect.x0
      make((inside ? 'in' : 'out') + side, w, K.height, w * 198, 460, (c) =>
        kitchen(c, side, inside, library.brick),
      )
    }
  make(
    'pump-green',
    0.63,
    1,
    384,
    512,
    (c) => {
      fill(c, '#204d41')
      for (let i = 0; i < 105; i++) {
        const x = 384 * r(),
          y = 512 * r()
        for (let j = 0; j < 21; j++)
          oval(c, j % 2 ? '#944422b9' : '#67361dba', x + r() * 19, y + r() * 22, 1 + 4 * r(), 1 + 6 * r())
      }
      for (let i = 0; i < 130; i++) fill(c, '#e7d3aa64', r() * 384, r() * 512, 1, r() * 11)
    },
    0.004,
    0.67,
  )
  make(
    'pottery',
    1,
    1,
    256,
    384,
    (c) => {
      fill(c, '#41281e')
      for (let i = 0; i < 140; i++) fill(c, '#eab78716', 0, 384 * r(), 256, 1 + r())
      for (let i = 0; i < 80; i++) oval(c, '#1a0b0a26', 256 * r(), 384 * r(), r() * 4, r() * 25)
    },
    0.002,
    0.4,
  )
  return library
}
