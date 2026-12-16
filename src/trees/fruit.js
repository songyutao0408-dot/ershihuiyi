import { Batch, v, polar, tau, tint } from './geometry.js'
import { canvas, texture, fill, oval, random, wash } from '../textures/paint.js'
import { PLANTING } from '../layout.js'
import { group } from '../core/blocks.js'

let rind
function peel() {
  if (typeof document === 'undefined') return null
  if (!rind) {
    const c = canvas(256),
      r = random(395)
    fill(c, '#fff0d7')
    for (let i = 0; i < 68; i++)
      wash(c, r() * 256, r() * 256, 6 + r() * 46, i % 3 ? '#bc50222d' : '#ffdeb966')
    for (let i = 0; i < 2100; i++)
      oval(c, i % 3 ? '#92281960' : '#ffffe397', r() * 256, r() * 256, 0.33 + r(), 0.72)
    rind = texture(c)
  }
  return rind
}

// Leave a wedge in the rind facing south, then fill the opening with arils.
function pomegranate(tree, p, open, r) {
  const fruit = group(tree, open ? 'split-pomegranate' : 'pomegranate-fruit')
  fruit.position.copy(p)
  const flesh = new Batch(),
    size = PLANTING.pomegranate.radius * (0.87 + 0.24 * r())
  const red = tint(0xe23219, 0.68 + r() * 0.46)
  for (let j = 0; j <= 13; j++) {
    const a = (Math.PI * j) / 13,
      gap = open ? 0.49 * Math.sin(a) ** 3 : 0
    for (let i = 0; i <= 20; i++) {
      const angle = gap + ((tau - 2 * gap) * i) / 20
      const x = Math.sin(angle) * Math.sin(a),
        z = Math.cos(angle) * Math.sin(a)
      const shade = red.clone().lerp(tint(0xffb440, 1), 0.52 * (0.5 + x * 0.5) * (1 - j / 14))
      const bulge = 1 + 0.046 * Math.cos(angle * 6) * Math.sin(a) ** 2 + 0.062 * Math.cos(a) * Math.sin(a)
      flesh.vertex(
        v(
          x * bulge,
          Math.cos(a) * 1.015 + 0.023 * Math.sin(3 * angle) * Math.sin(a) ** 2,
          z * bulge,
        ).multiplyScalar(size),
        shade,
        i / 20,
        j / 13,
      )
      const k = j * 21 + i
      if (j && i) flesh.indices.push(k - 22, k - 1, k, k - 22, k, k - 21)
    }
  }
  if (open) {
    flesh.oval(v(), size * 0.8, size * 0.92, size * 0.81, 0xffcd7a, 14)
    for (let j = -3; j <= 3; j++) {
      const m = 3 - Math.abs(j) * 0.64
      for (let i = -Math.floor(m); i <= m; i++) {
        const y = j * 0.17,
          x = i * 0.135
        flesh.oval(
          v(x, y, Math.sqrt(1 - y * y - x * x) * 0.93).multiplyScalar(size),
          0.08 * size,
          0.095 * size,
          0.09 * size,
          r() < 0.4 ? 0xff4244 : 0xb40817,
        )
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = (i * tau) / 6
    flesh.tube(
      [polar(a, 0.12, -0.89), polar(a, 0.165, -1.06), polar(a, 0.27, -1.22)].map((q) =>
        q.multiplyScalar(size),
      ),
      [size * 0.095, size * 0.084, 0],
      0x8e3616,
      5,
    )
  }
  flesh.build(fruit, 'rind', { map: peel(), roughness: 0.36 })
}
export function fruitSet(parent, kind, tips, r) {
  const spec = PLANTING[kind],
    batch = new Batch()
  // Shuffle once so fruit is distributed among separate limbs, with split
  // fruit biased toward the near edge where the seeds can be inspected.
  for (let i = tips.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[tips[i], tips[j]] = [tips[j], tips[i]]
  }
  if (kind === 'pomegranate') {
    const chosen = []
    for (const p of tips) {
      if (chosen.every((q) => p.distanceTo(q) > 0.18)) chosen.push(p)
      if (chosen.length === spec.count) break
    }
    chosen
      .sort((a, b) => b.z - a.z)
      .forEach((p, i) => {
        const end = p.clone().add(v(0, -0.126, 0))
        batch.tube([p, end], 0.004, 0x806028)
        pomegranate(parent, end, i < spec.open, r)
      })
  }
  if (kind === 'jujube') {
    const dates = group(parent, 'dates')
    dates.userData.centers = []
    dates.userData.stems = []
    dates.userData.offsets = []
    for (let i = 0; i < spec.count; i++) {
      dates.userData.offsets.push(batch.indices.length)
      const from = tips[i % tips.length]
      let p
      for (let tryNo = 0; tryNo < 32; tryNo++) {
        p = from.clone().add(polar(r() * tau, 0.079 * r(), -0.04 - 0.128 * r()))
        if (dates.userData.centers.every((q) => q.distanceTo(p) > 0.058)) break
      }
      const s = spec.radius * (0.82 + 0.28 * r())
      batch.tube([from, p], 0.002, 0x897040, 4)
      const color = i % 5 === 0 ? 0xb1c044 : i % 5 === 1 ? 0xb85219 : 0x9d2411
      batch.oval(p, s, s * 1.33, s, (j) =>
        tint(i % 5 === 1 && j >= 3 ? 0xb5b943 : color, 0.78 + j * 0.07),
      )
      dates.userData.centers.push(p)
      dates.userData.stems.push(from)
    }
    batch.build(dates, 'jujube-fruits', { roughness: 0.41 })
    return
  }
  if (kind === 'wutong')
    for (const tip of tips.slice(0, spec.capsules)) {
      const top = tip.clone().add(v(0.055, 0.32, 0.02))
      batch.tube([tip, top], [0.009, 0.003], 0x70512a)
      for (let i = 0; i < 6; i++) {
        const from = tip.clone().lerp(top, 0.14 + i * 0.155),
          to = from.clone().add(polar(i * 2.4, 0.08, 0.018))
        batch.tube([from, to], [0.006, 0.003], 0x75552f, 4)
        batch.oval(to, 0.028, 0.015, 0.028, 0x69472b)
        batch.tube(
          [to, to.clone().add(v(0, 0.04)), to.clone().add(v(0, 0.103))],
          [0.018, 0.032, 0.001],
          0xa78242,
        )
      }
    }
  batch.build(parent, 'fruit-stems')
}
