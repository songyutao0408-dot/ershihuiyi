import { BoxGeometry, Mesh, MeshStandardMaterial, Group } from 'three'
const cube = new BoxGeometry()
export const colors = {
  chalk: 0xfff9ef,
  floor: 0xe5cdb5,
  roof: 0xede5d9,
  wall: 0xd8b99a,
  earth: 0xe5c297,
  wood: 0x95735a,
  gate: 0x718078,
  foliage: 0xa4b383,
  stone: 0xa3aaa4,
  bed: 0x99aa78,
  screen: 0xd6a58a,
  step: 0xf3dfc9,
  base: 0xb09472,
}
export const mid = (a, b) => (a + b) / 2
export const rect = (x0, x1, z0, z1) => ({ x0, x1, z0, z1 })
export function group(parent, name, id) {
  const obj = new Group()
  obj.name = name
  if (id) obj.userData.site = id
  parent.add(obj)
  return obj
}
export function solid(parent, geometry, color, x, y, z, w, h, d) {
  const obj = new Mesh(geometry, new MeshStandardMaterial({ color, roughness: 1 }))
  obj.position.set(x, y, z)
  obj.scale.set(w, h, d)
  obj.userData.solid = true
  obj.castShadow = obj.receiveShadow = true
  parent.add(obj)
  return obj
}
export function block(parent, color, x, y, z, w, h, d) {
  return solid(parent, cube, color, x, y, z, w, h, d)
}
export function slab(parent, r, bottom, top, color = colors.chalk) {
  return block(
    parent,
    color,
    mid(r.x0, r.x1),
    mid(bottom, top),
    mid(r.z0, r.z1),
    r.x1 - r.x0,
    top - bottom,
    r.z1 - r.z0,
  )
}
export function anchor(parent, id, origin, floor, size) {
  const a = group(parent, 'interior-anchor-' + id)
  a.position.set(origin.x, floor, origin.z)
  a.userData.size = { ...size }
}
