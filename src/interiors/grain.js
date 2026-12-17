import { Batch, v } from '../trees/geometry.js'
import {
  CircleGeometry,
  Color,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { EAST_ROOM as E } from '../layout.js'
import { canvas, texture, grain, random, fill, wash, oval } from '../textures/paint.js'
import { painted } from './craft.js'

const { r, h } = E.vat
const crops = {
  wheat: ['#b18042', '#dfb972', 7, 3],
  corn: ['#c67b19', '#ffbe35', 8, 6],
  mungbean: ['#4b5a29', '#909b43', 5, 3.7],
  sesame: ['#b89567', '#f6e2b8', 3.7, 2.1],
  rapeseed: ['#31231e', '#53453a', 2.6, 2.6],
  sack: ['#ba812d', '#edc368', 3.6, 3.2],
}

// The lip and the inside are part of one continuous lime-plaster surface.
const profile = [
  [0, 0],
  [0.34, 0],
  [0.36, 0.028],
  [0.363, 0.051],
  [0.363, 0.062],
  [0.366, 0.071],
  [0.372, 0.102],
  [0.38, 0.19],
  [0.387, 0.29],
  [0.397, 0.47],
  [0.407, 0.76],
  [0.402, h - 0.085],
  [r - 0.014, h - 0.065],
  [r - 0.006, h - 0.063],
  [r, h - 0.054],
  [r + 0.003, h - 0.036],
  [r, h - 0.012],
  [r - 0.014, h],
  [r - 0.048, h],
  [r - 0.062, h - 0.024],
  [0.36, 0.72],
  [0.31, 0.066],
  [0, 0.066],
]
function plaster() {
  const c = canvas(1024, 512),
    rnd = random(47)
  fill(c, '#d1cbbb')
  for (let i = 0; i < 105; i++) {
    const x = rnd() * 1024,
      y = rnd() * 512
    wash(c, x, y, 24 + rnd() * 73, '#715f4530')
    oval(c, '#91745428', x, y, 2 + rnd() * 5, 8 + 41 * rnd(), 0.02)
  }
  for (let i = 0; i < 1800; i++) {
    const x = rnd() * 1024,
      y = 512 - rnd() ** 3 * 56
    oval(c, '#673e2459', x, y, 1 + rnd() * 5, 1 + rnd() * 6)
  }
  for (let i = 0; i < 6400; i++) oval(c, '#56382044', rnd() * 1024, rnd() * 512, rnd() * 1.2)
  grain(c, 0.94)
  const map = texture(c)
  return new MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.003, roughness: 0.97 })
}
function label(g, name, k, rnd) {
  const c = canvas(160, 400)
  fill(c, '#bc231b')
  grain(c, 0.72)
  c.font = 'bold 123px "STKaiti","KaiTi","Noto Serif CJK SC",serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#22120e'
  ;[...name].forEach((ch, i) => {
    c.save()
    c.translate(80, 200 + (i - (name.length - 1) / 2) * (name.length === 2 ? 148 : 119))
    c.rotate((rnd() - 0.5) * 0.096)
    c.fillText(ch, 0, 0, 133)
    c.restore()
  })
  const paper = new MeshStandardMaterial({ map: texture(c), roughness: 0.94 })
  const tilt = (rnd() - 0.5) * 0.07
  const strip = k.cloth(
    g,
    paper,
    (u, v) => {
      const y = 0.56 + (0.5 - v) * 0.34 + (u - 0.5) * tilt
      const radius = 0.397 + ((y - 0.47) * 0.01) / 0.29 + 0.003 + 0.004 * v ** 9
      const angle = (u - 0.5) * 0.355 + (v - 0.5) * tilt
      return [radius * Math.sin(angle), y, radius * Math.cos(angle)]
    },
    16,
    10,
  )
  strip.name = 'label-' + name
  strip.castShadow = false
}
function cover(g, k) {
  const lid = k.frame(g, 'wood-lid', 0, h + 0.015, 0, 0.31)
  for (let j = -3; j <= 3; j++) {
    const z = j * 0.12
    // Clip each plank to the same circle, leaving fine seams.
    const board = k.cloth(
      lid,
      k.paint('plank', 0xc49873),
      (u, v) => {
        const depth = z + 0.118 * (v - 0.5)
        return [(2 * u - 1) * Math.sqrt(0.426 ** 2 - depth ** 2), 0.014, depth]
      },
      2,
      16,
    )
    board.geometry.attributes.uv.array.forEach((_, i, uv) => {
      if (i % 2) uv[i] = uv[i] * 0.06 + 0.5 + z
    })
  }
  k.drum(lid, 0x684024, 0, -0.003, 0, 0.426, 0.426, 0.031, 48)
  k.box(lid, 'wood', 0, 0.039, 0, 0.048, 0.05, 0.285, 0x966b43)
  for (const z of [-0.104, 0.104]) k.drum(lid, 0x433122, 0, 0.065, z, 0.006, 0.006, 0.003)
}
function scoop(g, k) {
  const spoon = k.frame(g, 'grain-scoop', 0.045, h - 0.052, 0.024, -0.65)
  spoon.rotation.z = 0.53
  const bowl = k.pot(spoon, 0xc9893b, 0, 0, 0, [
    [0, 0],
    [0.059, 0.014],
    [0.082, 0.053],
    [0.089, 0.1],
    [0.08, 0.097],
    [0.069, 0.053],
    [0.052, 0.024],
    [0, 0.012],
  ])
  bowl.scale.x = 1.3
  k.line(spoon, 0xb16b29, 0.019, [0.092, 0.061, 0], [0.156, 0.088, 0], [0.3, 0.126, 0])
  k.ball(spoon, 0xc48c47, 0.298, 0.125, 0, 0.033, 0.022, 0.023)
}
function mound(g, k, type, rnd) {
  const [shade, light, a, b] = crops[type]
  const surface = painted(
    shade,
    (c, r) => {
      for (let i = 0; i < Math.round(530000 / (a * b)); i++) {
        const x = 512 * r(),
          y = 512 * r(),
          angle = Math.PI * r()
        oval(c, '#30190777', x + 1, y + 1, a, b, angle)
        oval(c, light, x, y, a * 0.91, b * 0.9, angle)
        oval(c, '#ffffff49', x - 1, y - 1, a * 0.56, b * 0.22, angle)
      }
    },
    0.82,
  )
  const geo = new CircleGeometry(0.367, 64)
  const disc = k.part(g, geo, surface, 0, h - 0.067, 0)
  disc.rotation.x = -Math.PI / 2
  disc.name = 'crop-' + type
  const n = type === 'rapeseed' || type === 'sesame' ? 520 : 900
  const grains = new InstancedMesh(new SphereGeometry(1, 6, 4), k.paint(0xffffff), n)
  grains.name = 'seeds-' + type
  const item = new Object3D()
  for (let i = 0; i < n; i++) {
    const angle = i * 2.4,
      radius = 0.354 * Math.sqrt(rnd())
    item.position.set(
      radius * Math.cos(angle),
      h - 0.066 + 0.029 * (1 - (radius / 0.354) ** 2) * rnd(),
      radius * Math.sin(angle),
    )
    item.rotation.set(rnd(), rnd() * Math.PI, rnd())
    item.scale.set(a * 0.0015, b * 0.0014, b * 0.0015)
    item.updateMatrix()
    grains.setMatrixAt(i, item.matrix)
    grains.setColorAt(i, new Color(light).lerp(new Color(shade), rnd()))
  }
  g.add(grains)
  if (type === 'sack') {
    const burlap = painted('#b79563', (c) => {
      for (let i = 0; i < 512; i += 5) {
        fill(c, '#56351877', i, 0, 1, 512)
        fill(c, '#f4d49399', 0, i, 512, 2)
      }
      for (let x of [57, 68, 415, 426]) fill(c, '#67432d', x, 0, 5, 512)
    })
    const sack = k.frame(g, 'grain-sack', 0, h + 0.036, 0, -0.27)
    for (const side of [-1, 1]) {
      const o = k.part(
        sack,
        new RoundedBoxGeometry(0.55, 0.104, 0.42, 4, 0.05),
        burlap,
        0,
        side * 0.045,
        0,
      )
      o.rotation.y = side * 0.05
    }
    k.line(sack, 0x725235, 0.006, [-0.25, 0.068, 0.202], [0, 0.052, 0.216], [0.24, 0.061, 0.201])
  }
}
function cotton(g, k, rnd) {
  const wool = painted('#fff9e8', (c, r) => {
    for (let i = 0; i < 2300; i++) oval(c, '#94866b20', 512 * r(), 512 * r(), r() * 7, 2, r() * 3)
  })
  for (let i = 0; i < 42; i++) {
    const a = i * 2.4,
      d = 0.31 * Math.sqrt(i / 42)
    const o = k.ball(
      g,
      0xffffff,
      d * Math.cos(a),
      h + 0.102 - d * d * 1.23 + rnd() * 0.057,
      d * Math.sin(a),
      0.087,
      0.089,
      0.082,
    )
    o.material = wool
  }
}
export function stores(root, k) {
  const rnd = random(964),
    lime = plaster()
  const shade = canvas(128)
  wash(shade, 64, 64, 63, '#221509cb')
  for (const { x, z, label: name, fill: type } of E.vats) {
    const angle = type === 'cotton' ? Math.PI / 4 : z < 2 * r ? 0 : Math.PI / 2
    const g = k.frame(root, 'vat-' + name, x, 0, z, angle)
    const body = k.pot(g, 0, 0, 0, 0, profile)
    body.material = lime
    body.userData.solid = true
    body.userData.radius = r
    body.rotation.y = 2 * Math.PI * rnd()
    const uv = body.geometry.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setY(i, profile[i % profile.length][1] / h)
    const shadow = k.face(g, shade, 0, 0.004, 0, 1.12, 1.12)
    shadow.rotation.x = -Math.PI / 2
    shadow.material.depthWrite = false
    label(g, name, k, rnd)
    const chips = new Batch()
    for (let j = 0; j < 36; j++) {
      const angle = j * 2.4 + x,
        z = Math.cos(angle),
        s = Math.sin(angle)
      const place = (y, f) => v((r - 0.018 + f) * s, y, (r - 0.018 + f) * z)
      const c = j % 4 ? 0xb9ab94 : 0x857666
      chips.oval(
        place(h - 0.0008, 0.011 * Math.sin(j * 7)),
        0.003 + 0.002 * Math.cos(x + j),
        0.0016,
        0.0035,
        c,
        5,
      )
    }
    chips.build(g, 'plaster-aggregate')
    if (type === 'lid') cover(g, k)
    else if (type === 'cotton') cotton(g, k, rnd)
    else mound(g, k, type, rnd)
    if (type === 'corn' || type === 'wheat') scoop(g, k)
    if (type === 'corn' || type === 'sesame')
      for (let i = 0; i < 15; i++) {
        const kernel = k.ball(
          g,
          0xd79426,
          (rnd() - 0.5) * 0.77,
          0.006,
          0.48 + rnd() * 0.39,
          0.008,
          0.006,
          0.011,
        )
        kernel.rotation.y = rnd() * 6
      }
  }
}
