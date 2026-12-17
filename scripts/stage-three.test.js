import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { DETAIL, roomViews, KITCHEN, EAST_ROOM, LIGHTS } from '../src/layout.js'
import { dressRooms } from '../stage3/scene.js'
import { weave } from '../stage3/cloth.js'
import { model } from '../src/yard/model.js'
import { kit } from '../src/textures/finish.js'
import { joinery } from '../src/buildings/joinery.js'
import { stove } from '../src/buildings/stove.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { period } from '../src/interiors/fire.js'
import { craft } from '../src/interiors/craft.js'
import { bedding } from '../src/interiors/bedding.js'
import { desk } from '../src/interiors/desk.js'
import { outer } from '../src/interiors/outer.js'
import { cupboard } from '../src/interiors/cupboard.js'
import { workshop } from '../src/interiors/candles.js'
import { eastRoom } from '../src/interiors/east.js'
import { lamps } from '../src/lighting/lamps.js'
import { withoutPainting } from './canvas-stub.js'
const file = (name) => readFileSync(new URL('../stage3/' + name, import.meta.url))
const parts = JSON.parse(file('parts.json'))
test('18 个相机全部可以从互动版进入，室内分区、焦距和视线有效', () => {
  assert.equal(Object.keys(roomViews).length, 18)
  for (const [id, shot] of Object.entries(roomViews)) {
    const v = DETAIL.views[id]
    assert.ok(v.inside && v.closeUp && ['east', 'west', 'kitchen'].includes(v.site))
    assert.ok(new Vector3(...shot.position).distanceTo(new Vector3(...shot.target)) > 0.14)
    assert.ok(v.fov >= 35 && v.fov <= 60)
  }
})
test('离线纹理逐字节匹配，压缩网格的组名与清单相同', () => {
  assert.ok(Buffer.from(weave()).equals(gunzipSync(file('cloth.gz'))))
  const glb = gunzipSync(file('finish.glb.gz'))
  assert.equal(glb.readUInt32LE(8), glb.length)
  const scene = JSON.parse(glb.toString('utf8', 20, 20 + glb.readUInt32LE(12)))
  assert.deepEqual(
    scene.nodes
      .filter((o) => o.mesh !== undefined)
      .map((o) => o.name)
      .sort(),
    Object.keys(parts).sort(),
  )
})
test('室内实物与 Blender 的边界相同，拉杆包绳跟手，十口缸和时钟保留', () => {
  const root = model(),
    tools = kit({}),
    get = (name) => root.getObjectByName(name)
  const fire = withoutPainting(() => {
    joinery(root, tools)
    stove(root, tools)
    const k = craft(tools)
    for (const build of [bedding, outer, cupboard, workshop, desk]) build(get('interior-anchor-west'), k)
    eastRoom(root, tools)
    return kitchenInterior(root, tools, () => {})
  })
  dressRooms(root)
  assert.equal(Object.keys(parts).length, 24)
  for (const [id, p] of Object.entries(parts)) {
    const o = get(id)
    assert.equal(o.parent.name, p.host)
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld)
    assert.equal(g.index.count, 3 * p.triangles)
    for (const attr of Object.values(g.attributes)) assert.ok(attr.array.every(Number.isFinite), id)
    g.computeBoundingBox()
    for (const k of ['min', 'max'])
      assert.ok(g.boundingBox[k].distanceTo(new Vector3(...p[k])) < 0.0001, id)
    g.dispose()
  }
  assert.equal(root.getObjectsByProperty('name', 'briquette').length, 10)
  for (const { label } of EAST_ROOM.vats) assert.ok(get('label-' + label))
  for (const k of ['tv-screen', 'clock', 'flame']) assert.ok(get(k))
  assert.equal(root.getObjectsByProperty('name', 'piped-edge').length, 6)
  const sample = (t) => {
    fire.update(t, true, true)
    return get('room_handle').getWorldPosition(new Vector3()).x
  }
  const home = sample(0)
  fire.pull(1)
  assert.ok(Math.abs(sample(1 + period / 2) - home - KITCHEN.bellows.stroke) < 1e-5)
  assert.ok(Math.abs(sample(1 + period) - home) < 1e-5)
})
test('日间窗光在夜晚让位给门灯，原有开关不增加光源数量', () => {
  const root = model(),
    set = lamps(root)
  for (const night of [false, true, false]) {
    set(night, 0.74)
    for (const { room, spill, power } of LIGHTS) {
      const [lamp, door] = root.getObjectByName(room).children.filter((o) => o.isPointLight)
      assert.equal(door.intensity, night ? power * 0.31 : 0.74)
      assert.equal(lamp.intensity, night ? power : 0)
      assert.equal(door.position.equals(new Vector3(...spill)), night)
    }
  }
})
