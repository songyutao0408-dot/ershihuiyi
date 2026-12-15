// Small material-specific relief, expressed in local space so it follows animated parents.
import { Batch, tint, v, tau } from '../src/trees/geometry.js'
import { random, canvas, texture, fill, oval, stroke } from '../src/textures/paint.js'
import { CylinderGeometry } from 'three'

export function harvest(root) {
  const r = random(612)
  const chili = root.getObjectByName('chili')
  if (chili) {
    const stems = new Batch()
    for (const o of chili.children) {
      const geo = new CylinderGeometry(0.018, 0.002, 0.134, 12, 11),
        p = geo.attributes.position
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i),
          a = Math.atan2(p.getX(i), p.getZ(i)),
          f = y / 0.134 + 0.5
        const k =
          1 + 0.35 * Math.sin(Math.PI * f) + 0.093 * Math.sin(5 * a + f * 6) + 0.07 * Math.cos(f * 36 + a)
        p.setXYZ(i, p.getX(i) * k + 0.018 * (1 - f) ** 2, y, p.getZ(i) * k + 0.004 * Math.sin(6 * f))
      }
      geo.computeVertexNormals()
      o.geometry = geo
      const t = v(0, 0.067, 0).applyQuaternion(o.quaternion).add(o.position)
      stems.tube(
        [t, t.clone().add(v(0, 0.014, 0)), v(0, t.y + 0.031, 0)],
        [0.012, 0.003, 0.001],
        0x65602b,
        7,
      )
    }
    stems.build(chili, 'chili-stems')
  }
  const cob = canvas(384, 512)
  fill(cob, '#8b541b')
  for (let i = 0; i < 22; i++)
    for (let j = 0; j < 16; j++) {
      const x = j * 24 + 12 + r() * 2,
        y = ((i + 0.5) * 512) / 22
      oval(cob, '#ffe3a4', x, y, 11.9, 11.4)
      oval(cob, '#fff6cf', x + 1, y - 2, 9, 8)
    }
  const grain = texture(cob)
  root.traverse((o) => {
    if (!o.isMesh) return
    if (o.geometry.parameters?.radiusTop === 0.024 && o.geometry.parameters?.height === 0.19) {
      const m = (o.material = o.material.clone())
      m.map = grain
      m.bumpMap = grain
      m.bumpScale = 0.002
      m.roughness = 0.61
    }
  })
  const bucket = root.getObjectByName('zinc-bucket')
  if (bucket) {
    const sheet = canvas(512)
    fill(sheet, '#e0ded7')
    for (let i = 0; i < 20000; i++) {
      const x = r() * 512,
        y = r() * 512
      oval(sheet, i % 2 ? '#534f4362' : '#fffce87a', x, y, r() * 5, r() * 3.6, r() * 3)
    }
    for (let i = 0; i < 46; i++) {
      const x = 512 * r()
      stroke(sheet, '#3f393135', 0.55 + r(), [
        [x, 0],
        [x - 1, 128 + r() * 90],
        [x + 2, 512],
      ])
    }
    const m = (bucket.children[0].material = bucket.children[0].material.clone())
    m.map = texture(sheet)
    m.color.setHex(0x8b8a85)
    m.metalness = 0.5
    m.roughness = 0.52
  }
}
export function pelage(root) {
  const r = random(372)
  const hosts = []
  root.traverse((o) => {
    if (/^(dog-chest|dog-profile|throat|foreleg|haunch|pig-back|golden-cape)$/.test(o.name)) hosts.push(o)
  })
  for (const o of hosts) {
    const b = new Batch(),
      { position: p, normal: n, color: c } = o.geometry.attributes
    const pig = o.name === 'pig-back',
      bird = o.name === 'golden-cape'
    if (!c) continue
    for (let j = 0; j < (pig ? 1450 : bird ? 630 : 2900); j++) {
      const i = Math.floor(r() * p.count),
        d = v().fromBufferAttribute(n, i).normalize()
      const a = v().fromBufferAttribute(p, i)
      const side = d
        .clone()
        .cross(v(0.06, 1, 0.025))
        .normalize()
      const L = (pig ? 0.006 : 0.012) * (0.4 + r() * 0.8)
      if (!pig && !bird && o.name === 'dog-profile' && a.z > 0.105) continue
      const dir = v(0.12 * r() - 0.06, bird ? -0.89 : -0.61, pig ? -0.84 : -0.52)
      dir.addScaledVector(d, -dir.dot(d) + 0.29 + r() * 0.42)
      const shade = tint(0xffffff, 0.68 + r() * 0.31)
      shade.r *= c.getX(i)
      shade.g *= c.getY(i)
      shade.b *= c.getZ(i)
      const k = b.points.length / 3
      a.addScaledVector(d, -L * 0.16)
      for (const sign of [-1, 1])
        b.vertex(a.clone().addScaledVector(side, sign * L * (pig ? 0.045 : 0.084)), shade, 0, 0)
      b.vertex(a.clone().addScaledVector(dir, L), shade.clone().multiplyScalar(1.12), 0.5, 1)
      b.indices.push(k, k + 1, k + 2)
    }
    b.build(o, 'nap-' + o.name, { roughness: 0.93 })
  }
}
