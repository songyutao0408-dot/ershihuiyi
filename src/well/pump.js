import {
  TubeGeometry,
  CatmullRomCurve3,
  DoubleSide,
  MeshStandardMaterial,
  LatheGeometry,
  Vector2,
} from 'three'
import { v, tau } from '../trees/geometry.js'
import { WELL, PLANTING } from '../layout.js'
import { group } from '../core/blocks.js'
import { damp } from '../ground/damp.js'

export function lathe(profile, angle = tau) {
  return new LatheGeometry(
    profile.map(([x, y]) => new Vector2(x, y)),
    48,
    0,
    angle,
  )
}
export const water = new MeshStandardMaterial({ color: 0x647c78, metalness: 0.28, roughness: 0.14 })
export function well(root, tools) {
  const { drum, part, box, frame, paint, ring } = tools
  const { x, z, platform: p, bucket, wetRadius } = WELL
  const { lever, outlet, flange, bucketHeight: h, rim } = PLANTING.pump
  const g = group(root, 'pump', 'well')
  damp(g, tools, x, z, wetRadius)
  box(g, 'brick', x, 0.066, z, p.width - 0.04, 0.132, p.depth - 0.04).userData.solid = true
  box(g, 'cement', x, (p.height + 0.132) / 2, z, p.width, p.height - 0.132, p.depth).userData.solid = true
  const base = frame(g, 'cast-iron', x, p.height, z - PLANTING.pump.setback)
  const steel = new MeshStandardMaterial({
    color: 0x899292,
    roughness: 0.42,
    metalness: 0.32,
    side: DoubleSide,
  })
  const worn = 0x473b2c
  const body = part(
    base,
    lathe([
      [0.117, 0],
      [0.117, 0.04],
      [0.091, 0.066],
      [0.078, 0.13],
      [0.073, 0.7],
      [0.092, 0.76],
      [0.092, 0.81],
      [0.075, 0.81],
      [0.067, 0.73],
      [0.06, 0.49],
      [0, 0.49],
    ]),
    paint('pump-green'),
    0,
    0,
    0,
  )
  body.userData.solid = true
  drum(base, 'pump-green', 0, 0.022, 0, flange, flange, 0.044)
  for (let i = 0; i < 4; i++) {
    const angle = ((i + 0.5) * tau) / 4
    ring(base, worn, 0.113 * Math.cos(angle), 0.046, 0.113 * Math.sin(angle), 0.018, 0.003).rotation.x =
      Math.PI / 2
    drum(base, worn, 0.113 * Math.cos(angle), 0.052, 0.113 * Math.sin(angle), 0.014, 0.016, 0.02, 6)
  }
  for (const [y, a] of [
    [0.081, 0.094],
    [0.668, 0.081],
    [0.766, 0.094],
    [0.807, 0.096],
  ])
    ring(base, 'pump-green', 0, y, 0, a, 0.008).rotation.x = Math.PI / 2
  const dz = bucket.z - base.position.z
  const spout = part(
    base,
    new TubeGeometry(
      new CatmullRomCurve3([
        v(0, 0.613, 0.045),
        v(0, 0.611, dz * 0.62),
        v(0, outlet - 0.028, dz * 0.91),
        v(0, outlet - 0.106, dz),
      ]),
      18,
      0.033,
      18,
      false,
    ),
    paint('pump-green'),
    0,
    0,
    0,
  )
  spout.name = 'spout'
  ring(base, 'pump-green', 0, outlet - 0.106, dz, 0.033, 0.005).rotation.x = Math.PI / 2
  drum(base, 0x1e2019, 0, outlet - 0.099, dz, 0.032, 0.032, 0.005)
  box(base, 'pump-green', -0.088, 0.81, 0, 0.052, 0.215, 0.052)
  drum(base, worn, -0.096, 0.896, 0, 0.023, 0.023, 0.108).rotation.x = Math.PI / 2
  const handle = frame(base, 'pump-handle', -0.096, 0.896, 0, PLANTING.pump.angle)
  handle.rotation.z = 0.47
  box(handle, 'pump-green', lever * 0.42, 0, 0, lever * 0.84, 0.04, 0.028)
  const grip = drum(handle, worn, lever * 0.91, 0, 0, 0.022, 0.024, lever * 0.18)
  grip.rotation.z = Math.PI / 2
  grip.material = steel
  drum(base, 0x353428, 0, 0.763, 0, 0.012, 0.012, 0.356).name = 'piston'
  drum(handle, worn, 0.108, 0, 0, 0.019, 0.019, 0.064).rotation.x = Math.PI / 2
  const b = frame(g, 'zinc-bucket', bucket.x, p.height, bucket.z)
  part(
    b,
    lathe([
      [0, 0.005],
      [0.11, 0.005],
      [rim, h],
      [rim - 0.004, h],
      [0.107, 0.01],
      [0, 0.01],
    ]),
    steel,
    0,
    0,
    0,
  )
  for (const f of [0.04, 0.21, 0.8, 1]) {
    const o = ring(b, 0x616864, 0, h * f, 0, 0.11 + (rim - 0.11) * f, 0.0048)
    o.rotation.x = Math.PI / 2
  }
  const seam = part(
    b,
    new TubeGeometry(
      new CatmullRomCurve3([
        v(0.111, 0.005, 0),
        v((0.11 + rim) / 2 + 0.002, h / 2, 0),
        v(rim, h - 0.002, 0),
      ]),
      12,
      0.0028,
      7,
    ),
    steel,
    0,
    0,
    0,
  )
  seam.rotation.y = -0.86
  for (const y of [0.009, h - 0.003])
    ring(b, 0x858379, 0, y, 0, y > 0.01 ? rim : 0.112, 0.003).rotation.x = Math.PI / 2
  for (const dir of [-1, 1]) {
    box(b, 0x716959, dir * (rim - 0.005), h * 0.865, 0, 0.01, 0.065, 0.027)
    for (const dy of [-0.021, 0.021])
      drum(b, worn, dir * rim, h * 0.86 + dy, 0, 0.004, 0.004, 0.013, 8).rotation.z = Math.PI / 2
  }
  const liquid = drum(b, 0x648685, 0, h * 0.5, 0, (0.11 + rim) / 2 - 0.004, 0.1, 0.002)
  liquid.name = 'bucket-water'
  liquid.material = water
  for (const f of [0.22, 0.42, 0.71]) {
    const ripple = ring(b, 0x91aca8, 0, h * 0.5 + 0.001, 0, f * rim, 0.00094)
    ripple.name = 'ripple'
    ripple.rotation.x = Math.PI / 2
  }
  const bail = []
  for (let i = 0; i <= 24; i++) {
    const a = (i * Math.PI) / 24
    bail.push(v((rim + 0.004) * Math.cos(a), h * 0.88 - 0.1 * Math.sin(a), 0.164 * Math.sin(a)))
  }
  part(b, new TubeGeometry(new CatmullRomCurve3(bail), 28, 0.0036, 6), steel, 0, 0, 0)
  for (const dir of [-1, 1])
    drum(b, worn, dir * rim, h * 0.88, 0, 0.013, 0.013, 0.014, 8).rotation.z = Math.PI / 2
  const scoop = frame(g, 'gourd', x + 0.324, p.height + 0.003, z + 0.207, 0.67)
  part(
    scoop,
    lathe([
      [0.11, 0],
      [0.105, 0.038],
      [0.08, 0.071],
      [0.046, 0.09],
      [0, 0.096],
    ]),
    paint(0xca8435),
    0,
    0,
    0,
  )
  part(
    scoop,
    new TubeGeometry(
      new CatmullRomCurve3([v(0, 0.05, -0.05), v(0, 0.033, -0.13), v(0.025, 0.047, -0.232)]),
      12,
      0.029,
      12,
    ),
    paint(0xc0863e),
    0,
    0,
    0,
  )
}
