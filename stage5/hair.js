import { edge, smooth } from './hairline.js'
import { swept } from './swept.js'
import { Batch, tau, v, tint } from '../src/trees/geometry.js'
import { canvas, texture, fill, random } from '../src/textures/paint.js'
import data from './profiles.json' with { type: 'json' }
import { unpack } from './skin.js'
const { floor, PI, sin, cos, abs, exp, min, max } = Math
const blend = (x, y, t) => x + t * (y - x)
function ribbon(b, path, width, color) {
  const start = b.points.length / 3
  for (let j = 0; j < path.length; j++) {
    const p = path[j],
      t = j / (path.length - 1)
    const dir = path[min(path.length - 1, j + 1)].clone().sub(path[max(0, j - 1)])
    const across = dir
      .cross(p)
      .normalize()
      .multiplyScalar(width * (1 - t ** 3 * 0.98))
    const ink = color.clone().multiplyScalar(0.65 + 0.53 * sin(PI * t))
    for (const s of [-1, 1]) b.vertex(p.clone().addScaledVector(across, s), ink, 0.02, 0.98)
    const k = start + 2 * j
    if (j) b.indices.push(k - 2, k - 1, k, k - 1, k + 1, k)
  }
}
export function comb(head, id) {
  const bob = id === 'mother',
    girl = id === 'girl',
    little = id === 'rider'
  const cap = unpack(data[id].cap),
    b = new Batch(),
    r = random(47 + id.length)
  function radius(a, h) {
    const x = (a / tau + 2.5) * 96,
      y = min(50.999, (h / 2.53) * 51)
    const sample = (j) =>
      blend(cap[j * 96 + (floor(x) % 96)], cap[j * 96 + ((floor(x) + 1) % 96)], x % 1)
    return blend(sample(floor(y)), sample(floor(y) + 1), y % 1) / 100
  }
  if (id === 'father') return swept(head, radius)
  const crop = id === 'pusher'
  const seed = { rider: 723, pusher: 134, mother: 846, girl: 118 }[id]
  const roll = random(seed)
  const length = (a) =>
    bob
      ? blend(edge(id, a), 2.23 + 0.032 * sin(11 * a) + 0.015 * sin(23 * a), smooth(abs(a), 0.625, 1.05))
      : edge(id, a)
  // A disk maps continuously across the crown. The bob gradually leaves the skull
  // over the ears and curves back in at the hem. The fringe stays above the eyes.
  function point(a, h, lift = 0) {
    const side = smooth(abs(a), 0.67, 1.25),
      fringe = (1 - side) * smooth(h, 0.68, 1.19)
    const drape = bob ? side * smooth(h, 1.14, 2.21) : 0
    const polar = blend(h, min(1.545, h), drape)
    const tip = length(a) - h
    const locks = sin(19 * a + 3 * h) + 0.53 * sin(a * 32 - 5 * h) + 0.26 * sin(a * 56 + h)
    const loft = (little ? 10 : crop ? 6 : bob ? 12 : 6.2) + 1.2 * locks * sin(h)
    const sleeve = bob ? side * (9 * smooth(h, 0.97, 1.54) - 10 * smooth(h, 1.82, 2.26)) : 0
    const thickness = loft * smooth(tip, -0.04, 0.53) + sleeve + fringe * (crop ? 1.4 : 4.7)
    const d = radius(a, polar) + thickness + lift + 1.24
    const y = 6 + d * cos(polar) - drape * (55 + 2.21 * locks)
    return v((d - 4.6 * drape) * sin(polar) * sin(a), y, -6 + d * sin(polar) * cos(a)).multiplyScalar(
      0.001,
    )
  }
  const n = 156,
    m = 33
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const a = (i / n - 0.5) * tau,
        k = j * (n + 1) + i
      const h = (j / m) * (length(a) - 0.031 + 0.009 * sin(a * 53))
      const y = h * cos(a),
        x = h * sin(a)
      const color = tint(0xffffff, 0.91 + 0.12 * roll() + 0.065 * sin(12 * a + 3 * h))
      b.vertex(point(a, h), color, 0.5 + x / 4.96, 0.5 - y / 4.96)
      if (i && j) b.indices.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1)
    }
  // Local tufts turn towards the part on the boys, down towards the cheeks on
  // the bob and around the back of the head towards the ponytail.
  function lean(a, h) {
    const front = 1 - smooth(abs(a), 0.61, 1.42)
    const bend = little ? 0.32 : crop ? -0.61 : bob ? -0.105 : 0.13
    const gather = girl ? Math.sign(a) * 0.66 * smooth(abs(a), 0.66, 1.47) : 0
    return bend * front + gather + 0.093 * sin(5 * a + h * 3)
  }
  for (let i = 0; i < 810; i++) {
    const ends = i < 475
    const a = (roll() - 0.5) * tau
    const near = abs(a) < 0.83
    const reach = near ? (crop ? 0.084 : little ? 0.129 : 0.081) : 0.064
    const tip = ends ? (roll() - 0.33) * reach : -0.057 - roll() * 0.68 * length(a)
    const span = (ends ? 0.19 : 0.28) + roll() * (little ? 0.46 : crop ? 0.31 : 0.59)
    const lift = 0.36 + roll() ** 2 * (little ? 2.9 : bob ? 2.12 : 1.65)
    const curve = lean(a, length(a)) + 0.28 * (roll() - 0.5)
    for (let q = 0; q < (ends ? 5 : 3); q++) {
      const center = a + 0.052 * (roll() - 0.5)
      const finish = tip + (roll() - 0.5) * 0.046
      const l = span * (0.8 + 0.4 * roll()),
        path = []
      const steps = ends ? 7 : 9
      for (let j = 0; j <= steps; j++) {
        const t = j / steps
        const dir = center - curve * l * (1 - t) + 0.009 * sin(t * 6 + a * 13)
        const k = Math.atan2(sin(dir), cos(dir))
        const h = max(0.01, length(k) + finish - l * (1 - t))
        const extra = lift * sin(t * PI) + 0.44 + (ends && near ? 1.22 * t : 0)
        path.push(point(k, h, extra))
      }
      const silver = bob && roll() < 0.026
      const col = silver ? 0x655d55 : roll() < 0.32 ? 0x433630 : roll() < 0.56 ? 0x1b1818 : 0x2e2624
      ribbon(
        b,
        path,
        (0.000124 + 0.00022 * roll()) * (silver ? 0.59 : 1),
        tint(col, 0.68 + 0.55 * roll()),
      )
    }
  }
  // A second staggered fringe breaks up the silhouette over the forehead.
  for (let group = 0; group < 67; group++) {
    const a = (group / 66 - 0.5) * 1.64 + 0.019 * roll()
    const reach = (little ? 0.121 : crop ? 0.091 : 0.073) * (0.44 + 0.78 * roll())
    const turn = lean(a, 1.15)
    for (let q = 0; q < 6; q++) {
      const k = a + 0.047 * (roll() - 0.5),
        tip = reach * (0.7 + 0.44 * roll())
      const path = []
      for (let j = 0; j <= 8; j++) {
        const t = j / 8,
          angle = k - turn * 0.51 * (1 - t) + 0.012 * sin(a * 11 + t * 5)
        path.push(point(angle, edge(id, angle) + tip * t - 0.34 * (1 - t), 1.52 + 1.61 * sin(t * PI)))
      }
      ribbon(
        b,
        path,
        0.00018 + roll() * 0.00019,
        tint(q === 1 ? 0x423832 : 0x211d1c, 0.55 + 0.6 * roll()),
      )
    }
  }
  // Fine locks at the front of the bob turn in towards the cheek below the ear.
  if (bob)
    for (const s of [-1, 1])
      for (let j = 0; j < 152; j++) {
        const a = 1.01 + roll() * 0.38
        const path = [],
          span = 0.66 + roll() * 0.52
        const shift = 0.04 + 0.13 * roll()
        const tip = 1.92 + roll() * 0.29
        for (let q = 0; q <= 12; q++) {
          const t = q / 12
          const k = s * (a - shift * t + 0.023 * sin(6 * t + a * 8))
          const h = min(length(k) + 0.06, tip - (1 - t) * span)
          const p = point(k, h, 1.4 + 1.32 * sin(t * PI))
          p.x -= s * 0.004 * t ** 4
          p.y -= 0.004 * t ** 3
          path.push(p)
        }
        ribbon(
          b,
          path,
          0.00024 + 0.00032 * roll(),
          tint(j % 4 ? 0x28201e : 0x43352f, 0.58 + 0.64 * roll()),
        )
      }
  if (girl) ponytail(b, r)
  const mesh = b.build(head, 'kin_hair_' + id, { map: fibres(seed, lean), roughness: bob ? 0.72 : 0.77 })
  return mesh
}

