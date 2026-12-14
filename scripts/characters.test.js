import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3 } from 'three'
import { kit } from '../src/textures/finish.js'
import { model } from '../src/yard/model.js'
import { penDetails } from '../src/buildings/pigpen.js'
import { joinery } from '../src/buildings/joinery.js'
import { stove } from '../src/buildings/stove.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { characters } from '../src/characters/index.js'
import { joint, v } from '../src/characters/rig.js'
import { terrain } from '../src/controls/collision.js'
import { CHICKENS, CHARACTERS, SWING } from '../src/layout.js'
import { withoutPainting } from './canvas-stub.js'
const root = model(),
  tools = kit({})
const cast = withoutPainting(() => {
  penDetails(root, tools)
  joinery(root, tools)
  stove(root, tools)
  kitchenInterior(root, tools, () => {})
  return characters(root, tools)
})
const { blocked, move } = terrain(root)
const find = (name) => root.getObjectByName(name)
const position = (name) => find(name).getWorldPosition(v())
const close = (x, y, epsilon = 1e-5) => assert.ok(Math.abs(x - y) < epsilon, x + ' != ' + y)
test('两段关节保持臂长，五人初始姿态有效，身高与小凳位置吻合', () => {
  const a = v(),
    b = v(0.13, 0.3, 0.2),
    k = joint(a, b, v(0, 1, 0), 0.33, 0.31)
  close(a.distanceTo(k), 0.33)
  close(b.distanceTo(k), 0.31)
  root.updateMatrixWorld(true)
  root.traverse((o) => assert.ok(o.matrixWorld.elements.every(Number.isFinite), o.name))
  for (const name of ['father', 'mother', 'girl', 'rider', 'pusher']) {
    const head = find('head-' + name)
    assert.ok(head.children[0].material.map.isCanvasTexture)
  }
  const height = new Box3().setFromObject(find('father'), true).max.y
  close(height, CHARACTERS.father.height, 0.03)
  const girl = position('girl'),
    seat = position('fire-stool')
  close(girl.x, seat.x)
  close(girl.z, seat.z)
})
test('摸狗时低头、眯眼、收耳，父亲右手始终随头，停下复原', () => {
  cast.update(1, true)
  const start = position('dog-head')
  cast.pet(2)
  for (const t of [2, 2.47, 3, 4.8, 6.3]) {
    cast.update(t, true)
    const hand = position('hand-father-right')
    close(hand.distanceTo(find('dog-head').localToWorld(v(0, 0.121, 0.006))), 0)
    if (t === 2.47) {
      assert.ok(position('dog-head').y < start.y - 0.09)
      assert.ok(find('dog-eye').scale.y < 0.2)
      assert.ok(find('dog-ear').rotation.x < -1)
    }
  }
  close(start.distanceTo(position('dog-head')), 0)
  const options = []
  cast.targets(v(-4.9, 1.2, -0.8), (id) => options.push(id))
  assert.equal(options.length, 0)
  cast.targets(v(-1.6, 1.2, 1), (id) => options.push(id))
  assert.deepEqual(options, ['pet'])
})
test('双手不离绳，回摆时哥哥的手碰到后背，大幅度荡时两人避让', () => {
  const pivot = find('swing-pivot')
  for (const angle of [-0.59, -0.054, 0, 0.59]) {
    pivot.rotation.x = angle
    cast.update(10, true)
    for (const [i, side] of ['right', 'left'].entries()) {
      const hand = pivot.worldToLocal(position('hand-rider-' + side))
      close(Math.abs(hand.x), SWING.ropeGap / 2)
      close(hand.z, 0)
      if (angle === -0.054)
        close(
          position('hand-pusher-' + side).distanceTo(
            find('rider').localToWorld(v((i ? 1 : -1) * 0.089, 0.288, -0.082)),
          ),
          0,
        )
    }
    assert.ok(position('head-rider').distanceTo(position('head-pusher')) > 0.24)
    const rider = position('rider')
    assert.ok(blocked(rider.x, rider.z))
  }
  pivot.rotation.x = 0
  cast.update(10, true)
})
test('洗衣、添柴和鸡猪动作按时间变化，减少动态时暂停', () => {
  const chicks = root.getObjectsByProperty('name', 'chick')
  assert.equal(chicks.length, 10)
  assert.equal(chicks.filter((o) => o.userData.striped).length, 2)
  const state = () => [
    position('hand-mother-left').y,
    position('fire-poker').x,
    find('snout-eat').rotation.x,
    find('rooster-head').rotation.y,
    chicks[0].position.x,
  ]
  cast.update(12, false)
  const before = state()
  cast.update(13.3, false)
  state().forEach((x, i) => assert.notEqual(before[i], x))
  cast.update(15, true)
  const still = state()
  cast.update(16, true)
  assert.deepEqual(still, state())
  for (let i = 0; i < 80; i++) {
    cast.update(17 + i * 0.21, false)
    chicks.forEach(({ position: p }, j) =>
      close(Math.hypot(p.x - CHICKENS.chicks[j].x, p.z - CHICKENS.chicks[j].z), 0.14),
    )
  }
})
test('人物和洗衣盆会挡住脚步，厨房、东北屋和井边通道畅通', () => {
  for (const name of ['father', 'dog', 'mother', 'washtub', 'girl', 'pusher']) {
    const { x, z } = position(name)
    assert.ok(blocked(x, z), name)
  }
  const a = { x: -3.7, z: -0.8 }
  move(a, -1.46, 0)
  close(a.x, -5.16)
  move(a, 0, 0.31)
  move(a, -0.26, 0)
  move(a, 0, 0.775)
  move(a, -0.8, 0)
  move(a, 0, 1.45)
  assert.ok(a.z > 1.55)
  const b = { x: -4.6, z: 3.8 }
  move(b, 6.4, 0)
  move(b, 0, -1.94)
  move(b, 1.95, 0)
  move(b, 0, -7.81)
  close(b.z, -5.95)
  const c = { x: 1.86, z: 3.8 }
  move(c, 0, -3.55)
  close(c.z, 0.25)
})
test('眨眼错开，减少动态效果时恢复睁眼和静态头部姿势', () => {
  cast.update(0, true)
  const father = find('head-father'),
    mother = find('head-mother')
  const open = father.children[0].material,
    other = mother.children[0].material
  const rest = father.rotation.clone()
  cast.update(3.7, false)
  assert.notEqual(father.children[0].material, open)
  assert.equal(mother.children[0].material, other)
  assert.notEqual(father.rotation.y, rest.y)
  cast.update(3.7, true)
  assert.equal(father.children[0].material, open)
  assert.ok(father.rotation.equals(rest))
})
