import { CHARACTERS as C, KITCHEN as K } from '../layout.js'
import { person, v, tau } from './rig.js'
import { painted } from '../interiors/craft.js'
import { random, fill, wash } from '../textures/paint.js'
import { Batch } from '../trees/geometry.js'

export function washing(root, k) {
  const m = C.mother
  const { frame, box, oval3, drum, ring } = k
  const g = frame(root, 'mother', m.x, 0, m.z, (m.rot * Math.PI) / 180)
  const woman = person(g, k, 'mother', m.height, 0.402)
  k.block(g, 0.239)
  box(g, 'wood', 0, 0.286, 0, 0.413, 0.037, 0.26)
  for (const [i, s] of [-1, 1].entries()) {
    box(g, 'wood', s * 0.148, 0.14, 0, 0.037, 0.28, 0.201)
    woman.legs[i](v(0.342 * s, 0.05, 0.31), null, v(s * 0.283, 0.432, 0.237))
  }
  const basin = frame(g, 'washtub', 0, 0, 0.733)
  k.block(basin, 0.408)
  k.shade(basin, 0, 0, 1.12, 1.12)
  k.shade(g, 0, 0.11, 1.05, 0.79)
  k.shade(g, 0.64, 0.13, 0.53, 0.44)
  const tub = k.pot(basin, 0xafb1af, 0, 0, 0, [
    [0, 0],
    [0.309, 0],
    [0.334, 0.023],
    [0.398, 0.196],
    [0.387, 0.202],
    [0.324, 0.032],
    [0, 0.012],
  ])
  tub.material = tub.material.clone()
  tub.material.roughness = 0.27
  ring(basin, 0xc4c7c7, 0, 0.201, 0, 0.399, 0.013).rotation.x = Math.PI / 2
  const suds = drum(basin, 0x959fa0, 0, 0.144, 0, 0.365, 0.365, 0.011, 64)
  suds.material = suds.material.clone()
  suds.material.roughness = 0.16
  const ripples = [0, 1, 2].map(() => {
    const o = ring(basin, 0xd9ede7, 0, 0.151, 0.012, 0.26, 0.002)
    o.rotation.x = -Math.PI / 2
    o.material = o.material.clone()
    o.material.transparent = true
    o.material.depthWrite = false
    o.userData.skipAO = true
    o.castShadow = false
    return o
  })
  const board = frame(g, 'washboard', 0, 0.317, 0.533)
  board.rotation.x = 0.716
  box(board, 'wood', 0, 0, 0, 0.311, 0.034, 0.546, 0xffdd98)
  for (let i = -10; i <= 10; i++) box(board, 'wood', 0, 0.02, 0.022 * i, 0.267, 0.013, 0.012, 0xffeda2)
  for (const s of [-1, 1]) box(board, 'wood', s * 0.148, 0.024, 0, 0.017, 0.017, 0.52)
  const cloth = frame(board, 'laundry', 0, 0.049, 0)
  const linen = painted(
    '#ccbda0',
    (c, rand) => {
      for (let i = 0; i < 512; i += 3) {
        fill(c, '#fff8de4c', i, 0, 1, 512)
        fill(c, '#725b472f', 0, i, 512, 1)
      }
      for (const y of [20, 27, 474, 481]) fill(c, '#728e96', 0, y, 512, 3)
      // The palms move with this patch of linen. Darken only the
      // shallow depressions under the palm and each fingertip.
      for (const side of [-1, 1]) {
        const x = 256 + side * 130
        wash(c, x, 261, 91, '#42251491')
        for (let j = -1.5; j < 2; j++) {
          wash(c, x + j * 31 - side * 12, 349, 49, '#57321769')
          wash(c, x + j * 31 - side * 19, 401, 33, '#55301d65')
        }
      }
      for (let i = 0; i < 1500; i++) fill(c, '#72584938', rand() * 512, rand() * 512, 2, 1)
    },
    0.78,
  )
  k.cloth(
    cloth,
    linen,
    (u, t) => {
      const x = 2 * u - 1,
        z = 2 * t - 1
      const ridge = 15 * x + 1.1 * Math.sin(4 * z + 5 * x)
      const wave = 0.007 * Math.cos(ridge) + 0.003 * Math.sin(31 * x - 2 * z)
      const pressure = Math.exp(-((Math.abs(x) - 0.5) ** 2) / 0.072)
      const h = 0.024 + wave * (1 - 0.64 * pressure) - 0.003 * pressure + 0.005 * Math.sin(6 * z + 4 * x)
      return [
        0.146 * x * (1 + 0.04 * Math.sin(5 * z + x)),
        h - 0.041 * (x ** 14 + z ** 12),
        0.124 * z + 0.009 * Math.sin(9 * x + z),
      ]
    },
    56,
    28,
  ).name = 'wet-linen'
  const r = random(64),
    foam = new Batch()
  for (let i = 0; i < 126; i++) {
    const a = r() * tau,
      rr = 0.256 + 0.087 * r(),
      size = 0.006 + r() * 0.015
    foam.oval(v(rr * Math.cos(a), 0.155, rr * Math.sin(a)), size, size * 0.61, size, 0xeee9d9, 6)
  }
  foam.build(basin, 'suds', { roughness: 0.25 })
  for (const [i, color] of [0x264172, 0x79232b, 0xd9c692].entries()) {
    const a = 1.05 + i * 2.02
    const fabric = k.paint(color).clone()
    fabric.roughness = 0.93
    const bundle = (parent, x, y, z, w, h, d, rot) => {
      const o = k.cloth(
        parent,
        fabric,
        (u, t) => {
          const phi = u * tau,
            theta = t * Math.PI
          const fold = 1 + 0.091 * Math.sin(7 * phi + 3 * theta) + 0.07 * Math.cos(13 * phi - 4 * theta)
          const r = fold * Math.sin(theta)
          return [
            w * r * Math.cos(phi),
            h * Math.cos(theta) + 0.01 * r * Math.cos(5 * phi + 2 * theta),
            d * r * Math.sin(phi) + 0.014 * Math.sin(theta * 4),
          ]
        },
        44,
        20,
      )
      o.position.set(x, y, z)
      o.rotation.y = rot
    }
    bundle(basin, 0.245 * Math.sin(a), 0.15, 0.245 * Math.cos(a), 0.1, 0.064, 0.107, i)
    bundle(g, 0.62, 0.046 + i * 0.073, 0.147 - 0.036 * i, 0.144, 0.055, 0.157, 0.5 * i)
  }
  woman.skull.rotation.set(-0.014, -0.133, 0.055)
  return (t) => {
    const slide = 0.115 * Math.cos(5.8 * t)
    cloth.position.z = slide
    ripples.forEach((o, i) => {
      const age = (t * 1.846 + i / 3) % 1
      o.scale.setScalar(0.39 + 0.91 * age)
      o.material.opacity = 0.69 * Math.sin(age * Math.PI)
    })
    woman.torso.rotation.x = 0.615 + slide * 0.8
    for (const [i, s] of [-1, 1].entries()) {
      const hand = v(s * 0.074, 0.086, slide)
        .applyEuler(board.rotation)
        .add(board.position)
      woman.arms[i](hand, v(s * 0.8, 0.17, -0.6), 0.44 + 0.36 * Math.sin(5.8 * t + s * 0.23))
    }
  }
}
export function stoking(root, k) {
  const c = C.girl
  const { frame, oval3, line } = k
  const g = frame(root.getObjectByName('kitchen'), 'girl', c.x, K.floor, c.z, (c.rot * Math.PI) / 180)
  const child = person(g, k, 'girl', c.height, 0.323)
  const print = child.suit.clone()
  print.map = child.suit.map.clone()
  print.map.repeat.set(1.65, 1)
  const skirt = k.cloth(
    g,
    print,
    (u, t) => {
      const a = tau * u,
        front = Math.max(0, Math.sin(a))
      const flare = Math.sin((Math.min(1, t * 1.57) * Math.PI) / 2)
      const pleat = 0.007 * Math.sin(12 * a + 1.2 * t) * flare
      const edge = Math.sin((t * Math.PI) / 2)
      const depth = 0.105 + 0.14 * flare + pleat + 0.024 * Math.max(0, -Math.sin(a)) * flare
      return [
        (0.135 + 0.062 * flare + pleat) * Math.cos(a),
        0.452 - (0.185 - 0.014 * front) * t ** 2.8 - 0.047 * edge * (1 - front) + 0.009 * Math.cos(8 * a) * t,
        0.052 + 0.115 * flare + depth * Math.sin(a) - 0.008 * t ** 4,
      ]
    },
    72,
    24,
  )
  skirt.name = 'floral-skirt'
  for (const [i, s] of [-1, 1].entries()) {
    child.legs[i](v(0.092 * s, 0.051, 0.302), null, v(s * 0.107, 0.343, 0.291))
    oval3(child.torso, child.suit, s * 0.134, 0.378, 0, 0.071, 0.074, 0.067)
  }
  k.shade(g, 0, 0.14, 0.64, 0.85)
  child.skull.rotation.set(0.21, -0.225, 0.022)
  const stick = frame(g, 'fire-poker', 0, 0, 0)
  line(stick, 0x825031, 0.014, [0, 0, -0.082], [0.035, -0.027, 0.199], [0.082, -0.063, 0.419])
  for (let j = 0; j < 4; j++)
    line(
      g,
      0x6c4423,
      0.017,
      [-0.213 - 0.024 * j, 0.023, 0.05],
      [-0.23 - 0.026 * j, 0.029, 0.23],
      [-0.239 - 0.018 * j, 0.03, 0.39 + 0.03 * Math.sin(j)],
    )
  return (t) => {
    const jab = Math.max(0, Math.cos(1.57 * t - 2.1)) ** 5
    child.torso.rotation.x = 0.318 + 0.136 * jab
    child.arms[1](v(0.111, 0.45, 0.264))
    stick.position.set(-0.145, 0.465, 0.328 + 0.119 * jab)
    child.arms[0](stick.position)
  }
}
