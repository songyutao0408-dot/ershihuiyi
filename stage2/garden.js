import { bladeTexture } from './veins.js'
import { CatmullRomCurve3, Color } from 'three'
import { GARDEN, PLANTING } from '../src/layout.js'
import { rows } from '../src/garden/trellis.js'
import {
  Relief,
  tone,
  v,
  sin,
  cos,
  PI,
  tau,
  clamp,
  gauss,
  abs,
  max,
  mix,
  ring,
  sides,
  loop,
  skin,
  finish,
  remove,
} from './form.js'

function cane(row, bed, bean) {
  const b = new Relief(bean ? 823 : 262),
    r = b.r
  const x = (GARDEN.rect.x0 + GARDEN.rect.x1) * 0.5
  const { height: h, halfWidth: w } = PLANTING.trellis
  const X = rows(bed)
  for (const z of X) {
    for (const side of sides) {
      // Split culm at the open end. Raised collars and dark bud scars at each node.
      const a = v(x + w * side, 0.08, z),
        d = v(x - 0.065 * side, h + 0.218, z + side * 0.024)
      const angle = 0.21 + r() * 0.61
      const stem = (t) => a.clone().lerp(d, t)
      const rings = Array.from({ length: 8 }, (_, i) => (i + 0.74 + r() * 0.2) / 9)
      b.grid(14, 50, (u, t) => {
        const rad = 0.025 - 0.008 * t + 0.00045 * cos(31 * u + 0.3 * sin(t * 8))
        const f =
          1 - 0.45 * gauss(t / 0.12) + 0.12 * cos(8 * t + angle) + 0.21 * cos(28 * u + angle) + 0.1 * r()
        const p = stem(t).add(v(rad * cos(tau * u), rad * cos(tau * u) * side * 0.34, rad * sin(tau * u)))
        return [p, tone(mix(0xbd984e, 0x858040, angle), f), u, t]
      })
      for (const t of rings) {
        const p = stem(t),
          w = 0.026 - 0.008 * t
        for (let j = 0; j < 2; j++)
          b.tube(
            ring(
              (a) => p.clone().add(v(w * cos(a), 0.33 * side * w * cos(a) + j * 0.005, w * sin(a))),
              12,
            ),
            0.0029,
            j ? 0xdac085 : 0x775730,
            4,
          )
        b.oval(p.clone().add(v(-w, 0.003, 0.004)), 0.004, 0.007, 0.005, 0x72562f, 4)
      }
      loop(b, d, 0.014, 0.003, 0xebd4a4, 12)
      b.oval(d, 0.013, 0.001, 0.013, 0x715839, 6)
      for (let j = 0; j < 10; j++) {
        const t = 0.08 + r() * 0.81,
          p = stem(t)
        const c = Array.from({ length: 31 }, (_, i) => {
          const l = i / 30
          return p
            .clone()
            .add(
              v(
                -0.097 * l + 0.014 * sin(l * 21),
                0.133 * l + 0.011 * cos(21 * l) - 0.011,
                0.054 * sin(l * 3),
              ),
            )
        })
        b.tube(c, 0.00097, j % 4 ? 0x9caa4e : 0x977541, 3)
      }
    }
    for (let j = 0; j < 5; j++) {
      b.tube(
        ring((a) => v(x + 0.065 * cos(a), h + 0.05 * sin(a), z + (j - 2) * 0.008 + 0.023 * sin(a)), 22),
        0.0043,
        tone(0x8d6037, 0.79 + 0.37 * r()),
        5,
      )
    }
    for (let j = 0; j < 8; j++) {
      const t = r() * 0.041
      b.tube(
        [v(x - 0.061, h, z), v(x - 0.079, h - 0.049, z + t), v(x - 0.056, h - 0.118 + t, z + 0.02 + t)],
        [0.003, 0.002, 0.0003],
        0xac8651,
        4,
      )
    }
  }
  b.tube([v(x, h, bed.z0 - 0.05), v(x, h, bed.z1 + 0.05)], 0.026, 0xa58144, 13)
  for (let z = bed.z0; z < bed.z1; z += 0.27)
    b.tube(
      ring((a) => v(x + 0.027 * cos(a), h + 0.027 * sin(a), z), 13),
      0.0035,
      0x6c4926,
      5,
    )
  remove(row, 'bamboo')
  finish(row, b, 'trellis' + Number(bean), {}, 'oil')
  const soil = new Relief(190)
  for (const s of sides)
    for (let i = 0; i < 370; i++) {
      const u = 0.6 * (r() - 0.5),
        z = bed.z0 + (bed.z1 - bed.z0) * r(),
        d = 0.003 + r() ** 2 * 0.022
      const y = 0.128 * max(0, cos((PI * u) / 0.67)) ** 0.64 + 0.011 * sin(8 * z)
      const p = v(x + w * s + u, y - 0.006, z)
      soil.oval(p, d * 1.31, d * 0.73, d, tone(0x886041, 0.53 + 0.71 * r()), 4)
      if (i % 5 === 0)
        soil.tube(
          [p, p.clone().add(v(0.074 * r(), 0.007, r() * 0.046))],
          [0.003, 0.001],
          i % 3 ? 0xc7a562 : 0x866734,
          3,
        )
    }
  finish(row, soil, 'clods' + Number(bean), {}, 'loess')
}
function harvest(row, bean) {
  const name = bean ? 'pods' : 'gourds',
    crop = row.getObjectByName(name)
  const b = new Relief(bean ? 801 : 234),
    r = b.r
  for (const spine of crop.userData.spines) {
    const path = new CatmullRomCurve3(spine)
    const phase = r() * tau,
      size = 0.82 + 0.22 * r()
    const width = (t) =>
      size *
      (bean
        ? 0.0079 * (0.9 + 0.11 * sin(t * 69 + phase)) * clamp(0.08 + (1 - t) * 9) * clamp(0.47 + t * 7)
        : (0.008 + 0.031 * sin(t * 1.93) ** 1.6) * clamp(0.32 + (1 - t) * 10))
    const n = bean ? 9 : 40,
      m = bean ? 33 : 26
    const line = Array.from({ length: m + 1 }, (_, i) => path.getPoint(i / m))
    b.grid(n, m, (u, t, i, j) => {
      const a = tau * u + 0.69 * t + phase
      const sides = bean ? 1 + 0.095 * cos(2 * a) : 1 + 0.096 * cos(tau * 10 * u)
      const w = width(t) * sides
      const k = bean
        ? 0.92 + 0.15 * cos(a * 2) + 0.14 * r()
        : 0.91 + 0.23 * cos(tau * 10 * u) + 0.19 * r() + 0.06 * cos(39 * a)
      const c = mix(bean ? 0x568737 : 0x385e28, bean ? 0xa1bd54 : 0x73983c, 0.13 + 0.85 * sin(2.2 * t))
      return [line[j].clone().add(v(w * cos(a), 0, w * sin(a))), tone(c, k), u, t]
    })
    const tip = spine.at(-1)
    if (!bean)
      for (let i = 0; i < 6; i++) {
        const a = (i * tau) / 6
        b.tube(
          [
            tip.clone().add(v(0.012 * cos(a), 0.002, 0.012 * sin(a))),
            tip.clone().add(v(0.006 * cos(a), -0.006, 0.006 * sin(a))),
            tip.clone().add(v(0.008 * cos(a + 0.7), -0.016, 0.008 * sin(a + 0.7))),
          ],
          [0.005, 0.004, 0.0004],
          tone(0x765026, 0.72 + 0.41 * r()),
          5,
        )
      }
    else b.tube([tip, tip.clone().add(v(0.003, -0.014, 0.002))], [0.0016, 0.0001], 0x817137, 4)
  }
  remove(row, name)
  finish(row, b, name, { roughness: 0.58 })
}
// Reuse stalk attachment axes, then build each blade with a curved centre and serrated rim.
function blades(parent, kind) {
  const host = parent.getObjectByName('leaves-' + kind)
  const { position: p, color: c } = host.geometry.attributes
  const b = new Relief(669),
    r = b.r
  const leaf = (i) => v().fromBufferAttribute(p, i)
  const loofah = kind === 'loofah',
    bean = kind === 'bean',
    long = kind === 'flowers'
  const rows = loofah ? 12 : long ? 10 : 7
  for (let i = 0; i < p.count; i += 6) {
    const start = leaf(i).lerp(leaf(i + 2), 0.5),
      tip = leaf(i + 4)
    const a = leaf(i + 2)
        .sub(leaf(i))
        .multiplyScalar(0.5),
      e = leaf(i + 5)
        .sub(leaf(i + 3))
        .multiplyScalar(0.5)
    const up = a.clone().cross(tip.clone().sub(start)).normalize()
    const color = new Color().fromBufferAttribute(c, i).multiplyScalar(1.21)
    const age = r(),
      phase = tau * r(),
      l = a.length()
    const point = (u, t, j) => {
      const shape = loofah
        ? [0.14, 0.55, 0.85, 0.6, 0.81, 0.99, 0.84, 0.58, 0.63, 0.57, 0.349, 0.18, 0.018][j]
        : 0.019 +
          sin(t ** (bean ? 0.8 : 1) * PI) ** (long ? 0.83 : 0.59) * (j % 2 ? (long ? 0.86 : 0.96) : 0.99)
      const mid = start.clone().lerp(tip, t)
      const curl =
        sin(PI * t) *
          (0.16 + 0.29 * u * u + 0.21 * cos(t * 6 + phase) * u + 0.077 * sin(14 * t + phase) * u * u) -
        0.21 * t * t
      return mid.addScaledVector(a.clone().lerp(e, t), shape * u).addScaledVector(up, l * curl)
    }
    b.grid(4, rows, (q, t, k, j) => {
      const u = 2 * q - 1
      const yell = age > 0.87 ? (age - 0.87) * 5.2 * (0.43 + t) : 0
      const pigment = mix(color, 0xb49439, yell)
      return [point(u, t, j), tone(pigment, (0.68 + 0.35 * t + 0.22 * r()) * (k === 2 ? 1.14 : 1)), q, t]
    })
  }
  const m = finish(parent, b, 'blade-' + kind, { roughness: 0.68 })
  if (typeof document !== 'undefined') m.material.map = bladeTexture()
  m.material.onBeforeCompile = host.material.onBeforeCompile
  m.material.customProgramCacheKey = host.material.customProgramCacheKey
  m.customDepthMaterial = host.customDepthMaterial
  remove(parent, host.name)
}
function centers(parent, name) {
  const source = parent.getObjectByName(name),
    b = new Relief(832),
    r = b.r
  for (const { p, forward, radius, angle, kind } of source.userData.blooms) {
    const side = v(-sin(angle), 0, cos(angle)),
      up = side.clone().cross(forward)
    const double = kind === 'pink' || kind === 'red'
    if (double) {
      b.tube(
        [
          p,
          p
            .clone()
            .addScaledVector(forward, -0.015)
            .add(v(0, -0.012, 0)),
          p
            .clone()
            .addScaledVector(forward, -0.019)
            .add(v(0, -0.018, 0.005)),
        ],
        [0.0046, 0.002, 0.00028],
        0xab4242,
        5,
      )
    }
    const h = radius * (double ? 0.23 : 0.34)
    const count = double ? 10 : kind === 'ginger' ? 59 : 11
    for (let j = 0; j < count; j++) {
      const a = j * 2.39996,
        w = radius * (double ? 0.16 : 0.26) * Math.sqrt(j / count)
      const q = p
        .clone()
        .addScaledVector(side, w * cos(a))
        .addScaledVector(up, w * sin(a))
        .addScaledVector(forward, h * (1.05 - (0.23 * j) / count))
      b.tube(
        [q, q.clone().addScaledVector(forward, radius * (0.061 + 0.063 * r()))],
        [radius * 0.036, radius * 0.016],
        tone(j < count * 0.54 && !double ? 0x81350d : 0xffb633, 0.62 + 0.52 * r()),
        4,
      )
    }
  }
  finish(parent, b, 'pollen-' + name)
}
export function gardenWork(root) {
  const g = root.getObjectByName('beds')
  for (const [i, bed] of GARDEN.beds.entries()) {
    const row = g.getObjectByName(i ? 'beans' : 'loofahs')
    cane(row, bed, !!i)
    harvest(row, !!i)
    blades(row, i ? 'bean' : 'loofah')
    if (!i) centers(row, 'vine')
  }
  for (const [kind, name] of [
    ['flowers', 'double-flowers'],
    ['ginger', 'sunflowers'],
  ]) {
    const parent = root.getObjectByName(kind)
    blades(parent, kind)
    centers(parent, name)
  }
}
