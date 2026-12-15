import { tailor } from './family.js'
import { harvest, pelage } from './field.js'
// Shared authoring/live pass. Keep transforms and collision objects in their original hierarchy.
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Color } from 'three'
const names = {
  yard: ['loess', 1.04, 0.99, 0.85],
  soil: ['loess', 0.98, 0.85, 0.67],
  cement: ['lime', 1.04, 1.03, 1],
  plinth: ['lime', 0.84, 0.82, 0.76],
  wood: ['oil', 1.51, 1.18, 0.95],
  ochre: ['oil', 1.36, 1.04, 0.73],
  plank: ['oil', 1.6, 1.26, 0.94],
  'door-oil': ['oil', 1.19, 0.76, 0.47],
  'pump-green': ['oxide', 1, 1, 1, true],
  rust: ['oxide', 1, 1, 1, true],
  'faded-blue': ['oxide', 1, 1, 1, true],
  shifeng: ['oxide', 1, 1, 1, true],
  pottery: ['lime', 1, 1, 1, true],
  floor: ['lime', 1, 1, 1, true],
  lime: ['lime', 1, 1, 1, true],
}
const inside = (o, pattern) => {
  for (let p = o; p; p = p.parent) if (pattern.test(p.name)) return true
  return false
}
const shell = ['north', 'kitchen', 'pigpen', 'toilet', 'screen']
function profile(m, o, zone) {
  const k = m.name
  if (
    (k === 'brick' && shell.includes(zone) && !inside(o, /roof|mosaic|chimney|stove/)) ||
    /^out[ensw]$/.test(k)
  )
    return ['lime', 1.31, 1.28, 1.21]
  if (k === 'brick') return ['fired', 1.55, 1.62, 1.61]
  if (/^in[ensw]$/.test(k)) return ['lime', 1, 1, 1, true]
  if (/^(bole|branches|swing-limb)$/.test(o.name)) return ['bark', 1.99, 2.28, 2.61]
  if (names[k]) return names[k]
  if (!m.isMeshStandardMaterial || m.transparent || !o.geometry.attributes.uv) return
  if (/^(tricycle|bicycle|gate|pump)$/.test(zone) && m.metalness > 0.15) return ['oxide', 1, 1, 1, true]
  if (inside(o, /^vat-|^wok|^stove|^pottery/) && m.map) return ['lime', 1, 1, 1, true]
  if (/^(leaves-|crop-|label-)/.test(o.name)) return
  if (
    inside(
      o,
      /dog|pig-eat|pig-lie|rooster|chick|^head-|^torso-|^arm-|^leg-|^shoe-|^father$|^girl$|^pusher$|^rider$|^mother$/,
    )
  )
    return
  if (
    o.geometry.type === 'BoxGeometry' &&
    !m.map &&
    m.color.r > m.color.b * 1.7 &&
    m.color.r < 0.6 &&
    m.color.g > m.color.b &&
    m.color.g < 0.31
  )
    return ['oil', 2.76, 2.59, 2.17]
}
function round(o) {
  const g = o.geometry
  if (
    g.type !== 'BoxGeometry' ||
    o.userData.solid ||
    g.attributes.position.count !== 24 ||
    Array.isArray(o.material) ||
    o.material.transparent
  )
    return
  const [x, y, z] = o.scale.toArray(),
    d = Math.min(x, y, z)
  if (d < 0.009 || Math.max(x, y, z) < 0.06 || (o.material.map && !names[o.material.name])) return
  const h = new RoundedBoxGeometry(x, y, z, 1, Math.min(d * 0.16, 0.004))
  h.scale(1 / x, 1 / y, 1 / z)
  o.geometry = h
}
function terrain(o) {
  const g = o.geometry,
    { position: p, normal: n, uv } = g.attributes
  for (let i = 0; i < p.count; i++) {
    if (n.getY(i) < 0.99) continue
    const x = p.getX(i) * o.scale.x,
      z = p.getZ(i) * o.scale.z
    const fade = Math.max(0, Math.min(1, (7.5 - Math.abs(x)) * 3, (9 - Math.abs(z)) * 3))
    const soil =
      Math.sin(4.5 * x + z * 1.9) * 0.0036 +
      Math.cos(9.6 * z - 3 * x) * 0.0024 +
      0.0019 * Math.sin(z * 24 + x * 15)
    const groove =
      Math.exp(-((Math.abs(x + 3.75) - 0.112) ** 2) / 0.008) * Math.exp(-((z + 2.23) ** 2) / 0.66)
    p.setY(i, p.getY(i) + ((soil - 0.006 * groove) * fade) / o.scale.y)
    uv.setXY(i, 0.61 * x + 0.075 * Math.sin(z * 2 + x), 0.61 * z + 0.066 * Math.cos(x * 2 + z))
  }
  g.computeVertexNormals()
}
export function prepare(root, offline = false) {
  tailor(root, offline)
  harvest(root)
  pelage(root)
  let variants = new Map()
  for (const owner of root.children) {
    const zone = owner.name
    if (zone === 'fields') continue
    owner.traverse((o) => {
      if (!o.isMesh) return
      if (o.userData.original) {
        o.material = o.userData.original
        delete o.userData.accent
        delete o.userData.original
      }
      if (
        zone === 'north' &&
        (o.parent.name === 'stairs' || (o.parent.name === 'planks' && o.material.name === 'door-oil'))
      ) {
        o.visible = false
        return
      }
      if (zone === 'ground') terrain(o)
      if (zone === 'north' && o.parent.name === 'door' && o.material.transparent) o.position.z += 0.006
      if (o.name.startsWith('leaves-')) {
        const a = o.geometry.attributes.color
        for (let i = 0; i < a.count; i++) {
          const t = 0.84 + 0.16 * Math.sin(Math.floor(i / 6) * 13.77)
          a.setXYZ(i, a.getX(i) * t * 1.04, a.getY(i) * t * 0.91, a.getZ(i) * t * 0.99)
        }
      }
      if (!inside(o, /^head-|^torso-|^hand-|^shoe-/)) round(o)
      function change(m) {
        const spec = profile(m, o, zone)
        if (!spec || !o.geometry.attributes.uv) return m
        const [group, r, g, b, keep] = spec
        const id = m.uuid + '-' + spec.join('-')
        if (!variants.has(id)) {
          const dst = m.clone()
          dst.onBeforeCompile = m.onBeforeCompile
          dst.customProgramCacheKey = m.customProgramCacheKey
          dst.color.multiply(new Color(r, g, b))
          dst.name = (keep ? 'grain_' : 'scan_') + group + '_' + m.name
          dst.userData.scan = group
          dst.userData.keep = !!keep
          if (!keep) dst.map = null
          dst.bumpMap = dst.normalMap = dst.roughnessMap = null
          if (group === 'oxide') dst.metalness = Math.max(0.22, dst.metalness)
          if (group === 'loess') dst.roughness = 0.96
          variants.set(id, dst)
        }
        return variants.get(id)
      }
      o.material = Array.isArray(o.material) ? o.material.map(change) : change(o.material)
    })
  }
}
