import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DAYLIGHT, LIGHTS, KITCHEN, NORTH_HOUSE } from '../src/layout.js'
import { direction } from '../src/lighting/sky.js'
import { lamps } from '../src/lighting/lamps.js'
import { model } from '../src/yard/model.js'
test('四档时间与太阳、月光方向匹配，清晨薄雾较浓', () => {
  assert.deepEqual(
    DAYLIGHT.map((t) => t.clock),
    ['06:40', '12:00', '17:00', '21:00'],
  )
  const [morning, noon, dusk, night] = DAYLIGHT
  const [east, south, west, moon] = DAYLIGHT.map((t) => direction(t.bearing, t.altitude))
  assert.ok(east.x > east.z && east.z > 0 && west.x < 0 && west.z > 0 && moon.x > 0 && moon.z > 0)
  assert.equal(south.x, 0)
  assert.ok(Math.abs(south.y - Math.sin((48 * Math.PI) / 180)) < 1e-6)
  assert.ok(
    morning.range < dusk.range &&
      morning.smoke > noon.smoke &&
      dusk.smoke > noon.smoke &&
      noon.smoke > night.smoke,
  )
  assert.ok(morning.lightAngle > morning.altitude && dusk.lightAngle > dusk.altitude)
})
test('灯泡低于顶板、门口光源与门洞对齐，天亮后全部熄灭', () => {
  const root = model(),
    toggle = lamps(root)
  toggle(true)
  for (const { room, bulb, spill, power } of LIGHTS) {
    const kitchen = room === 'kitchen'
    const id = kitchen ? 2 : 0
    const opening = kitchen ? KITCHEN.door.z : NORTH_HOUSE.rooms.find((o) => o.id === room).door.x
    assert.equal(spill[id], opening)
    assert.ok(bulb[1] < (kitchen ? KITCHEN : NORTH_HOUSE).height - 0.2)
    const lights = root.getObjectByName(room).children.filter((o) => o.isPointLight)
    assert.equal(lights.length, 2)
    assert.equal(lights[0].intensity, power)
    assert.ok(lights[1].intensity > 0)
  }
  toggle(false)
  root.traverse((o) => {
    if (o.isPointLight) assert.equal(o.intensity, 0)
  })
  assert.ok(LIGHTS[2].power < LIGHTS[0].power)
})
