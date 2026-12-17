import { KITCHEN as K } from '../layout.js'
import { painted, flower, porcelain, black } from './craft.js'
import { oval, stroke, fill } from '../textures/paint.js'

const blue = 0x173963,
  silver = 0xb7b6ad
function enamel(c) {
  for (const y of [121, 377])
    for (let i = 0; i < 6; i++) {
      const x = 43 + 85 * i
      oval(c, '#226b57', x - 20, y + 12, 14, 6, -0.36)
      oval(c, '#448559', x + 16, y + 16, 13, 7, 0.5)
      flower(c, x, y, 10, '#ae182c')
      flower(c, x + 20, y - 14, 5, '#d43833')
    }
}
function basin(g, k, r) {
  const dish = k.pot(g, 0, 0, 0, 0, [
    [0, 0],
    [0.54, 0],
    [0.56, -0.006],
    [0.64, -0.006],
    [0.65, 0.022],
    [0.68, 0.03],
    [0.72, 0.08],
    [0.846, 0.245],
    [0.919, 0.39],
    [0.956, 0.499],
    [0.98, 0.511],
    [1, 0.55],
    [0.95, 0.55],
    [0.67, 0.09],
    [0, 0.09],
  ])
  dish.scale.setScalar(r)
  dish.material = painted('#f7f2df', enamel, 0.23)
  k.ring(g, blue, 0, 0.55 * r, 0, r, r * 0.038).rotation.x = Math.PI / 2
  k.drum(g, 0, 0, 0.093 * r, 0, r * 0.6, r * 0.6, 0.004, 40).material = painted(
    '#f7f2df',
    (c) => {
      for (let i = 0; i < 6; i++)
        oval(c, '#28704e', 256 + 135 * Math.cos(i), 256 + 132 * Math.sin(i), 67, 26, i + 0.45)
      flower(c, 260, 268, 65, '#a92b2d')
      flower(c, 159, 156, 32, '#ca4439')
    },
    0.27,
  )
}
function thermos(g, k) {
  const red = 0xaa2619
  const shell = k.pot(g, red, 0, 0, 0, [
    [0.066, 0],
    [0.075, 0.02],
    [0.075, 0.026],
    [0.072, 0.029],
    [0.072, 0.034],
    [0.074, 0.037],
    [0.074, 0.247],
    [0.072, 0.251],
    [0.072, 0.254],
    [0.074, 0.257],
    [0.074, 0.269],
    [0.064, 0.289],
    [0.054, 0.306],
  ])
  shell.material = painted(
    '#a92119',
    (c, r) => {
      for (let j = 0; j < 68; j++) oval(c, '#48372e91', 512 * r(), 512 * r(), 1 + 3 * r(), 3 * r())
      for (const x of [36, 206, 376]) {
        stroke(c, '#e3bc6c', 5, [
          [x, 389],
          [x + 88, 221],
          [x + 41, 105],
        ])
        for (let i = 0; i < 6; i++)
          oval(c, '#ddb25f', x + 45 + 26 * Math.sin(i * 2.6), 195 + i * 22, 26, 6, i % 2 ? 0.45 : -0.45)
        flower(c, x + 62, 157, 21, '#f3ce93')
      }
    },
    0.29,
  )
  const cap = k.pot(g, silver, 0, 0.292, 0, [
    [0.072, 0],
    [0.053, 0.026],
    [0.051, 0.027],
    [0.052, 0.03],
    [0.051, 0.035],
    [0.048, 0.037],
    [0.046, 0.068],
    [0.046, 0.072],
    [0.04, 0.078],
    [0, 0.078],
  ])
  cap.material = cap.material.clone()
  cap.material.roughness = 0.25
  for (const h of [0.014, 0.273, 0.296])
    k.ring(g, 0x58473c, 0, h, 0, 0.073, 0.004).rotation.x = Math.PI / 2
  k.line(g, black, 0.008, [-0.07, 0.24, 0], [-0.113, 0.225, 0], [-0.117, 0.117, 0], [-0.072, 0.106, 0])
  k.line(g, 0x483831, 0.003, [0, 0.26, -0.075], [0.09, 0.3, -0.05], [0.096, 0.27, 0.04], [0, 0.26, 0.075])
}
export function crock(g, k, r) {
  const jar = k.pot(g, 0, 0, 0, 0, [
    [0.62, 0],
    [0.76, 0.09],
    [0.96, 0.81],
    [1, 1.57],
    [0.91, 1.96],
    [0.72, 2.1],
    [0.71, 2.2],
    [0.79, 2.25],
    [0, 2.25],
  ])
  jar.scale.setScalar(r)
  jar.material = painted(
    '#45291b',
    (c, rnd) => {
      fill(c, '#2a2624', 0, 0, 512, 201)
      for (let j = 0; j < 95; j++) oval(c, '#74451966', rnd() * 512, 201, 1 + rnd() * 6, rnd() * 44)
    },
    0.17,
  )
  k.cloth(
    g,
    painted('#c5af89', (c) => {
      for (let j = 0; j < 512; j += 7) fill(c, '#68564233', j, 0, 2, 512)
    }),
    (u, v) => {
      const a = u * 2 * Math.PI,
        pleat = Math.sin(13 * a) + 0.45 * Math.sin(23 * a)
      const rad = (Math.min(1, v * 1.7) * 0.81 + Math.max(0, v - 0.68) * (0.94 + 0.11 * pleat)) * r
      const h =
        (2.4 - v * 0.12 - Math.max(v - 0.57, 0) * (1.22 + 0.09 * pleat + 0.11 * Math.cos(a * 4))) * r
      return [rad * Math.cos(a), h, rad * Math.sin(a)]
    },
    96,
    25,
  )
  for (const y of [2.176, 2.208])
    k.ring(g, 0x87613c, 0, y * r, 0, 0.823 * r, r * 0.023).rotation.x = Math.PI / 2
  for (const d of [-1, 1])
    k.line(
      g,
      0xa9814c,
      r * 0.018,
      [0, r * 2.16, 0.84 * r],
      [0.12 * d * r, r * 1.93, 0.99 * r],
      [0.19 * d * r, r * 1.72, 1.08 * r],
    )
}
export function pantry(root, k) {
  const { frame, box, ring, solid, pot } = k
  const { x1, z0, z1, depth, height } = K.shelf,
    w = z1 - z0
  const g = frame(root, 'kitchen-shelf', x1 - depth / 2, 0, (z0 + z1) / 2, -Math.PI / 2)
  solid(g, 0, height / 2, 0, w, height, depth)
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      box(
        g,
        'wood',
        x * (w / 2 - 0.031),
        height / 2,
        z * (depth / 2 - 0.028),
        0.046,
        height - 0.01,
        0.047,
        0xbc9673,
      )
  for (const h of [0.197, height]) {
    for (const z of [-1, 1])
      box(g, 'wood', 0, h - 0.044, z * (depth / 2 - 0.038), w - 0.06, 0.055, 0.025, 0xc99674)
    for (let i = -1; i <= 1; i++)
      box(g, 'plank', 0, h - 0.013, (i * depth) / 3, w, 0.026, depth / 3 - 0.003, 0xe7c3a0)
  }
  basin(frame(g, 'flower-basin', -0.305, height, 0.004), k, 0.177)
  thermos(frame(g, 'red-thermos', 0.025, height, -0.078), k)
  for (const x of [-1, 1])
    for (const h of [0.166, height - 0.044]) {
      const peg = k.drum(g, 0x4c3528, x * (w / 2 - 0.031), h, depth / 2, 0.006, 0.006, 0.004, 9)
      peg.rotation.x = Math.PI / 2
    }
  const mug = frame(g, 'enamel-mug', 0.095, height, 0.092)
  pot(mug, 0, 0, 0, 0, [
    [0, 0],
    [0.048, 0],
    [0.05, 0.107],
    [0.046, 0.107],
    [0.044, 0.007],
    [0, 0.007],
  ]).material = painted('#fcf2d8', enamel, 0.25)
  ring(mug, blue, 0, 0.107, 0, 0.05, 0.004).rotation.x = Math.PI / 2
  k.line(
    mug,
    porcelain,
    0.006,
    [0.047, 0.089, 0],
    [0.075, 0.09, 0],
    [0.084, 0.076, 0],
    [0.081, 0.046, 0],
    [0.061, 0.026, 0],
    [0.046, 0.026, 0],
  )
  for (const y of [0.026, 0.091]) k.ball(mug, porcelain, 0.049, y, 0, 0.008, 0.009, 0.014)
  ring(mug, 0x54504c, 0, 0.004, 0, 0.045, 0.002).rotation.x = Math.PI / 2
  crock(frame(g, 'small-jar', 0.337, height, -0.026), k, 0.127)
  const pan = frame(g, 'aluminium-pot', -0.227, 0.197, 0)
  const metal = pot(pan, silver, 0, 0, 0, [
    [0.127, 0],
    [0.142, 0.025],
    [0.142, 0.041],
    [0.145, 0.043],
    [0.145, 0.049],
    [0.142, 0.051],
    [0.142, 0.178],
    [0.146, 0.181],
    [0.146, 0.186],
    [0.142, 0.188],
    [0.142, 0.209],
    [0.151, 0.219],
    [0.134, 0.235],
    [0.045, 0.251],
    [0, 0.251],
  ])
  metal.material = metal.material.clone()
  metal.material.roughness = 0.31
  for (const side of [-1, 1])
    ring(pan, 0x55514b, 0.151 * side, 0.162, 0, 0.038, 0.007).rotation.y = Math.PI / 2
  ring(pan, 0x78726a, 0, 0.211, 0, 0.146, 0.005).rotation.x = Math.PI / 2
  ring(pan, black, 0, 0.25, 0, 0.023, 0.006)
  for (const side of [-1, 1]) {
    for (const z of [-0.026, 0.026])
      k.drum(pan, 0x63605a, side * 0.141, 0.162, z, 0.006, 0.006, 0.012, 12).rotation.z = Math.PI / 2
    k.box(pan, 0x676963, 0.144 * side, 0.162, 0, 0.01, 0.024, 0.068)
  }
  basin(frame(g, 'rice-bowl', 0.208, 0.197, 0.03), k, 0.083)
  const bag = frame(root, 'flour-sack', K.flourSack.x, 0, K.flourSack.z, Math.PI / 2)
  const sack = pot(bag, 0, 0, 0, 0, [
    [0.133, 0],
    [0.176, 0.023],
    [0.191, 0.088],
    [0.186, 0.153],
    [0.17, 0.355],
    [0.18, 0.456],
    [0.153, 0.553],
    [0.037, 0.638],
    [0.03, 0.647],
    [0.05, 0.687],
    [0, 0.687],
  ])
  const p = sack.geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    p.setXYZ(
      i,
      x * 1.12 + 0.01 * Math.sin(y * 15),
      y,
      z * (0.94 + 0.048 * Math.cos(37 * x + 8 * y)) - 0.035 * y,
    )
  }
  sack.geometry.computeVertexNormals()
  sack.material = painted('#e3ddcc', (c) => {
    for (let i = 0; i < 512; i += 5) {
      fill(c, '#786a5627', 0, i, 512, 1)
      fill(c, '#63584a1e', i, 0, 1, 512)
    }
    c.font = 'bold 61px "Noto Serif CJK SC",serif'
    c.textAlign = 'center'
    c.fillStyle = '#a23325'
    c.fillText('面粉', 256, 289)
    c.font = 'bold 31px serif'
    c.fillText('25公斤', 256, 337)
    for (const h of [211, 357]) fill(c, '#a23325', 189, h, 134, 3)
  })
  ring(bag, 0x946036, 0, 0.641, -0.022, 0.041, 0.005).rotation.x = Math.PI / 2
  for (const side of [-1, 1]) {
    k.line(
      bag,
      0x705533,
      0.002,
      [0.018, 0.644, 0.009],
      [0.04 + side * 0.023, 0.638, 0.029],
      [side * 0.063, 0.569, 0.073],
      [side * 0.085, 0.52, 0.107],
    )
  }
  Object.assign(sack.userData, { solid: true, radius: 0.205 })
}
