import { GARDEN, PLANTING } from '../layout.js'
import { group } from '../core/blocks.js'
import { random } from '../textures/paint.js'
import { Batch, v, polar, tint, tau } from '../trees/geometry.js'
import { Leaves } from '../trees/foliage.js'
import { bloom } from './blossoms.js'

const {
  pitch,
  height,
  halfWidth,
  loofah: [min, max],
} = PLANTING.trellis
const cx = (GARDEN.rect.x0 + GARDEN.rect.x1) / 2
export function rows(bed) {
  const n = Math.floor((bed.z1 - bed.z0) / pitch)
  return Array.from({ length: n + 1 }, (_, i) => (bed.z0 + bed.z1) / 2 + (i - n / 2) * pitch)
}
function vines(start, end, bean, r, leaves, plant, crop) {
  const path = []
  for (let i = 0; i <= 32; i++) {
    const p = start
      .clone()
      .lerp(end, i / 32)
      .add(polar(i * 0.91, 0.044))
    path.push(p)
    if (i % 2 || i < 4) continue
    const a = i * 1.23 + r() + start.z * 2.7,
      side = p.clone().add(polar(a, 0.112, 0.029))
    plant.tube([p, side], 0.004, 0x769638, 4)
    const l = 0.15 + 0.092 * r()
    for (let j = -1; j <= 1; j++) {
      const s = l * (bean ? 0.83 : 1.12)
      leaves.leaf(
        side,
        a + 1.41 * j,
        s,
        s * (bean ? 0.72 : 0.99),
        r() * 1.19 - 0.87,
        tint(bean ? 0x63913b : 0x548533, 0.56 + 0.81 * r()),
        r() * 1.8 - 0.9,
      )
    }
    if (!bean && i % 6 === 0) {
      const tip = side.clone().add(polar(a, 0.064, 0.082))
      plant.tube([side, tip], 0.003, 0x92983f, 4)
      bloom(plant, tip, a, 0.047, 'loofah')
      const curl = Array.from({ length: 25 }, (_, j) =>
        tip.clone().add(v(0.016 * Math.sin(j), j * 0.005, 0.016 * (1 - Math.cos(j)))),
      )
      plant.tube(curl, 0.0019, 0x85a537, 3)
    }
  }
  // Runners turn over the top rail, then hang down between poles.
  const runner = []
  const dir = start.x < cx ? 1 : -1
  for (let i = 0; i <= 16; i++) {
    const t = i / 16,
      a = t * tau + start.z
    const p = path
      .at(-1)
      .clone()
      .add(
        v(
          0.12 * Math.sin(a) * t,
          0.053 * Math.sin(t * 5) - t * t * (0.26 + 0.19 * Math.cos(start.z)),
          dir * t * 0.46,
        ),
      )
    runner.push(p)
    if (i % 2) continue
    const size = (bean ? 0.15 : 0.21) * (1.15 - 0.52 * t)
    for (const side of [-1, 1]) {
      leaves.leaf(
        p,
        a * 0.53 + side * 1.48,
        size,
        size * (bean ? 0.75 : 0.91),
        0.28 * Math.cos(a) - 0.43 * t,
        tint(bean ? 0x82a748 : 0x679243, 0.81 + t * 0.44),
        0.52 * Math.sin(a * 3),
      )
    }
  }
  plant.tube(runner, 0.0036, 0x7a952c, 4)
  plant.tube(path, 0.005, 0x668532, 4)
  for (const i of [12, 21, 28]) {
    if (!bean && r() < 0.23) continue
    const origin = path[i + Math.round(2 * Math.sin(start.z * 13 + i + start.x))],
      tip = origin.clone().add(polar(start.x > cx ? 0 : Math.PI, 0.235, 0.015))
    plant.tube([origin, tip], 0.006, 0x759039, 4)
    for (let j = 0; j < (bean ? 4 : 1); j++) {
      const l = bean ? 0.21 + r() * 0.22 : min + r() * (max - min),
        dx = r() * 0.083 - 0.044,
        dz = r() * 0.117 - 0.059
      const points = Array.from({ length: 7 }, (_, k) => {
        const t = k / 6
        return tip
          .clone()
          .add(
            v(
              dx * t + (bean ? 0.024 : 0.045) * Math.cos(start.z * 9 + i) * Math.sin(t * 3),
              -l * t,
              dz * t,
            ),
          )
      })
      crop.spines.push(points)
      if (bean)
        crop.tube(
          points,
          [0.004, 0.008, 0.008, 0.008, 0.007, 0.006, 0.001],
          tint(0xb0cf58, 0.68 + r() * 0.48),
          5,
        )
      else {
        const width = 0.88 + 0.14 * Math.sin(start.z * 14 + i)
        crop.tube(
          points,
          [0.009, 0.019, 0.029, 0.034, 0.039, 0.037, 0.014].map((x) => x * width),
          (j, n) => tint(j < 2 ? 0x58832f : 0x81aa4c, (n % 2 ? 0.72 : 1.13) * (0.83 + j * 0.045)),
          14,
        )
        const end = points.at(-1)
        crop.oval(end, 0.015 * width, 0.009, 0.015 * width, 0x88a347)
        plant.tube(
          [end, end.clone().add(v(0.004, -0.017, 0.002)), end.clone().add(v(-0.002, -0.026, 0.006))],
          [0.008, 0.005, 0.002],
          0x875627,
          5,
        )
      }
    }
  }
}
export function garden(root, tools) {
  const g = group(root, 'beds', 'garden'),
    r = random(370)
  for (const bed of GARDEN.beds) {
    const bean = bed.crop === '豆角'
    const row = group(g, bean ? 'beans' : 'loofahs')
    const bamboo = new Batch(),
      plant = new Batch(),
      leaves = new Leaves(),
      crop = new Batch()
    crop.spines = []
    const xz = rows(bed),
      len = bed.z1 - bed.z0
    for (const side of [-1, 1]) {
      const soil = new Batch(),
        rough = random(496)
      const slices = Math.ceil(len * 18)
      for (let j = 0; j <= slices; j++)
        for (let i = 0; i <= 10; i++) {
          const u = i / 10,
            q = j / slices
          const x = cx + side * halfWidth + (u - 0.5) * (0.64 + 0.08 * rough()),
            z = bed.z0 + q * len
          const y =
            (0.114 + 0.029 * rough()) *
            Math.sin(u * Math.PI) ** 0.64 *
            Math.min(1, 26 * q + 0.45, 26 * (1 - q) + 0.45)
          soil.vertex(
            v(x, y * (0.925 + 0.08 * Math.sin(z * 8 + x)) + 0.005 * Math.sin(x * 62 + z * 3), z),
            tint(0x946842, 0.65 + rough() * 0.42),
            u * 0.44,
            q * len * 0.5,
          )
          const n = j * 11 + i
          if (i && j) soil.indices.push(n - 12, n - 1, n, n - 12, n, n - 11)
        }
      soil.build(row, 'ridge', { map: tools.paint('yard').map })
    }
    bamboo.tube([v(cx, height, bed.z0 - 0.05), v(cx, height, bed.z1 + 0.05)], 0.026, 0xcaa163, 9)
    for (const z of xz) {
      for (const dir of [-1, 1]) {
        const start = v(cx + dir * halfWidth, 0.08, z)
        const end = v(cx - dir * 0.065, height + 0.18 + r() * 0.09, z + dir * 0.024)
        bamboo.tube([start, end], [0.026, 0.016], tint(0xcfa659, r() * 0.39 + 0.79), 9)
        for (let i = 1; i < 9; i++) {
          const p = start.clone().lerp(end, i / 9)
          bamboo.tube([p, p.clone().add(v(0, 0.014))], 0.029 - 0.0011 * i, 0x936835, 7)
        }
        vines(start, end, bean, r, leaves, plant, crop)
      }
      for (const y of [-0.03, 0, 0.03])
        bamboo.tube([v(cx - 0.061, height + y, z), v(cx + 0.061, height + y, z)], 0.014, 0x826038)
    }
    bamboo.build(row, 'bamboo')
    plant.build(row, 'vine').userData.blooms = plant.blooms
    leaves.attach(row, bean ? 'bean' : 'loofah', 0.019)
    crop.build(row, bean ? 'pods' : 'gourds').userData.spines = crop.spines
  }
}