function fibres(seed, lean) {
  const rand = random(seed + 100),
    c = canvas(768)
  fill(c, '#261f1e')
  c.save()
  c.translate(384, 384)
  c.scale(768 / 4.96, 768 / 4.96)
  c.lineCap = 'round'
  for (let i = 0; i < 10700; i++) {
    const a = (rand() - 0.5) * tau,
      h = rand() ** 0.66 * 2.39,
      l = 0.16 + rand() * 0.48
    const k = a + l * (lean(a, h) + 0.21 * (rand() - 0.5))
    const mid = (a + k) * 0.5 + 0.02 * sin(7 * a + 5 * h)
    c.strokeStyle = rand() < 0.43 ? '#0f0f12b0' : rand() < 0.85 ? '#4236308a' : '#68594e82'
    c.lineWidth = 0.002 + rand() * 0.004
    c.beginPath()
    c.moveTo(h * sin(a), h * cos(a))
    c.quadraticCurveTo(
      (h + l * 0.5) * sin(mid),
      (h + l * 0.5) * cos(mid),
      (h + l) * sin(k),
      (h + l) * cos(k),
    )
    c.stroke()
  }
  c.restore()
  fill(c, '#ffffff', 0, 0, 48, 48)
  return texture(c)
}

function ponytail(b, r) {
  const start = b.uv.length
  // Hair converges into a pair of overlapping wraps, then bends under gravity.
  b.tube(
    [v(0, 0.042, -0.063), v(0, 0.048, -0.083), v(0.001, 0.048, -0.103), v(0.001, 0.049, -0.115)],
    [0.031, 0.033, 0.021, 0.019],
    0x211b19,
    25,
  )
  for (let j = 0; j < 2; j++) {
    const loop = []
    for (let i = 0; i <= 42; i++) {
      const a = (tau * i) / 42
      loop.push(
        v(0.001 + 0.022 * cos(a), 0.048 + 0.021 * sin(a), -0.107 - 0.0046 * j + 0.0016 * sin(3 * a + j)),
      )
    }
    b.tube(loop, 0.00355, j ? 0xb12620 : 0x891c14, 7)
  }
  for (let i = 0; i < 100; i++) {
    const a = i * 2.4
    const path = []
    for (let j = 0; j <= 9; j++) {
      const t = j / 9,
        rad = 0.033 - 0.011 * t + 0.004 * sin(PI * t)
      path.push(v(rad * cos(a), 0.046 + rad * sin(a), -0.075 - 0.029 * t))
    }
    ribbon(b, path, 0.00033, tint(0x392e29, 0.4 + r() * 0.65))
  }
  function path(a, w) {
    const points = []
    for (let j = 0; j <= 16; j++) {
      const t = j / 16
      const thick = 0.0155 * w * (1 + 0.43 * sin(PI * t))
      points.push(
        v(
          thick * sin(a) + 0.013 * t * t + 0.003 * sin(t * 6 + a),
          0.048 - 0.208 * t * t + 0.014 * sin(t * 5) - 0.019 * t * w + thick * cos(a) * (1 - t) ** 4,
          -0.105 - 0.077 * sin(PI * 0.87 * t) + thick * cos(a) * smooth(t, 0.04, 0.42),
        ),
      )
    }
    return points
  }
  for (let i = 0; i < 83; i++) {
    const points = path(i * 2.399, r() ** 0.5)
    b.tube(
      points,
      points.map((p, j) => 0.0052 * (1 - 0.91 * (j / 16) ** 5)),
      i % 4 ? 0x1e1817 : 0x2e2422,
      5,
    )
  }
  for (let i = 0; i < 162; i++)
    ribbon(b, path(i * 2.399, 0.85 + 0.45 * r()), 0.00024, tint(0x463732, 0.47 + r() * 0.56))
  for (let i = start; i < b.uv.length; i += 2) {
    b.uv[i] = 0.02
    b.uv[i + 1] = 0.98
  }
}
