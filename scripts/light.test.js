import { Scene, Group, WebGLCoordinateSystem } from 'three'
import { withoutPainting } from './canvas-stub.js'
import { Leaves, breeze } from '../src/trees/foliage.js'
import { v, tint } from '../src/trees/geometry.js'
import { chimneySmoke } from '../src/lighting/smoke.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DAYLIGHT, LIGHTS, KITCHEN, NORTH_HOUSE } from '../src/layout.js'
import { direction, firmament } from '../src/lighting/sky.js'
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

test('四档天空各生成一次环境贴图，切换时间不重置云层或烘入日轮', () => {
  let faces = 0
  const scene = new Scene()
  const sky = firmament(scene, {
    coordinateSystem: WebGLCoordinateSystem,
    xr: { enabled: false },
    getRenderTarget: () => null,
    getActiveCubeFace: () => 0,
    getActiveMipmapLevel: () => 0,
    setRenderTarget() {},
    render(env) {
      const u = env.children[0].material.uniforms
      assert.equal(u.showSunDisc.value, 0)
      assert.equal(u.time.value, 0)
      faces++
    },
  })
  const targets = new Set()
  sky.advance(73)
  for (const p of [...DAYLIGHT, ...DAYLIGHT]) {
    sky.update(p)
    const u = sky.sky.material.uniforms
    assert.equal(u.night.value, p.id === 'night')
    assert.equal(u.showSunDisc.value, 1)
    assert.equal(u.zenith.value.getHex(), p.zenith)
    assert.equal(u.horizon.value.getHex(), p.mist)
    assert.equal(u.time.value, 73)
    targets.add(scene.environment)
  }
  assert.equal(targets.size, 4)
  assert.equal(faces, 24)
})

test('不同树种的叶片和深度投影共用风相、幅度及叶柄锚点', () => {
  const parent = new Group()
  for (const [name, a] of [
    ['wutong', 0.052],
    ['pomegranate', 0.014],
  ]) {
    const leaves = new Leaves()
    leaves.leaf(v(), 0, 0.25, 0.19, 0, tint(0x728044, 1))
    const mesh = leaves.attach(parent, name, a)
    const sources = [mesh.material, mesh.customDepthMaterial].map((m) => {
      const s = { uniforms: {}, vertexShader: '#include <begin_vertex>', fragmentShader: '' }
      m.onBeforeCompile(s)
      assert.equal(s.uniforms.seconds, breeze)
      assert.ok(s.vertexShader.includes(a.toFixed(4)))
      assert.match(s.vertexShader, /gust \* uv\.y/)
      return s.vertexShader
    })
    assert.equal(sources[0], sources[1])
  }
})

test('炊烟随风向东南升起，夜晚变淡，固定时间重复渲染位置不漂移', () => {
  const smoke = withoutPainting(() => chimneySmoke(new Scene()))
  smoke.advance(0, DAYLIGHT[2])
  const { position, material } = smoke.g.children[14]
  const before = position.clone(),
    opacity = material.opacity
  assert.ok(before.y > 1.8 && before.x > 0 && before.z > 0)
  smoke.advance(2, DAYLIGHT[2])
  assert.ok(position.y > before.y)
  smoke.advance(0, DAYLIGHT[3])
  assert.ok(material.opacity < opacity * 0.06)
  assert.ok(position.equals(before))
})
