import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { EAST_ROOM as E, NORTH_HOUSE as N, WALK } from '../src/layout.js'
import { north } from '../src/buildings/north.js'
import { kit } from '../src/textures/finish.js'
import { terrain } from '../src/controls/collision.js'
import { eastRoom } from '../src/interiors/east.js'
import { pose } from '../src/interiors/geckos.js'
import { withoutPainting } from './canvas-stub.js'

const root = new Group()
north(root)
const animate = withoutPainting(() => eastRoom(root, kit({})))
const { blocked, move } = terrain(root)
const named = (name) => root.getObjectsByProperty('name', name)
test('十口粮缸不碰墙、不交叠，十张红纸朝向屋内', () => {
  assert.deepEqual(
    E.vats.map((o) => o.label),
    ['小麦', '花生', '玉米', '绿豆', '棉花', '黄豆', '芝麻', '谷子', '油菜籽', '高粱'],
  )
  for (const [i, { x, z, label }] of E.vats.entries()) {
    assert.ok(Math.min(x, z, E.size.w - x, E.size.d - z) >= E.vat.r)
    for (const other of E.vats.slice(i + 1)) assert.ok(Math.hypot(other.x - x, other.z - z) >= 2 * E.vat.r)
    const normal = named('label-' + label)[0].getWorldDirection(new Vector3())
    assert.ok(i < 4 ? normal.x > 0.99 : i > 4 ? normal.z > 0.99 : normal.x > 0.69 && normal.z > 0.69)
    assert.ok(blocked(E.origin.x + x, E.origin.z + z))
  }
  assert.equal(named('grain-scoop').length, 2)
  assert.equal(named('wood-lid').length, 3)
  assert.equal(named('grain-sack').length, 1)
})
test('能进门并走到两排缸和床边，床尾两床被子', () => {
  const p = { x: N.rooms[1].door.x, z: -3 }
  assert.equal(move(p, 0, -3.4), N.floor)
  assert.ok(Math.abs(p.z + 6.4) < 0.01)
  function againstVat() {
    const distance = Math.min(
      ...E.vats.map(({ x, z }) => Math.hypot(p.x - E.origin.x - x, p.z - E.origin.z - z)),
    )
    const clearance = distance - E.vat.r - WALK.radius
    assert.ok(clearance >= -1e-6 && clearance <= 0.045, '缸边净距 ' + clearance)
  }
  move(p, -4, 0)
  againstVat()
  move(p, 2, 0)
  move(p, 0, -3)
  againstVat()
  move(p, 1, 0)
  move(p, 0, 4)
  assert.ok(p.z < -5.93 && p.z > -6.01)
  assert.equal(named('folded-quilt').length, 2)
})
test('五张蛛网，三面墙上的壁虎有停歇、探头和短跑，南墙避开门窗', () => {
  assert.equal(named('dust-web').length, 5)
  E.geckos.forEach((g, i) => {
    assert.equal(named('gecko-' + g.wall).length, 1)
    const start = pose(g, 0, i)
    assert.deepEqual(pose(g, 0.5, i), start)
    const samples = Array.from({ length: 1600 }, (_, j) => pose(g, j / 40, i))
    assert.ok(samples.some((p) => p.tilt > 0.2))
    assert.ok(samples.some((p) => Math.abs(p.u - g.u) > 0.28))
    for (const { u, v } of samples) {
      assert.ok(u > 0.13 && u < (g.wall === 'e' ? E.size.d : E.size.w) - 0.13)
      assert.ok(v > 1.1 && v < E.size.h - 0.13)
      if (g.wall === 's') assert.ok(v > 2.13)
    }
  })
})
test('减少动态效果时壁虎停在起点，离开房间不请求动画帧', () => {
  const camera = { isPerspectiveCamera: true, position: new Vector3(4, 1.65, -6) }
  const gecko = named('gecko-e')[0]
  assert.equal(animate(camera, 0, false), true)
  const start = gecko.position.clone()
  animate(camera, 6, false)
  assert.ok(start.distanceTo(gecko.position) > 0.15)
  assert.equal(animate(camera, 6, true), false)
  assert.ok(start.equals(gecko.position))
  camera.position.z = 4
  assert.equal(animate(camera, 6, false), false)
})
