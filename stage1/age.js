import { Vector3 } from 'three'
import { sin, cos, max, min, abs, gauss } from './relief.js'

// Darkening is continuous across individual bricks. Run before parenting to the roof
// and discard the source as usual when a different quality level is selected.
export function seepage(name, u, y) {
  const stains = sin(u * 2.6 + sin(u * 12)) ** 6 + 0.25 * cos(19 * u)
  if (name === 'north_02' || name === 'north_roof') {
    const drip = gauss((y - 3.33) / 0.39) + gauss((y - 3.81) / 0.19)
    const splash = gauss((y - 0.34) / 0.38)
    let under = 0
    for (const x of [-5.8, 0, 5.8]) {
      const sill = x === 0 ? 1.28 : 1.13
      if (y < sill)
        under += gauss((abs(u - x) - (x === 0 ? 0.51 : 0.61)) / 0.078) * gauss((y - sill) / 0.48)
    }
    return 1.03 - 0.16 * under - (0.13 + 0.19 * stains) * drip - (0.17 + 0.16 * stains) * splash
  }
  if (name.startsWith('kitchen_'))
    return (
      1.06 - (0.14 + 0.24 * stains) * gauss((y - 2.15) / 0.36) - (0.21 + 0.14 * stains) * gauss(y / 0.32)
    )
  if (name.endsWith('_mud'))
    return 0.99 - 0.17 * max(0, stains) * gauss((y - 1.85) / 0.63) - 0.21 * gauss(y / 0.34)
  if (name === 'north_12')
    return 0.92 + 0.23 * gauss((abs(u) - 3.75) / 0.39) - 0.12 * gauss((u - 1.5) / 0.37)
  return 1
}
export function weather(scene) {
  scene.updateMatrixWorld(true)
  const p = new Vector3()
  scene.traverse((o) => {
    if (!o.isMesh) return
    const a = o.geometry.attributes.position,
      c = o.geometry.attributes.color
    if (!c || !/^(north_(02|roof|12)|kitchen_[ensw]_|wall-)/.test(o.name)) return
    for (let i = 0; i < a.count; i++) {
      p.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld)
      const k = seepage(o.name, p.x + 0.71 * (o.name.startsWith('north_') ? 0 : p.z), p.y)
      const f = o.name.startsWith('north_0') ? 1.044 : 1
      c.setXYZ(i, min(1, c.getX(i) * k), min(1, c.getY(i) * k * f), min(1, c.getZ(i) * k * f))
    }
    c.needsUpdate = true
  })
}
