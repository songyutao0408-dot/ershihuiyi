import { Mesh, MeshStandardMaterial, PointLight, CylinderGeometry, SphereGeometry } from 'three'
import { LIGHTS, NORTH_HOUSE, KITCHEN, MODEL } from '../layout.js'
export function lamps(root) {
  const lights = [],
    panes = []
  for (const { room, bulb, spill, power } of LIGHTS) {
    const house = room === 'kitchen' ? KITCHEN : NORTH_HOUSE
    const owner = root.getObjectByName(room)
    const [x, y, z] = bulb,
      h = house.height - MODEL.slab - y
    const wire = new Mesh(
      new CylinderGeometry(0.006, 0.006, h, 7),
      new MeshStandardMaterial({ color: 0x3e2c22 }),
    )
    wire.position.set(x, y + h / 2, z)
    const glass = new Mesh(new SphereGeometry(0.058, 14, 12), new MeshStandardMaterial({ color: 0xfff4d4 }))
    glass.scale.y = 1.31
    glass.position.set(x, y, z)
    const light = new PointLight(0xffae51, 0, house === KITCHEN ? 3.1 : 4.5)
    light.position.set(x, y - 0.1, z)
    const door = new PointLight(0xffac46, 0, 3.15)
    door.position.fromArray(spill)
    owner.add(wire, glass, light, door)
    lights.push({ light, glass, door, power })
  }
  root.traverse((o) => {
    if (o.userData.litPane && o.userData.litPane !== 'manual') panes.push(o)
  })
  return (night) => {
    for (const { light, glass, door, power } of lights) {
      light.intensity = night ? power : 0
      door.intensity = night ? power * 0.32 : 0
      glass.material.emissive.set(night ? 0xffb653 : 0).multiplyScalar(7)
    }
    for (const o of panes)
      for (const m of new Set([o.material, o.userData.original, o.userData.accent])) {
        if (m)
          m.emissive.set(night ? 0xff9f32 : 0).multiplyScalar(o.userData.litPane === 'kitchen' ? 0.68 : 2.8)
      }
  }
}
