import { MeshStandardMaterial } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { WEST_ROOM as W } from '../layout.js'
import { stroke, fill } from '../textures/paint.js'
import { painted, flower, gold } from './craft.js'

export function bedding(root, { frame, box, part, cloth, ring, drum, line }) {
  const {
    size: { d, w },
    outer: { net },
    innerDoor,
  } = W
  const x = W.partition.x + W.partition.thickness / 2
  const mat = painted('#bd9b5d', (c, r) => {
    for (let i = -1; i < 66; i++)
      for (let j = 0; j < 32; j++) {
        const y = 8 * i + 8 * (j % 2)
        stroke(c, r() < 0.5 ? '#ebd69a' : '#d6bb78', 6, [
          [j * 16, y],
          [j * 16 + 16, 8 * i + 8 * (1 - (j % 2))],
        ])
      }
  })
  const pillow = painted('#eee3cc', (c) => {
    c.strokeStyle = '#a44838'
    c.lineWidth = 6
    c.strokeRect(21, 23, 470, 466)
    c.fillStyle = '#b12a28'
    c.font = 'bold 160px serif'
    c.fillText('囍', 176, 310)
  })
  const quilts = ['#813131', '#437961', '#c16a7a', '#374d72', '#bc372b'].map((bg) =>
    painted(
      bg,
      (c) => {
        for (let j = 0; j < 5; j++)
          for (let i = 0; i < 6; i++) flower(c, 44 + 85 * i, 50 + j * 102, 12, '#ffe5b487')
      },
      0.38,
    ),
  )
  function soft(g, m, x, y, z, w, h, d) {
    const o = part(g, new RoundedBoxGeometry(w, h, d, 3, 0.048), m, x, y, z)
    o.rotation.y = Math.sin(y * 54) * 0.038
    const welt = []
    for (const [a, b, start] of [
      [1, 1, 0],
      [-1, 1, 1],
      [-1, -1, 2],
      [1, -1, 3],
    ]) {
      for (let j = 0; j < 6; j++) {
        const t = ((start + j / 5) * Math.PI) / 2
        welt.push([
          a * (w / 2 - 0.054) + 0.048 * Math.cos(t),
          0,
          b * (d / 2 - 0.054) + 0.048 * Math.sin(t),
        ])
      }
    }
    line(o, 0xba926c, 0.0031, ...welt, welt[0]).name = 'piped-edge'
  }
  for (const inner of [false, true]) {
    // Work from the back edge, with the polished front rail facing local +z.
    const g = frame(
      root,
      inner ? 'inner-kang' : 'wood-kang',
      inner ? x : 0,
      0,
      inner ? 0 : d,
      inner ? 0 : Math.PI / 2,
    )
    const len = inner ? w - x : d,
      depth = inner ? W.kang.depth : W.outer.kang.width,
      h = inner ? W.kang.height : W.outer.kang.height
    box(
      g,
      inner ? 'lime' : 'plank',
      len / 2,
      h / 2,
      depth / 2,
      len,
      h,
      depth,
      inner ? 0xcac2aa : 0x855347,
    ).userData.solid = true
    if (!inner)
      for (let i = 0.1; i < len; i += 0.22) box(g, 'wood', i, 0.29, depth, 0.207, 0.52, 0.014, 0x865342)
    box(g, 0, len / 2, h, depth / 2, len, 0.018, depth).material = mat
    box(g, 'wood', len / 2, h - 0.03, depth, len, 0.093, 0.05, 0x673520)
    for (let i = 0; i < 5; i++) {
      soft(g, quilts[i], inner ? len - 0.62 : len * 0.56, h + 0.083 + i * 0.15, 0.44, 0.99, 0.147, 0.78)
      box(g, 0xefe4d1, inner ? len - 0.62 : len * 0.56, h + 0.074 + i * 0.15, 0.84, 0.93, 0.048, 0.02)
    }
    const count = inner ? 2 : 4
    for (let i = 0; i < count; i++)
      soft(
        g,
        pillow,
        inner ? (inner ? len - 0.62 : len * 0.56) + (i - 0.5) * 0.48 : ((i + 0.5) * len) / count,
        h + (inner ? 0.84 : 0.086),
        inner ? 0.45 : depth - 0.29,
        inner ? 0.46 : 0.59,
        0.15,
        0.35,
      )
  }
  const top = net.top,
    edge = W.outer.kang.width
  const gauze = new MeshStandardMaterial({
    color: 0xfff8ea,
    transparent: true,
    opacity: 0.27,
    depthWrite: false,
  })
  for (const X of [0.04, edge])
    for (const Z of [0.05, d - 0.05]) drum(root, 0xbf914b, X, (top + 0.6) / 2, Z, 0.016, 0.02, top - 0.6)
  cloth(root, gauze, (u, v) => [u * edge, top - 0.055 * Math.sin(u * Math.PI), v * d])
  cloth(root, gauze, (u, v) => [0.03 + 0.02 * Math.sin(u * 140), top - 1.7 * v, u * d])
  box(root, 0xf5e9d5, edge, top - 0.044, d / 2, 0.026, 0.09, d)
  for (const side of [0, 1]) {
    const end = side ? d - 0.045 : 0.045,
      sign = side ? -1 : 1
    box(root, 0xf5e9d5, edge / 2, top - 0.044, end, edge, 0.09, 0.024)
    cloth(root, gauze, (u, v) => [edge * u, top - 1.7 * v, end + 0.02 * Math.sin(54 * u)])
    const hook = end + sign * 0.42
    cloth(
      root,
      gauze,
      (u, v) => {
        const fold =
          Math.sin((Math.min(1, v / 0.62) * Math.PI) / 2) ** 2 * (1 - 0.28 * Math.max(0, v - 0.62))
        const width = side ? d - net.open[1] : net.open[0]
        return [
          edge + 0.046 * Math.sin(u * 74) * (1 - 0.76 * fold),
          top - 1.68 * v,
          end + sign * (u * width * (1 - fold) + (0.36 + u * 0.12) * fold),
        ]
      },
      94,
      32,
    )
    ring(root, gold, edge, top - 1.04, hook, 0.086, 0.008).rotation.x = Math.PI / 2
    line(root, 0xddc79c, 0.009, [edge, top, hook], [edge, top - 1.04, hook])
  }
  const z = innerDoor.z,
    h = innerDoor.height,
    rod = W.partition.x - W.partition.thickness / 2 - 0.047
  line(root, 0xc2934b, 0.013, [rod, h + 0.04, z - 0.51], [rod, h + 0.04, z + 0.51])
  const pivot = frame(root, 'flower-curtain', rod, h + 0.04, z)
  const fabric = painted('#f5efd9', (c) => {
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 7; j++) {
        const a = 30 + i * 73,
          b = 26 + j * 72
        stroke(c, '#507248', 4, [
          [a, b],
          [a + 9, b + 17],
          [a + 18, b + 9],
        ])
        flower(c, a, b, 7, '#bb2b36')
      }
    for (const y of [4, 497, 505]) fill(c, '#bd6456', 0, y, 512, 3)
  })
  cloth(pivot, fabric, (u, v) => [
    0.022 * Math.sin(62 * u),
    -v * W.curtain.drop + 0.012 * Math.cos(18 * u) * v,
    (u - 0.5) * 0.86,
  ])
  return pivot
}
