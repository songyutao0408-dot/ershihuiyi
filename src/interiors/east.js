import { MeshStandardMaterial } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { EAST_ROOM as E } from '../layout.js'
import { canvas, fill, texture, stroke, oval, random } from '../textures/paint.js'
import { craft, painted, flower } from './craft.js'
import { stores } from './grain.js'
import { geckos } from './geckos.js'

function bed(root, k) {
  const { x0, length: l, width: w, height: h } = E.bed
  const g = k.frame(root, 'east-bed', x0 + l / 2, 0, E.size.d - w / 2 - 0.033)
  const plank = (...args) => k.box(g, 'wood', ...args, 0x98613d)
  k.solid(g, 0, h / 2, 0, l, h, w)
  for (const side of [-1, 1]) {
    const height = side < 0 ? 0.92 : 0.595,
      x = side * (l / 2 - 0.041)
    for (const end of [-1, 1]) plank(x, height / 2, end * (w / 2 - 0.05), 0.076, height, 0.076)
    plank(x, (height + 0.38) / 2, 0, 0.05, height - 0.38, w - 0.125)
    plank(x, height, 0, 0.081, 0.043, w - 0.022)
    plank(0, h - 0.067, side * (w / 2 - 0.035), l - 0.112, 0.126, 0.061)
    for (const z of [-0.56, 0.56])
      k.drum(g, 0x483226, x + 0.028 * side, 0.462, z, 0.011, 0.011, 0.009).rotation.z = Math.PI / 2
  }
  plank(0, h - 0.023, 0, l - 0.1, 0.043, w - 0.08)
  const fabric = painted('#e1dbbd', (c) => {
    for (let i = 0; i < 512; i += 4) {
      fill(c, '#51362536', i, 0, 1, 512)
      fill(c, '#fffbe688', 0, i, 512, 1)
    }
    for (let i = 0; i < 512; i += 85) {
      for (const [offset, width, color] of [
        [0, 9, '#2e526690'],
        [12, 2, '#274c6e'],
        [40, 2, '#9f5543a6'],
        [68, 2, '#2d5275'],
      ]) {
        fill(c, color, 0, i + offset, 512, width)
        fill(c, color, i + offset, 0, width, 512)
      }
    }
  })
  const pad = (m, x, y, z, a, b, c) => k.part(g, new RoundedBoxGeometry(a, b, c, 4, 0.042), m, x, y, z)
  pad(k.paint(0xc0ab89), 0, h + 0.039, 0, l - 0.136, 0.08, w - 0.062)
  pad(fabric, 0, h + 0.081, 0, l - 0.13, 0.059, w - 0.022)
  const pillow = painted('#d1d9bf', (c) => {
    for (let x = 36; x < 512; x += 72) for (let y = 42; y < 512; y += 88) flower(c, x, y, 10, '#708e9c')
  })
  pad(pillow, -0.675, h + 0.185, -0.088, 0.385, 0.157, 0.72).rotation.y = 0.06
  for (let i = 0; i < 2; i++) {
    const quilt = painted(
      i ? '#872b36' : '#35664e',
      (c) => {
        for (let j = 0; j < 7; j++)
          for (let n = 0; n < 5; n++) flower(c, 39 + j * 73, 48 + n * 104, 15, '#f7d79baa')
        for (const x of [12, 490]) fill(c, '#ecdfbca8', x, 0, 8, 512)
      },
      0.42,
    )
    const fold = k.frame(g, 'folded-quilt', 0.565, h + 0.194 + i * 0.156, 0.053, 0.036 - i * 0.065)
    k.part(fold, new RoundedBoxGeometry(0.66, 0.157, 1.06, 4, 0.055), quilt, 0, 0, 0)
    k.box(fold, 0xede4cd, -0.327, 0.005, 0, 0.012, 0.066, 0.976)
    k.box(fold, 0xe9dac2, 0, 0.005, -0.53, 0.573, 0.057, 0.008)
  }
}

function webs(root, k) {
  const { w, h, d } = E.size
  const rnd = random(119)
  for (const [x, y, z, size] of [
    [0, h, 0, 0.71],
    [w, h, 0, 0.58],
    [w, h, d, 0.48],
    [0, h, d, 0.51],
    [0, 1.65, 0, 0.46],
  ]) {
    const c = canvas(512)
    const spokes = []
    for (let i = 0; i <= 14; i++) {
      const a = (i * Math.PI) / 14,
        l = 228 + rnd() * 24
      const p = [256 + Math.cos(a) * l, 12 + Math.sin(a) * l * 1.96]
      spokes.push(p)
      stroke(c, '#ddd8c7bc', 1.65, [[242, 62], p])
    }
    for (let n = 1; n < 13; n++) {
      let last
      for (const [u, v] of spokes) {
        const t = (n + rnd() * 0.55) / 13
        const p = [242 + (u - 242) * t, 62 + (v - 62) * t]
        if (last && rnd() > 0.12)
          stroke(c, '#e1deceb8', 1.36, [last, [(last[0] + p[0]) / 2, (last[1] + p[1]) / 2 + 8 * rnd()], p])
        if (rnd() < 0.27) oval(c, '#aca18fab', ...p, rnd() * 6, rnd() * 11)
        last = p
      }
    }
    const mat = new MeshStandardMaterial({ map: texture(c), transparent: true, depthWrite: false })
    const web = k.cloth(
      root,
      mat,
      (u, v) => {
        const dx = (Math.max(0, u - 0.5) + 0.12 * v + 0.02) * size,
          dz = (Math.max(0, 0.5 - u) + 0.12 * v + 0.02) * size
        return [x ? x - dx : dx, y - 0.008 - v * size * 0.74, z ? z - dz : dz]
      },
      16,
      8,
    )
    web.name = 'dust-web'
  }
}
export function eastRoom(yard, tools) {
  const root = yard.getObjectByName('interior-anchor-east')
  const k = craft(tools)
  stores(root, k)
  bed(root, k)
  webs(root, k)
  const ceiling = k.box(root, 'lime', E.size.w / 2, E.size.h - 0.003, E.size.d / 2, E.size.w, 0.006, E.size.d)
  ceiling.userData.layer = 'roof'
  return geckos(root, k)
}
