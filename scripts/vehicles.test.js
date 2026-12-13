import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3 } from 'three'
import { model } from '../src/yard/model.js'
import { bicycle } from '../src/yard/bicycle.js'
import { tricycle } from '../src/yard/tricycle.js'
import { terrain } from '../src/controls/collision.js'
import { kit } from '../src/textures/finish.js'
import { withoutPainting } from './canvas-stub.js'
import { penDetails } from '../src/buildings/pigpen.js'
import { joinery } from '../src/buildings/joinery.js'
import { ironGate } from '../src/buildings/gate.js'
import { stove } from '../src/buildings/stove.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { well } from '../src/well/pump.js'
import { characters } from '../src/characters/index.js'
import { YARD_ITEMS, KITCHEN, CHICKENS, VIEWS } from '../src/layout.js'

const root = model(),
  tools = kit({})
const [truck, bike] = withoutPainting(() => {
  for (const build of [penDetails, joinery, ironGate, stove, well]) build(root, tools)
  kitchenInterior(root, tools, () => {})
  characters(root, tools)
  return [tricycle(root, tools), bicycle(root, tools)]
})
const { blocked, move } = terrain(root)
const close = (x, y) => assert.ok(Math.abs(x - y) < 0.012, x + ' != ' + y)
function body(obj) {
  const bounds = new Box3()
  for (const part of obj.children)
    if (part.visible && !part.material.transparent) bounds.expandByObject(part, true)
  return bounds
}
test('车辆按布局停放，轮胎接地，车把离开厨房南墙，静态部件按材质合并', () => {
  for (const obj of [truck, bike]) {
    const { x, z } = YARD_ITEMS[obj.name]
    close(obj.position.x, x)
    close(obj.position.z, z)
    close(body(obj).min.y, 0)
    assert.ok(obj.children.length < 23)
  }
  const b = body(bike)
  assert.ok(b.min.z > KITCHEN.rect.z1)
  close(b.max.x - YARD_ITEMS.bicycle.x, 0.55 + (28 * 0.0254) / 2)
  close(body(truck).max.x - YARD_ITEMS.tricycle.x, 2.11)
  for (const chick of CHICKENS.chicks)
    for (const obj of [truck, bike])
      assert.ok(body(obj).distanceToPoint(new Vector3(chick.x, 0.1, chick.z)) > 0.14 + 0.11)
})
test('两侧栏板共用正向贴图，北面向西、南面向东读字', () => {
  const { position, normal, uv } = truck.getObjectByName('shifeng').geometry.attributes
  const directions = new Set()
  for (let i = 0; i < position.count; i++) {
    const side = normal.getZ(i)
    directions.add(side)
    assert.equal(Math.sign(position.getZ(i)), side)
    assert.equal(Math.sign(position.getX(i) + 0.93) * side, Math.sign(uv.getX(i) - 0.5))
    assert.equal(Math.sign(position.getY(i) - 1.03), Math.sign(uv.getY(i) - 0.5))
  }
  assert.deepEqual(directions, new Set([-1, 1]))
})
test('车厢、驾驶座、前轮、自行车前后轮及车把均阻挡行走', () => {
  for (const [x, z] of [
    [-2.76, 3.54],
    [-0.23, 2.38],
    [0.97, 2.9],
    [-6.4, 3.34],
    [-5.3, 3.34],
    [-5.55, 3.61],
  ])
    assert.ok(blocked(x, z), x + ',' + z)
  const p = { x: -1.3, z: 4.36 }
  move(p, 0, -4)
  assert.ok(p.z > 3.82 && p.z < 3.88)
  const q = { x: -5.55, z: 4.5 }
  move(q, 0, -3)
  assert.ok(q.z > 3.77 && q.z < 3.84)
})
function route(...points) {
  const p = { ...VIEWS.walkStart }
  for (const [x, z] of [[-4.6, 6.5], [-4.6, 4.28], ...points]) {
    move(p, x - p.x, z - p.z)
    close(p.x, x)
    close(p.z, z)
  }
}
test('绕车尾到厨房、西北屋和大黄', () => {
  const west = [
    [-3.28, 4.28],
    [-3.28, 1.03],
  ]
  route(...west, [-1.6, 1.03])
  route(...west, [-3.75, 1.03], [-3.75, -0.8], [-5.16, -0.8])
  route(...west, [-3.75, 1.03], [-3.75, -5.1])
})
test('沿车南侧到秋千，绕车头到井和东北屋，向南可到茅厕', () => {
  const east = [1.8, 4.28]
  route(east, [1.8, 0.28])
  route(east, [1.8, 1.86], [3.75, 1.86], [3.75, -5.1])
  route(east, [1.8, 6.3], [5.65, 6.3])
})
