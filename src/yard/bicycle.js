import { Batch, v, tint } from '../trees/geometry.js'
import { Shape, ExtrudeGeometry, BufferGeometry, Float32BufferAttribute, DoubleSide } from 'three'
import { vehicle, steel, sides } from './vehicle.js'

const axle = 0.55
const radius = (28 * 0.0254) / 2

function wheel(k, s) {
  const { ring, bar, chrome, black, rubber, contact } = k
  const x = s * axle,
    y = radius
  ring(rubber, x, y, 0, y - 0.022, 0.022)
  ring(chrome, x, y, 0, y - 0.049, 0.01).scale.z = 1.5
  bar(chrome, [x, y, -0.077], [x, y, 0.077], 0.022, 24)
  for (const side of sides) {
    ring(chrome, x, y, side * 0.036, 0.029, 0.006)
    bar(black, [x, y, side * 0.071], [x, y, side * 0.084], 0.013, 6)
  }
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI) / 18,
      b = a + (i % 4 < 2 ? 0.89 : -0.89)
    bar(
      chrome,
      [x + 0.028 * Math.cos(b), y + 0.028 * Math.sin(b), i % 2 ? 0.036 : -0.036],
      [x + 0.307 * Math.cos(a), y + 0.307 * Math.sin(a), 0],
      0.00156,
      5,
    )
  }
  // Rolled bead, crossed spoke ferrules, valve and twin tread rows.
  for (const side of sides) ring(rubber, x, y, side * 0.016, y - 0.033, 0.0018)
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI) / 18
    const p = (r) => [x + r * Math.cos(a), y + r * Math.sin(a), 0]
    bar(chrome, p(0.291), p(0.31), 0.0032, 6)
    if (!i) bar(black, p(0.266), p(0.31), 0.005)
  }
  for (let j = 0; j < 72; j++) {
    const a = (j * Math.PI) / 36
    const tread = k.box(
      rubber,
      x + (radius - 0.0015) * Math.cos(a),
      y + (radius - 0.0015) * Math.sin(a),
      0,
      0.003,
      0.012,
      0.024,
    )
    tread.rotation.z = a
    tread.rotateX(j % 2 ? 0.52 : -0.52)
  }
  const start = s > 0 ? 0.88 : 0.58,
    end = s > 0 ? 3.74 : 3.42
  ring(black, x, y, 0, 0.377, 0.009, start, end - start).scale.z = 3.53
  for (const d of sides) {
    ring(chrome, x, y, 0.029 * d, 0.374, 0.002, start, end - start)
    bar(chrome, [x, y, 0.055 * d], [x - 0.362, y + 0.086, 0.027 * d], 0.003)
  }
  contact(x, 0, 0.42, 0.144)
}

function chassis(k) {
  const { bar, bend, chrome, black, gold } = k
  const crank = [-0.038, 0.307, 0],
    seat = [-0.214, 0.938, 0],
    head = [0.388, 0.938, 0],
    fork = [0.435, 0.737, 0]
  for (const [a, b] of [
    [seat, head],
    [crank, seat],
    [crank, fork],
    [fork, head],
  ]) {
    bar(black, a, b, 0.019, 18)
    for (const d of sides) bar(gold, [a[0], a[1], d * 0.0188], [b[0], b[1], d * 0.0188], 0.00185, 6)
  }
  for (const d of sides) {
    const rear = [-axle, radius, 0.052 * d]
    bar(black, rear, [-0.045, 0.317, 0.034 * d], 0.012)
    bar(black, rear, [-0.211, 0.928, 0.015 * d], 0.01)
    bend(
      black,
      [
        [0.432, 0.744, 0.013 * d],
        [0.447, 0.696, 0.048 * d],
        [0.501, 0.438, 0.055 * d],
        [axle, radius, 0.055 * d],
      ],
      0.014,
    )
    bar(chrome, [-0.55, 0.349, 0.049 * d], [-0.642, 0.018, 0.141 * d], 0.008)
    bar(black, [-0.669, 0.012, 0.141 * d], [-0.617, 0.012, 0.141 * d], 0.012)
    for (const x of [-0.803, -0.459])
      bar(chrome, [-axle, radius, 0.062 * d], [x, 0.782, 0.076 * d], 0.006)
    bar(chrome, [-0.841, 0.782, 0.076 * d], [-0.323, 0.782, 0.076 * d], 0.007)
    bar(chrome, [-0.323, 0.782, 0.076 * d], [-0.205, 0.875, 0.026 * d], 0.006)
  }
  for (let i = 0; i < 7; i++) {
    const x = -0.84 + i * 0.086
    bar(chrome, [x, 0.782, -0.076], [x, 0.782, 0.076], 0.0055)
  }
  bend(
    chrome,
    [
      [-0.777, 0.798, -0.057],
      [-0.52, 0.804, -0.057],
      [-0.475, 0.815, 0],
      [-0.52, 0.804, 0.057],
      [-0.777, 0.798, 0.057],
    ],
    0.004,
  )
}

