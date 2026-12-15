import { CatmullRomCurve3, MathUtils } from 'three'
import { CHICKENS as C } from '../layout.js'
import { tau, v } from './rig.js'
import { Batch, tint } from '../trees/geometry.js'
import { canvas, fill, stroke, texture, random } from '../textures/paint.js'
import { nap, coat } from './coat.js'
const gold = 0xe2a033,
  red = 0xc51f14,
  teal = 0x123e42
function feet(g, k, size) {
  const legs = []
  for (const s of [-1, 1]) {
    const foot = k.frame(g, 'bird-foot', s * 0.043 * size, 0, 0)
    foot.scale.setScalar(size)
    k.drum(foot, gold, 0, 0.07, 0, 0.014, 0.009, 0.134, 10)
    const toes = new Batch()
    for (let j = -1; j < 2; j++)
      toes.tube(
        [
          v(0, 0.012, 0),
          v(j * 0.016, 0.008, 0.026),
          v(j * 0.028, 0.009, 0.049),
          v(j * 0.033, 0.002, 0.06),
        ],
        [0.007, 0.0046, 0.004, 0.0008],
        gold,
        7,
      )
    toes.tube(
      [v(0, 0.012, 0), v(0, 0.007, -0.019), v(0.004, 0.003, -0.027)],
      [0.005, 0.003, 0.0009],
      gold,
      7,
    )
    toes.build(foot, 'claws')
    legs.push(foot)
  }
  return legs
}
function feather(batch, path, radii, color, cape = false) {
  const curve = new CatmullRomCurve3(path)
  const n = (path.length - 1) * 7
  const points = curve.getPoints(n)
  // Fold both vanes away from the shaft. Hackles follow the curve
  // of the throat, while flight feathers fan across the flank.
  const normal = cape ? v(path[0].x, 0, path[0].z - 0.027).normalize() : v(Math.sign(path[0].x), 0, 0)
  for (let i = 0; i <= n; i++) {
    const j = Math.min(Math.floor(i / 7), radii.length - 2)
    const width = MathUtils.lerp(radii[j], radii[j + 1], i / 7 - j)
    const across = points[Math.min(i + 1, n)]
      .clone()
      .sub(points[Math.max(0, i - 1)])
      .cross(normal)
      .normalize()
    for (const s of [-1, -0.09, 0, 0.09, 1]) {
      const k = batch.points.length / 3
      const point = points[i]
        .clone()
        .addScaledVector(
          across,
          s * width * (1 + 0.11 * s - 0.085 * Math.max(0, Math.sin(4.1 * i + s * 2)) ** 6),
        )
        .addScaledVector(
          normal,
          width * (0.38 + 0.08 * Math.sin((i / n) * Math.PI) - 0.63 * Math.abs(s) + (0.12 * s * i) / n),
        )
      const gloss = (s === 0 ? 1.56 : s < 0 ? 0.79 : 1.08) * (0.57 + 0.59 * Math.sin((Math.PI * i) / n))
      batch.vertex(point, tint(color, gloss), s * 0.5 + 0.5, i / n)
      if (i && s !== -1) batch.indices.push(k - 6, k - 5, k, k - 6, k, k - 1)
    }
  }
}
function featherGrain() {
  const c = canvas(128, 256),
    r = random(792)
  fill(c, '#f7eee2')
  for (const side of [-1, 1]) {
    for (let j = 0; j < 195; j++) {
      const y = r() * 290
      stroke(c, j % 3 ? '#42231738' : '#fffff79f', 1 + r(), [
        [64, y],
        [64 + side * 32, y - 9],
        [64 + side * 64, y - 20 - r() * 8],
      ])
    }
  }
  stroke(c, '#fffcea', 4, [
    [64, 0],
    [64, 256],
  ])
  return texture(c)
}
function rooster(root, k) {
  const map = featherGrain()
  const { frame, oval3, drum } = k
  const d = C.rooster
  const g = frame(root, 'rooster', d.x, d.y, d.z, (d.rot * Math.PI) / 180)
  feet(g, k, 1)
  coat(
    g,
    'breast',
    [
      [-0.23, 0.321, 0.002, 0.002],
      [-0.171, 0.286, 0.073, 0.085],
      [-0.092, 0.247, 0.109, 0.116],
      [0.012, 0.233, 0.118, 0.127],
      [0.107, 0.239, 0.103, 0.107],
      [0.166, 0.26, 0.071, 0.078],
      [0.19, 0.284, 0.008, 0.011],
    ],
    (p, f) => tint(0x2a2524, 1 + f * 0.28),
  )
  oval3(g, 0x812b14, 0, 0.297, -0.039, 0.116, 0.093, 0.165)
  const plumes = new Batch(),
    tail = new Batch()
  for (const s of [-1, 1]) {
    oval3(g, 0x752913, 0.084 * s, 0.267, -0.037, 0.047, 0.087, 0.137).rotation.x = -0.21
    oval3(g, 0x292324, s * 0.047, 0.142, -0.016, 0.032, 0.055, 0.051)
    for (let j = 0; j < 8; j++) {
      const y = 0.307 - j * 0.014
      feather(
        plumes,
        [
          v(s * 0.112, y, 0.013),
          v(s * 0.139, y - 0.01, -0.079),
          v(s * 0.121, y - 0.04, -0.181 + j * 0.006),
        ],
        [0.009, 0.015, 0.002],
        j > 4 ? teal : j % 2 ? 0xa53415 : 0xd4631f,
      )
    }
    for (let row = 0; row < 3; row++) {
      for (let j = 0; j < 7; j++) {
        const y = 0.352 - j * 0.018 - row * 0.007,
          z = 0.078 - row * 0.04
        const x = s * (0.118 + 0.024 * Math.sin((j + 1) * 0.39))
        feather(
          plumes,
          [v(x * 0.85, y, z), v(x + 0.005 * s, y - 0.021, z - 0.042), v(x * 1.01, y - 0.045, z - 0.082)],
          [0.006, 0.019, 0.002],
          row === 2 ? 0x86270f : j % 2 ? 0xab3b13 : 0xc3531b,
        )
      }
    }
    for (let j = 0; j < 7; j++) {
      const x = s * (0.016 + j * 0.009),
        h = 0.589 - j * 0.033 + 0.012 * Math.cos(3 * j + s),
        z = -0.359 + j * 0.011 + 0.021 * Math.sin(3 * j + s)
      feather(
        tail,
        [
          v(x, 0.31, -0.105),
          v(x, 0.41 - j * 0.021, -0.192),
          v(x * 1.33, h - 0.039, z + 0.094),
          v(x * 1.42, h, z),
          v(x * 1.52, h - 0.021, z - 0.08),
          v(x * 1.6, h - 0.122, z - 0.139),
        ],
        [0.011, 0.02, 0.021, 0.016, 0.011, 0.001],
        j % 2 ? 0x155152 : 0x183a48,
      )
    }
  }
  plumes.build(g, 'coverts', { map })
  const sickles = tail.build(g, 'sickle-feathers', { map, roughness: 0.29 })
  sickles.geometry.translate(0, -0.31, 0.105)
  sickles.position.set(0, 0.31, -0.105)
  const neck = frame(g, 'hackles', 0, 0.301, 0.093)
  oval3(neck, 0xd88917, 0, 0.058, 0.016, 0.074, 0.136, 0.075)
  const feathers = new Batch()
  for (let j = 0; j < 32; j++) {
    const a = (tau * j) / 32,
      x = Math.sin(a),
      z = Math.cos(a)
    feather(
      feathers,
      [
        v(0.049 * x, 0.149, 0.027 + 0.05 * z),
        v(0.088 * x, 0.082, 0.016 + 0.087 * z),
        v(0.102 * x, 0.01, 0.117 * z),
        v(0.113 * x, -0.051 + 0.016 * Math.sin(a * 13), 0.117 * z - 0.02),
      ],
      [0.007, 0.014, 0.013, 0.001],
      j % 3 ? 0xe39822 : 0xc56916,
      true,
    )
  }
  feathers.build(neck, 'golden-cape', { map })
  const head = frame(neck, 'rooster-head', 0, 0.182, 0.038)
  oval3(head, 0xd69521, 0, 0, 0, 0.058, 0.067, 0.067)
  const comb = new Batch()
  for (let j = 0; j < 7; j++) {
    const z = 0.048 - j * 0.018,
      h = 0.082 + Math.sin(j * 0.53) * 0.03
    comb.tube(
      [v(0, 0.036, z * 0.78), v(0, 0.064, z), v(0.003, h - 0.008, z - 0.011), v(0.006, h, z - 0.014)],
      [0.015, 0.014, 0.006, 0.001],
      (i) => tint(red, 0.71 + i * 0.25),
      10,
    )
  }
  comb.build(head, 'comb')
  for (const s of [-1, 1]) {
    oval3(head, red, s * 0.018, -0.061, 0.048, 0.018, 0.051, 0.024)
    oval3(head, 0xfff3db, s * 0.054, -0.014, -0.01, 0.008, 0.018, 0.011)
    oval3(head, 0xbb321c, s * 0.045, 0.006, 0.031, 0.013, 0.021, 0.022)
    oval3(head, 0xe89321, s * 0.057, 0.011, 0.031, 0.005, 0.011, 0.011)
    oval3(head, 0x1b1510, s * 0.06, 0.011, 0.031, 0.006)
    oval3(head, 0xffe8cc, s * 0.065, 0.014, 0.033, 0.003)
  }
  drum(head, gold, 0, 0, 0.081, 0.002, 0.023, 0.059, 12).rotation.x = Math.PI / 2
  const beak = drum(head, 0xc4781b, 0, -0.017, 0.08, 0.002, 0.015, 0.052, 12)
  return (t) => {
    const preen = Math.max(0, Math.sin(0.57 * t - 1.42)) ** 9
    const crow = Math.max(0, Math.cos(0.51 * t - 1.39)) ** 12
    sickles.rotation.x = 0.028 * Math.sin(2.1 * t) - 0.086 * crow
    neck.rotation.x = 0.09 - preen * 0.92 - crow * 0.31
    neck.scale.y = 1 + crow * 0.37
    head.rotation.y = 0.56 * Math.sin(t * 1.54) + preen * 2.38
    head.rotation.x = preen * 0.61 - crow * 0.26
    beak.rotation.x = Math.PI / 2 + crow * 0.5
    beak.position.y = -0.017 - crow * 0.011
    return crow
  }
}
function chick(root, k, home, i) {
  const g = k.frame(root, 'chick', home.x, 0, home.z)
  const striped = i === 1 || i === 7
  const color = striped ? 0xda9a45 : [0xffdc79, 0xf7c354, 0xffcf6b][i % 3]
  const legs = feet(g, k, 0.354)
  k.shade(g, 0, 0, 0.164, 0.18)
  const head = k.frame(g, 'peck', 0, 0.073, 0.022)
  g.userData.striped = striped
  function fluff(x, y) {
    const stripe = striped && y > 0.45 && (Math.abs(x) < 0.006 || Math.abs(Math.abs(x) - 0.021) < 0.004)
    return tint(stripe ? 0x774124 : color, 0.92 + 0.16 * y).lerp(
      tint(0xffebbc, 1),
      MathUtils.smoothstep(-y, 0.03, 0.89),
    )
  }
  coat(
    g,
    'chick-body',
    [
      [-0.066, 0.082, 0.002, 0.002],
      [-0.051, 0.073, 0.021, 0.018],
      [-0.026, 0.062, 0.038, 0.033],
      [0.003, 0.062, 0.044, 0.04],
      [0.033, 0.064, 0.036, 0.034],
      [0.052, 0.067, 0.017, 0.02],
      [0.055, 0.066, 0.001, 0.002],
    ],
    (p, f) => fluff(p.x, f),
  )
  coat(
    head,
    'chick-face',
    [
      [-0.021, 0.035, 0.002, 0.002],
      [-0.008, 0.035, 0.029, 0.031],
      [0.016, 0.034, 0.036, 0.037],
      [0.039, 0.033, 0.03, 0.029],
      [0.053, 0.029, 0.013, 0.015],
      [0.055, 0.028, 0.001, 0.001],
    ],
    (p, f) => fluff(p.x, f),
  )
  const down = new Batch(),
    tufts = new Batch()
  nap(down, v(0, 0.062, 0), v(0.044, 0.04, 0.052), 950, 0.004, 29 + i, (n) => fluff(n.x * 0.044, n.y))
  nap(tufts, v(0, 0.034, 0.016), v(0.036, 0.037, 0.038), 660, 0.003, 51 + i, (n) =>
    n.z > 0.54 ? null : fluff(n.x * 0.036, n.y),
  )
  for (const s of [-1, 1]) {
    k.oval3(head, 0x22180e, s * 0.028, 0.04, 0.04, 0.0056)
    k.oval3(head, 0xfff8e3, s * 0.031, 0.042, 0.044, 0.00145)
    k.oval3(g, color, s * 0.033, 0.065, -0.01, 0.014, 0.02, 0.036)
    for (let j = 0; j < 5; j++) {
      const y = 0.082 - 0.007 * j
      feather(
        down,
        [
          v(s * 0.035, y, 0.01),
          v(s * (0.041 + 0.006 * Math.sin(j * 0.8)), y, -0.014),
          v(s * 0.03, y + 0.007, -0.054 + 0.003 * j),
        ],
        [0.002, 0.007, 0.0005],
        striped ? 0xba7931 : 0xffdf8a,
      )
    }
  }
  down.build(g, 'down')
  tufts.build(head, 'fluff')
  k.drum(head, 0xe88321, 0, 0.025, 0.058, 0.001, 0.011, 0.021, 9).rotation.x = Math.PI / 2
  return (t) => {
    const time = t * 0.32 + i * 0.71,
      cycle = Math.floor(time),
      f = time - cycle
    const step = Math.min(1, f * 1.88),
      walk = Math.sin(Math.PI * step)
    const heading = cycle * 2.06 + i + step * 2.06
    g.position.set(home.x + 0.14 * Math.sin(heading), 0, home.z + 0.14 * Math.cos(heading))
    g.rotation.y = heading + Math.PI / 2 + 0.32 * Math.sin(time * 10)
    head.rotation.x = step === 1 ? 1.41 * Math.sin((f - 0.532) * 13.42) ** 2 : 0.1
    head.rotation.z = 0.12 * Math.sin(time * 8) * (1 - walk)
    head.position.y = 0.073 + 0.004 * walk * Math.sin(step * 48)
    legs.forEach((o, n) => {
      const phase = step * 24 + Math.PI * n
      o.position.y = 0.012 * walk * Math.max(0, Math.sin(phase))
      o.position.z = -0.016 * walk * Math.cos(phase)
    })
  }
}
export function birds(root, k) {
  const male = rooster(root.getObjectByName('wall-east'), k)
  const brood = C.chicks.map((c, i) => chick(root, k, c, i))
  return (t) => {
    brood.forEach((move) => move(t))
    return male(t)
  }
}
