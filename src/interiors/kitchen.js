import { Shape, Path, ExtrudeGeometry } from 'three'
import { KITCHEN as K } from '../layout.js'
import { craft, painted } from './craft.js'
import { pantry, crock } from './pantry.js'
import { Batch, tau, v } from '../trees/geometry.js'
import { oval, random } from '../textures/paint.js'
import { fire } from './fire.js'

function barrier(k, g, r) {
  const hit = k.solid(g, 0, 0.14, 0, 0.01, 0.28, 0.01)
  hit.userData.radius = r
}
function basket(root, k) {
  const g = k.frame(root, 'corn-basket', K.cornBasket.x, 0, K.cornBasket.z)
  const r = random(411),
    willow = new Batch()
  barrier(k, g, 0.22)
  k.drum(g, 0x654123, 0, 0.138, 0, 0.206, 0.165, 0.276, 40)
  for (let j = 0; j < 23; j++) {
    const points = []
    for (let i = 0; i <= 160; i++) {
      const a = (i * tau) / 160,
        rad = 0.17 + 0.002 * j + 0.004 * Math.cos(a * 20 + j * Math.PI)
      points.push(v(rad * Math.cos(a), 0.01 + j * 0.012, rad * Math.sin(a)))
    }
    willow.tube(points, 0.0063, j % 3 ? 0x976434 : 0xc79361, 5)
  }
  for (let j = 0; j < 40; j++) {
    const a = (j * tau) / 40
    willow.tube(
      [v(0.17 * Math.cos(a), 0, 0.17 * Math.sin(a)), v(0.215 * Math.cos(a), 0.287, 0.215 * Math.sin(a))],
      0.005,
      0x865632,
    )
  }
  willow.build(g, 'willow')
  k.ring(g, 0x87552e, 0, 0.288, 0, 0.216, 0.012).rotation.x = Math.PI / 2
  const twist = new Batch()
  for (const side of [-1, 1]) {
    const path = Array.from({ length: 241 }, (_, i) => {
      const a = (tau * i) / 240,
        d = 0.215 + side * 0.0065 * Math.cos(36 * a)
      return v(Math.cos(a) * d, 0.29 + side * 0.0065 * Math.sin(a * 36), Math.sin(a) * d)
    })
    twist.tube(path, 0.0058, side > 0 ? 0xd6a567 : 0x905221, 5)
  }
  twist.build(g, 'braided-edge')
  const kernels = painted(
    '#a6590d',
    (c, r) => {
      for (let i = 0; i < 14; i++)
        for (let j = 0; j < 25; j++) {
          const x = 18 + (i * 512) / 14,
            y = 10 + (j * 512) / 25
          oval(c, r() < 0.45 ? '#ecac3a' : '#ffc75c', x, y, 17, 9)
          oval(c, '#ffe89ba0', x - 4, y - 2, 8, 4)
        }
    },
    0.42,
  )
  kernels.bumpMap = kernels.map
  kernels.bumpScale = 0.003
  for (let i = 0; i < 18; i++) {
    const a = i * 2.4,
      rad = 0.038 * Math.sqrt(i)
    const cob = k.pot(g, 0, Math.cos(a) * rad, 0.204 + r() * 0.034, Math.sin(a) * rad, [
      [0.027, 0],
      [0.035, 0.05],
      [0.034, 0.115],
      [0.029, 0.161],
      [0.022, 0.19],
      [0, 0.2],
    ])
    cob.name = 'corn-cob'
    cob.material = kernels
    const rows = new Batch()
    for (let j = 0; j < 13; j++) {
      const y = 0.036 + j * 0.011,
        radius = 0.034 - 0.008 * Math.pow(j / 12, 3)
      for (let n = 0; n < 12; n++) {
        const a = ((n + 0.07 * j) * tau) / 12
        rows.oval(
          v(Math.cos(a) * radius, y, Math.sin(a) * radius),
          0.005,
          0.005,
          0.005,
          n % 4 ? 0xe49c36 : 0xf4b54b,
          4,
        )
      }
    }
    rows.build(cob, 'maize')
    cob.rotation.x = 0.39 * Math.sin(a)
    cob.rotation.z = -0.39 * Math.cos(a)
  }
}
function northWall(root, k) {
  const { frame, ring, drum, box } = k
  const c = frame(root, 'pickle-crock', K.crock.x, 0, K.crock.z)
  crock(c, k, 0.202)
  barrier(k, c, 0.205)
  // A perforated briquette, including the wall of each flue.
  const coal = new Shape()
  coal.absarc(0, 0, 0.079, 0, tau, false)
  for (const [count, rad] of [
    [8, 0.055],
    [4, 0.023],
  ]) {
    for (let i = 0; i < count; i++) {
      const a = (tau * (i + 0.5)) / count
      const hole = new Path()
      hole.absarc(rad * Math.cos(a), rad * Math.sin(a), 0.0115, 0, tau, true)
      coal.holes.push(hole)
    }
  }
  const briquette = new ExtrudeGeometry(coal, {
    depth: 0.114,
    curveSegments: 6,
    bevelSize: 0.0013,
    bevelThickness: 0.001,
    bevelSegments: 1,
  })
  briquette.userData.maker = 'twelve-flues'
  for (const [x, z, n] of [
    [0, 0, 5],
    [-0.172, 0.027, 3],
    [-0.068, 0.167, 2],
  ]) {
    const stack = frame(root, 'coal-stack', K.coal.x + x, 0, K.coal.z + z)
    barrier(k, stack, 0.083)
    for (let j = 0; j < n; j++) {
      const block = k.part(
        stack,
        briquette,
        k.paint(j % 2 ? 0x332f2c : 0x403939),
        0,
        0.002 + 0.118 * j,
        0,
      )
      block.name = 'briquette'
      block.rotation.order = 'YXZ'
      block.rotation.set(-Math.PI / 2, j * 0.215 + x * 7, 0)
    }
  }
  const wall = K.rect.z0 + K.wall
  const sieve = frame(root, 'bamboo-sieve', K.sieve.x, K.sieve.y, wall + 0.059)
  const strainer = frame(root, 'skimmer', K.skimmer.x, K.skimmer.y, wall + 0.063)
  const weave = new Batch()
  for (let j = -20; j <= 20; j++) {
    const x = j * 0.011,
      h = Math.sqrt(0.23 ** 2 - x * x)
    const strand = [-h]
    for (let n = -20; n <= 20; n++) if (Math.abs(n * 0.011) < h - 0.002) strand.push(n * 0.011)
    strand.push(h)
    const relief = (t) => 0.0024 * Math.cos(Math.PI * (t / 0.011 + j))
    weave.tube(
      strand.map((t) => v(x, t, relief(t))),
      0.0039,
      0xb98951,
      4,
    )
    weave.tube(
      strand.map((t) => v(t, x, -relief(t))),
      0.0039,
      0x996338,
      4,
    )
  }
  weave.build(sieve, 'weave')
  const lacing = new Batch()
  for (let i = 0; i < 56; i++) {
    const a = (tau * i) / 56
    lacing.tube(
      [-0.012, 0.001, 0.021, 0.045].map((z, j) =>
        v((0.223 + j * 0.004) * Math.cos(a), (0.223 + j * 0.004) * Math.sin(a), z),
      ),
      0.0023,
      0xd1a05a,
      5,
    )
  }
  lacing.build(sieve, 'reed-ties')
  for (let i = 0; i < 4; i++) ring(sieve, 0x855129, 0, 0, i * 0.012, 0.23, 0.011)
  ring(sieve, 0x6e502e, 0, 0.235, 0, 0.034, 0.004)
  for (let i = 1; i <= 10; i++)
    ring(strainer, 0x777168, 0, 0, 0.037 * (1 - (i / 10) ** 2), 0.011 * i, 0.0026)
  for (let i = 0; i < 5; i++)
    box(strainer, 0x655d4c, 0, 0, 0.01, 0.0025, 0.217, 0.003).rotation.z = i * 0.628
  drum(strainer, 0x603d27, 0, 0.31, 0, 0.012, 0.017, 0.406)
  ring(strainer, 0x554d45, 0, 0.531, 0, 0.019, 0.004)
  for (const [obj, h] of [
    [sieve, 0.26],
    [strainer, 0.547],
  ])
    drum(obj, 0x46332a, 0, h, -0.025, 0.005, 0.005, 0.092).rotation.x = Math.PI / 2
}
function fuel(root, k) {
  const r = random(4311)
  const g = k.frame(root, 'split-logs', K.fuel.x, 0, K.fuel.z)
  k.solid(g, 0, 0.31, 0, 0.74, 0.62, 0.66)
  for (let i = 0; i < 26; i++) {
    const x = ((i % 6) - 2.5) * 0.112 + 0.015 * r(),
      y = 0.061 + Math.floor(i / 6) * 0.105
    const log = k.frame(g, 'log', x, y, r() * 0.07 - 0.035, 0.16 * (r() - 0.5))
    log.rotation.z = r() * 0.36
    log.rotation.x = 0.02 - r() * 0.09
    const len = 0.45 + r() * 0.143
    k.box(log, 'wood', 0, 0, 0, 0.097, 0.092, len, 0xa37a55)
    k.box(log, 'plank', 0, 0, -len / 2, 0.094, 0.088, 0.004, 0xffd88f)
  }
  const sticks = new Batch()
  for (let i = 0; i < 26; i++) {
    const x = r() * 0.52 - 0.26,
      z = r() * 0.21 - 0.08,
      h = 0.61 + r() * 0.79
    const fork = v(x, 0.58 * h, z),
      tip = v(x + r() * 0.31 - 0.155, h, z + 0.19 + r() * 0.18)
    sticks.tube([v(x * 0.74, 0, z - 0.02), fork, tip], [0.024, 0.017, 0.007], i % 2 ? 0x624429 : 0x936435)
    sticks.tube(
      [fork, v(x + 0.08, h * 0.81, z + 0.09), v(x + 0.11 + r() * 0.08, h * 0.95, z + 0.13 * r())],
      [0.011, 0.008, 0.003],
      0x6b4529,
    )
  }
  sticks.build(k.frame(g, 'brushwood', 0.03, 0, -0.468), 'branches')
  k.solid(g, 0, 0.4, -0.48, 0.55, 0.8, 0.21)
}
function hangingPeppers(root, k) {
  const g = k.frame(root, 'dried-peppers', K.rect.x1 - K.wall - 0.072, K.peppers.y, K.peppers.z)
  g.userData.cutaway = true
  const peppers = new Batch()
  peppers.tube([v(0, 0, 0), v(0, -0.56, 0)], 0.004, 0x947547)
  peppers.tube([v(0.07, 0, 0), v(-0.01, 0, 0)], 0.006, 0x524135)
  for (let i = 1; i < 34; i++) {
    const y = -0.017 * i,
      x = 0.05 * Math.cos(i * 2.4),
      z = 0.072 * Math.sin(i * 2.4)
    peppers.tube([v(0, y, 0), v(x * 0.56, y - 0.015, z * 0.56)], 0.004, 0x70602a)
    peppers.tube(
      [
        v(x * 0.55, y - 0.015, z * 0.55),
        v(x * 0.9, y - 0.038, z * 0.96),
        v(x, y - 0.075, z),
        v(0.67 * x, y - 0.124, 0.71 * z),
      ],
      [0.008, 0.015, 0.011, 0.001],
      i % 3 ? 0xa11a0d : 0xcc3420,
    )
  }
  peppers.build(g, 'chillies')
}
export function kitchenInterior(root, kit, invalidate) {
  const k = craft(kit)
  const anchor = root.getObjectByName('interior-anchor-kitchen')
  // Layout points use world X/Z and heights measured from the kitchen floor.
  const g = k.frame(anchor, 'kitchen-interior', -anchor.position.x, 0, -anchor.position.z)
  pantry(g, k)
  northWall(g, k)
  basket(g, k)
  hangingPeppers(g, k)
  fuel(g, k)
  const stool = k.frame(g, 'fire-stool', K.stool.x, 0, K.stool.z)
  k.box(stool, 'wood', 0, 0.233, 0, 0.207, 0.036, 0.29)
  barrier(k, stool, 0.128)
  for (const dir of [-1, 1]) {
    k.box(stool, 'wood', 0, 0.109, 0.103 * dir, 0.158, 0.22, 0.032).rotation.x = -dir * 0.12
  }
  k.box(stool, 'wood', 0, 0.115, 0, 0.039, 0.034, 0.245)
  for (const x of [-0.049, 0.049])
    for (const z of [-0.101, 0.101]) k.drum(stool, 0x4d321e, x, 0.251, z, 0.006, 0.006, 0.002, 9)
  return fire(root, k, invalidate)
}