function saddleAndBars(k) {
  const { bar, ring, bend, chrome, leather, oval, black, rubber } = k
  bar(chrome, [-0.214, 0.93, 0], [-0.239, 1.025, 0], 0.015)
  for (const d of sides) {
    const z = d * 0.056
    bar(chrome, [-0.329, 0.991, z], [-0.153, 1.044, 0], 0.005)
    const coil = []
    for (let i = 0; i <= 44; i++) {
      const a = (i * Math.PI) / 5
      coil.push([-0.31 + 0.023 * Math.cos(a), 0.994 + i * 0.00146, z + 0.023 * Math.sin(a)])
    }
    bend(chrome, coil, 0.0036, 60)
  }
  // Continuous saddle, including the pinched nose of the leather cover.
  const profile = [
    [-0.385, 0.018, 0.013],
    [-0.367, 0.071, 0.026],
    [-0.322, 0.097, 0.031],
    [-0.281, 0.091, 0.032],
    [-0.234, 0.064, 0.027],
    [-0.186, 0.038, 0.021],
    [-0.122, 0.031, 0.018],
    [-0.097, 0.009, 0.012],
  ]
  const saddle = new Batch()
  for (const [j, [x, w, h]] of profile.entries()) {
    for (let i = 0; i <= 24; i++) {
      const a = (i * Math.PI) / 12,
        z = w * Math.cos(a),
        y = 1.064 + h * Math.sin(a) - 0.006 * Math.sin(j * 0.48) + 0.004 * Math.cos(a) ** 2
      const t = saddle.points.length / 3
      saddle.vertex(v(x, y, z), tint(0xffffff, 1), i / 24, j / 7)
      if (i && j) saddle.indices.push(t - 26, t - 1, t, t - 26, t, t - 25)
    }
    if (j === 1 || j === 2)
      for (const side of sides) oval(chrome, x, 1.065, w * side, 0.004, 0.004, 0.003)
  }
  for (const side of sides)
    bend(
      black,
      profile.map(([x, w]) => [x, 1.063, w * side]),
      0.0021,
      22,
    )
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(saddle.points, 3))
  geo.setAttribute('uv', new Float32BufferAttribute(saddle.uv, 2))
  geo.setIndex(saddle.indices)
  geo.computeVertexNormals()
  geo.userData.maker = 'saddle'
  leather.side = DoubleSide
  k.piece(leather, geo, 0, 0, 0)
  for (const side of sides)
    for (let i = 0; i < 9; i++) {
      const t = i / 8
      ring(
        rubber,
        0.169 + t * 0.102,
        1.09 + 0.006 * t,
        (0.268 - 0.002 * t) * side,
        0.017,
        0.0013,
      ).rotation.y = Math.PI / 2
    }
  bar(chrome, [0.388, 0.928, 0], [0.361, 1.066, 0], 0.016)
  bar(chrome, [0.361, 1.066, 0], [0.437, 1.078, 0], 0.014)
  for (const d of sides) {
    bend(
      chrome,
      [
        [0.437, 1.078, 0],
        [0.438, 1.081, 0.125 * d],
        [0.401, 1.105, 0.235 * d],
        [0.306, 1.097, 0.266 * d],
        [0.185, 1.091, 0.268 * d],
      ],
      0.012,
    )
    bar(rubber, [0.29, 1.097, 0.266 * d], [0.161, 1.09, 0.268 * d], 0.017, 16)
    bend(
      chrome,
      [
        [0.326, 1.099, 0.258 * d],
        [0.335, 1.058, 0.263 * d],
        [0.204, 1.039, 0.267 * d],
      ],
      0.005,
    )
    bend(
      black,
      [
        [0.333, 1.058, 0.262 * d],
        [0.512, 0.92, 0.182 * d],
        [0.515, 0.83, 0.067 * d],
        [0.449, 0.766, 0.035 * d],
      ],
      0.003,
    )
  }
  bar(black, [0.353, 1.093, 0.249], [0.353, 1.129, 0.249], 0.009)
  oval(chrome, 0.353, 1.135, 0.249, 0.034, 0.024, 0.034)
  ring(black, 0.353, 1.13, 0.249, 0.033, 0.003).rotation.x = Math.PI / 2
  bar(black, [0.353, 1.127, 0.26], [0.306, 1.121, 0.244], 0.006)
  bar(chrome, [0.416, 0.816, 0], [0.532, 0.816, 0], 0.037, 24, 0.049)
  oval(steel(0xffe9c2), 0.532, 0.816, 0, 0.009, 0.044, 0.044)
}

