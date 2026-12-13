import { CatmullRomCurve3, MathUtils } from 'three'
import { CHICKENS as C } from '../layout.js'
import { tau, v } from './rig.js'
import { Batch } from '../trees/geometry.js'
import { random } from '../textures/paint.js'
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
      toes.tube([v(0, 0.012, 0), v(j * 0.032, 0.007, 0.057)], [0.007, 0.002], gold, 5)
    toes.build(foot, 'claws')
    legs.push(foot)
  }
  return legs
}
function feather(batch, path, radii, color) {
  const curve = new CatmullRomCurve3(path)
  const n = (path.length - 1) * 5
  batch.tube(
    curve.getPoints(n),
    Array.from({ length: n + 1 }, (_, i) => {
      const j = Math.min(Math.floor(i / 5), radii.length - 2)
      return MathUtils.lerp(radii[j], radii[j + 1], i / 5 - j)
    }),
    color,
    8,
  )
}
function rooster(root, k) {
  const { frame, oval3, drum } = k
  const d = C.rooster
  const g = frame(root, 'rooster', d.x, d.y, d.z, (d.rot * Math.PI) / 180)
  feet(g, k, 1)
  oval3(g, 0x222326, 0, 0.236, -0.013, 0.118, 0.147, 0.176)
  oval3(g, 0x812b14, 0, 0.297, -0.039, 0.116, 0.093, 0.165)
  const plumes = new Batch()
  for (const s of [-1, 1]) {
    oval3(g, 0x8d2c11, 0.09 * s, 0.267, -0.037, 0.053, 0.095, 0.137).rotation.x = -0.21
    for (let j = 0; j < 8; j++) {
      const y = 0.307 - j * 0.014
      feather(
        plumes,
        [v(s * 0.112, y, 0.013), v(s * 0.139, y - 0.01, -0.079), v(s * 0.121, y - 0.04, -0.181 + j * 0.006)],
        [0.009, 0.015, 0.002],
        j > 4 ? teal : j % 2 ? 0xa53415 : 0xd4631f,
      )
    }
    for (let j = 0; j < 7; j++) {
      const x = s * (0.016 + j * 0.009),
        h = 0.589 - j * 0.033,
        z = -0.359 + j * 0.011
      feather(
        plumes,
        [
          v(x, 0.31, -0.105),
          v(x, 0.41 - j * 0.021, -0.192),
          v(x * 1.33, h - 0.039, z + 0.094),
          v(x * 1.42, h, z),
          v(x * 1.52, h - 0.021, z - 0.08),
          v(x * 1.6, h - 0.122, z - 0.139),
        ],
        [0.011, 0.022, 0.024, 0.019, 0.012, 0.001],
        j % 2 ? 0x155152 : 0x142638,
      )
    }
  }
  plumes.build(g, 'sickle-feathers', { roughness: 0.3 })
  const neck = frame(g, 'hackles', 0, 0.301, 0.093)
  oval3(neck, 0xd88917, 0, 0.058, 0.016, 0.083, 0.136, 0.087)
  const feathers = new Batch()
  for (let j = 0; j < 32; j++) {
    const a = (tau * j) / 32,
      x = Math.sin(a),
      z = Math.cos(a)
    feather(
      feathers,
      [
        v(0.049 * x, 0.149, 0.027 + 0.05 * z),
        v(0.081 * x, 0.082, 0.016 + 0.076 * z),
        v(0.102 * x, 0.01, 0.117 * z),
        v(0.113 * x, -0.051 + 0.016 * Math.sin(a * 13), 0.117 * z - 0.02),
      ],
      [0.006, 0.012, 0.009, 0.001],
      j % 3 ? 0xe39822 : 0xc56916,
    )
  }
  feathers.build(neck, 'golden-cape')
  const head = frame(neck, 'rooster-head', 0, 0.182, 0.038)
  oval3(head, 0xd69521, 0, 0, 0, 0.058, 0.067, 0.067)
  for (let j = 0; j < 6; j++) {
    oval3(
      head,
      red,
      0,
      0.067,
      -0.067 + j * 0.023,
      0.013,
      0.034 + 0.017 * Math.sin(j * 0.61),
      0.023,
    ).rotation.x = -0.34
  }
  for (const s of [-1, 1]) {
    oval3(head, red, s * 0.018, -0.061, 0.048, 0.018, 0.051, 0.024)
    oval3(head, 0xfff3db, s * 0.054, -0.014, -0.01, 0.009, 0.021, 0.016)
    oval3(head, 0x1b1510, s * 0.05, 0.011, 0.031, 0.009)
    oval3(head, 0xffe8cc, s * 0.057, 0.014, 0.033, 0.003)
  }
  drum(head, gold, 0, 0, 0.081, 0.002, 0.023, 0.059, 12).rotation.x = Math.PI / 2
  const beak = drum(head, 0xc4781b, 0, -0.017, 0.08, 0.002, 0.015, 0.052, 12)
  return (t) => {
    const preen = Math.max(0, Math.sin(0.57 * t - 1.42)) ** 9
    const crow = Math.max(0, Math.cos(0.51 * t - 1.39)) ** 12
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
  const color = i === 1 || i === 7 ? 0xd29438 : 0xffda76
  const legs = feet(g, k, 0.313)
  k.shade(g, 0, 0, 0.164, 0.18)
  const head = k.frame(g, 'peck', 0, 0.07, 0.022)
  k.oval3(g, color, 0, 0.057, 0, 0.043, 0.043, 0.055)
  k.oval3(head, color, 0, 0.034, 0.017, 0.036, 0.037, 0.038)
  const r = random(29 + i),
    down = new Batch()
  for (let j = 0; j < 135; j++) {
    const u = r() * tau,
      w = r() * 2 - 1,
      q = Math.sqrt(1 - w * w)
    const p = v(q * Math.cos(u) * 0.043, w * 0.043, q * Math.sin(u) * 0.055)
    down.tube(
      [
        p
          .clone()
          .multiplyScalar(0.9)
          .add(v(0, 0.057, 0)),
        p.multiplyScalar(1.12).add(v(0, 0.057, 0)),
      ],
      [0.003, 0.0002],
      color,
      3,
    )
  }
  if (color !== 0xffda76) {
    g.userData.striped = true
    for (const x of [-0.019, 0, 0.019])
      down.tube(
        [v(x, 0.075, -0.045), v(x, 0.092, -0.025), v(x, 0.101, 0.005), v(x, 0.091, 0.024)],
        0.006,
        0x794824,
      )
  }
  down.build(g, 'down')
  for (const s of [-1, 1]) {
    k.oval3(head, 0x221f19, s * 0.025, 0.041, 0.042, 0.005)
    k.oval3(g, color, s * 0.032, 0.062, -0.01, 0.015, 0.023, 0.036)
  }
  k.drum(head, 0xe88321, 0, 0.025, 0.058, 0.001, 0.011, 0.021, 9).rotation.x = Math.PI / 2
  return (t) => {
    const time = t * 0.32 + i * 0.71,
      cycle = Math.floor(time),
      f = time - cycle
    const step = Math.min(1, f * 1.88),
      walk = Math.sin(Math.PI * step)
    const heading = cycle * 2.06 + i + step * 2.06
    g.position.set(
      home.x + 0.14 * Math.sin(heading),
      0.007 * walk * Math.abs(Math.sin(step * 19)),
      home.z + 0.14 * Math.cos(heading),
    )
    g.rotation.y = heading + Math.PI / 2 + 0.32 * Math.sin(time * 10)
    head.rotation.x = step === 1 ? 1.41 * Math.sin((f - 0.532) * 13.42) ** 2 : 0.1
    legs.forEach((o, n) => (o.position.y = 0.015 * walk * Math.max(0, Math.sin(step * 24 + Math.PI * n))))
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
