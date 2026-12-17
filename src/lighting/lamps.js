import { canvas, fill, texture, wash, grain } from '../textures/paint.js'
import { Mesh, MeshStandardMaterial, PointLight, CylinderGeometry, SphereGeometry } from 'three'
import { LIGHTS, NORTH_HOUSE, KITCHEN, MODEL } from '../layout.js'
// The centre of the old pane receives more lamplight than its edges.
// A separate emissive map keeps the daylight reflectance unchanged.
function lampFalloff() {
  const c = canvas(192)
  fill(c, '#9e754e')
  wash(c, 106, 79, 117, '#fffbe5', '#ffbc6c00')
  grain(c, 0.18)
  return texture(c)
}
export function lamps(root) {
  const falloff = typeof document !== 'undefined' ? lampFalloff() : null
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
    const glass = new Mesh(
      new SphereGeometry(0.058, 14, 12),
      new MeshStandardMaterial({ color: 0xfff4d4 }),
    )
    glass.scale.y = 1.31
    glass.position.set(x, y, z)
    const light = new PointLight(0xffae51, 0, house === KITCHEN ? 3.1 : 4.5)
    light.position.set(x, y - 0.1, z)
    const door = new PointLight(0xffb25a, 0, house === KITCHEN ? 5.95 : 6.4)
    door.position.fromArray(spill)
    owner.add(wire, glass, light, door)
    // Share the spill light between evening lamplight and diffuse daylight.
    const window = {
      west: [-5.49, 2.05, -4.56],
      east: [5.51, 2.04, -4.56],
      kitchen: [-5.05, 1.82, 1.35],
    }[room]
    lights.push({ light, glass, door, power, window, spill })
  }
  root.traverse((o) => {
    if (o.userData.litPane && o.userData.litPane !== 'manual') {
      o.material.emissiveMap = falloff
      panes.push(o)
    }
  })
  return (night, bounce = 0) => {
    for (const { light, glass, door, power, window, spill } of lights) {
      light.intensity = night ? power : 0
      door.position.fromArray(night ? spill : window)
      door.color.setHex(night ? 0xffb25a : 0xe0ecff)
      door.intensity = night ? power * 0.31 : bounce
      glass.material.emissive.set(night ? 0xffb653 : 0).multiplyScalar(7)
    }
    for (const o of panes)
      for (const m of new Set([o.material, o.userData.original, o.userData.accent])) {
        if (m)
          m.emissive
            .set(night ? 0xff9f32 : 0)
            .multiplyScalar(o.userData.litPane === 'kitchen' ? 1.26 : 4.3)
      }
  }
}