function chainCase(k) {
  const { piece, bar, box, black, chrome, ring, gold, rubber } = k
  // A continuous cover with a recessed gold outline around both sprockets.
  const shell = new Shape()
  const top = 1.603,
    bottom = 4.49
  shell.absarc(-axle, radius, 0.057, top, bottom, false)
  shell.absarc(-0.038, 0.307, 0.122, bottom, top + 2 * Math.PI, false)
  shell.closePath()
  piece(
    black,
    new ExtrudeGeometry(shell, {
      depth: 0.033,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 2,
    }),
    0,
    0,
    0.077,
  )
  ring(gold, -axle, radius, 0.114, 0.05, 0.0018, top, bottom - top)
  ring(gold, -0.038, 0.307, 0.114, 0.115, 0.0018, bottom, 2 * Math.PI + top - bottom)
  for (const [x, y] of [
    [-0.553, 0.355],
    [-0.095, 0.357],
    [-0.09, 0.255],
    [0.026, 0.282],
  ]) {
    bar(chrome, [x, y, 0.11], [x, y, 0.117], 0.0048, 6)
  }
  for (const a of [top, bottom]) {
    const edge = (x, y, r) => [x + Math.cos(a) * r, y + Math.sin(a) * r, 0.114]
    bar(gold, edge(-axle, radius, 0.05), edge(-0.038, 0.307, 0.115), 0.0018)
  }
  for (const d of sides) {
    const x = -0.038 + 0.094 * d,
      y = 0.307 - 0.137 * d
    bar(chrome, [-0.038, 0.307, 0.124 * d], [x, y, 0.124 * d], 0.011)
    bar(chrome, [x, y, 0.124 * d], [x, y, 0.235 * d], 0.008)
    box(rubber, x, y, 0.189 * d, 0.072, 0.029, 0.1, 0.007)
  }
}

export function bicycle(root, tools) {
  const k = vehicle(root, tools, 'bicycle')
  k.black = steel(0x19191b, 0.3, 0.16)
  k.gold = steel(0xe0ab47)
  for (const d of sides) wheel(k, d)
  chassis(k)
  saddleAndBars(k)
  chainCase(k)
  k.obstacle(0, 1.83, 0.184)
  k.obstacle(0.325, 0.325, 0.564)
  k.obstacle(-0.04, 0.32, 0.452)
  k.contact(-0.18, 0, 1.96, 0.51, '#301b0a61')
  return k.finish()
}
