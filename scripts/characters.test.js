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
  const eyes = father.userData.expression,
    other = mother.userData.expression
  const skin = father.children[0].material
  const rest = father.rotation.clone()
  const restingGaze = eyes.clone()
  cast.update(3.67, false)
  assert.ok(eyes.z > 0 && eyes.z < 0.8)
  cast.update(3.715, false)
  close(eyes.z, 1)
  close(other.z, 0)
  cast.update(3.78, false)
  assert.ok(eyes.z > 0.2 && eyes.z < 0.9)
  assert.equal(father.children[0].material, skin)
  assert.notEqual(father.rotation.y, rest.y)
  cast.update(3.7, true)
  close(eyes.z, 0)
  assert.ok(restingGaze.x < 0 && restingGaze.y > 0)
  assert.ok(eyes.equals(restingGaze))
  assert.ok(father.rotation.equals(rest))
})
test('五人的二十条肢体随姿势弯曲，袖口和裤脚共边且关节表面连续', () => {
  const pivot = find('swing-pivot')
  const limbs = []
  for (const role of ['father', 'mother', 'rider', 'pusher', 'girl']) {
    for (const side of ['right', 'left']) {
      for (const part of ['arm', 'leg']) limbs.push(find([part, role, side].join('-')).geometry)
    }
  }
  for (const angle of [-0.59, -0.054, 0, 0.2, 0.59]) {
    pivot.rotation.x = angle
    cast.update(24 + angle, false)
    for (const geo of limbs) {
      const { position, normal } = geo.attributes
      assert.ok(position.array.every(Number.isFinite))
      assert.ok(normal.array.every(Number.isFinite))
      assert.ok(geo.boundingSphere.radius > 0.12 && geo.boundingSphere.radius < 0.55)
      const [cloth, skin] = geo.groups
      assert.equal(cloth.count, skin.start)
      assert.equal(cloth.count + skin.count, geo.index.count)
      const rings = geo.index.array.slice(0, skin.start)
      assert.ok(rings.includes(geo.index.getX(skin.start)))
      for (let i = 0; i < position.count; i += 21) {
        close(
          v()
            .fromBufferAttribute(position, i)
            .distanceTo(v().fromBufferAttribute(position, i + 20)),
          0,
        )
      }
    }
  }
  pivot.rotation.x = 0
  cast.update(0, true)
})
test('搓衣时两手与衣服同向，添柴时握点不脱离木柴', () => {
  const cloth = find('laundry')
  for (let i = 0; i <= 20; i++) {
    cast.update(i * 0.1, false)
    for (const side of ['left', 'right']) {
      const hand = find('hand-mother-' + side)
      const p = cloth.worldToLocal(hand.getWorldPosition(v()))
      close(p.z, 0)
      close(p.y, 0.037)
      const tip = cloth.worldToLocal(hand.localToWorld(v(0, 0, 0.07)))
      assert.ok(tip.z > 0.06)
      close(tip.y, p.y)
    }
    close(position('hand-girl-right').distanceTo(position('fire-poker')), 0)
  }
  cast.update(0, true)
})

test('大黄的颈部随头伸缩，摸头前后末端都与头部中心重合', () => {
  const neck = find('throat')
  cast.pet(40)
  for (let i = 0; i <= 24; i++) {
    cast.update(40 + i * 0.2, false)
    close(neck.localToWorld(v(0, 1, 0)).distanceTo(position('dog-head')), 0)
    assert.ok(neck.scale.y > 0.12 && neck.scale.y < 0.33)
  }
})

test('小鸡交替落脚，停下时双脚归位，公鸡尾羽和猪背可随动作复原', () => {
  const legs = find('chick').getObjectsByProperty('name', 'bird-foot')
  const lifted = new Set()
  const pose = () => [find('sickle-feathers').rotation.x, find('pig-lie').getObjectByName('pig-back').scale.y]
  cast.update(50, true)
  const initial = pose()
  for (let i = 0; i < 50; i++) {
    cast.update(50 + i * 0.04, false)
    const [a, b] = legs.map((leg) => leg.position)
    close(a.y * b.y, 0)
    close(a.z + b.z, 0)
    legs.forEach(({ position }, i) => {
      if (position.y > 0.003) lifted.add(i)
    })
  }
  assert.equal(lifted.size, 2)
  pose().forEach((x, i) => assert.notEqual(x, initial[i]))
  cast.update(52, true)
  for (const leg of legs) close(leg.position.y, 0)
  assert.deepEqual(pose(), initial)
})

test('眨眼期间视线和眼睑连续变化，手绘面部材质在光照编译时保留独立参数', () => {
  const values = new Set()
  for (const role of ['father', 'mother', 'girl', 'pusher', 'rider']) {
    const head = find('head-' + role),
      shader = { uniforms: {}, fragmentShader: 'void main() {\n#include <map_fragment>\n}' }
    head.children[0].material.onBeforeCompile(shader)
    const state = shader.uniforms.expression.value
    assert.equal(state, head.userData.expression)
    values.add(state)
    assert.match(shader.fragmentShader, /float lash/)
    assert.ok(shader.uniforms.opening.value > 8)
  }
  assert.equal(values.size, 5)
  const xs = new Set()
  for (let i = 0; i < 45; i++) {
    cast.update(i * 0.16, false)
    xs.add(find('head-father').userData.expression.x)
    for (const state of values)
      assert.ok(state.z >= 0 && state.z <= 1 && Math.abs(state.x) < 3 && Math.abs(state.y) < 3)
  }
  assert.ok(xs.size > 3)
  cast.update(0, true)
})
test('手指从掌根向指尖弯曲，洗衣、推秋千、抚摸各自控制屈伸幅度', () => {
  const fingers = (name) => find('hand-' + name).children[0]
  const pressure = (name) => fingers(name).morphTargetInfluences[0]
  for (const id of ['father-right', 'mother-left', 'mother-right', 'pusher-left', 'pusher-right']) {
    const g = fingers(id).geometry
    const base = g.attributes.position,
      flex = g.morphAttributes.position[0]
    assert.equal(base.count, flex.count)
    assert.ok(g.morphAttributes.normal[0].array.every(Number.isFinite))
    let delta = 0
    for (let i = 0; i < base.count; i++) {
      const d = Math.abs(base.getY(i) - flex.getY(i))
      if (base.getZ(i) <= 0.035) close(d, 0)
      delta = Math.max(delta, d)
    }
    assert.ok(delta > 0.006 && delta < 0.05)
  }
  cast.pet(91)
  cast.update(91, false)
  const p = pressure('father-right'),
    w = pressure('mother-left')
  cast.update(91.48, false)
  assert.ok(pressure('father-right') > p + 0.5)
  assert.notEqual(w, pressure('mother-left'))
  const pivot = find('swing-pivot')
  pivot.rotation.x = -0.06
  cast.update(96, true)
  close(pressure('pusher-left'), 0)
  pivot.rotation.x = 0.06
  cast.update(96, true)
  assert.ok(pressure('pusher-left') > 0.7)
  pivot.rotation.x = 0
  cast.update(96, true)
  close(pressure('father-right'), p)
})

test('三种头型下巴前收，眼眶与嘴角各自保持原位或随表情移动', () => {
  const heights = []
  for (const role of ['rider', 'pusher', 'father']) {
    const geo = find('sculpt-' + role).geometry
    const p = geo.attributes.position,
      smile = geo.morphAttributes.position[0]
    assert.ok(p.array.every(Number.isFinite))
    assert.ok(geo.morphAttributes.normal[0].array.every(Number.isFinite))
    geo.computeBoundingBox()
    const min = geo.boundingBox.min.y
    heights.push(-min)
    let lift = 0
    for (let j = 0; j < p.count; j++) {
      if (p.getY(j) < min + 0.00001) assert.ok(p.getZ(j) > 0.05)
      const dy = smile.getY(j) - p.getY(j)
      if (p.getY(j) > 0.012) close(dy, 0, 0.0001)
      lift = Math.max(lift, dy)
    }
    assert.ok(lift > 0.002 && lift < 0.004)
  }
  assert.ok(heights[0] < heights[1] && heights[1] < heights[2])
})

test('大黄蹭腿时父亲笑意加深，弟弟握绳高低错开，哥哥和弟弟随摆动交替回应', () => {
  const value = (id) => find('sculpt-' + id).morphTargetInfluences[0]
  const pivot = find('swing-pivot')
  cast.update(110, true)
  const rest = value('father')
  cast.pet(110)
  cast.update(110.48, true)
  assert.ok(value('father') > rest + 0.6)
  cast.update(115, true)
  close(value('father'), rest)
  const diff = () => value('rider') - value('pusher')
  for (const angle of [-0.28, 0.28]) {
    pivot.rotation.x = angle
    cast.update(115, true)
    assert.ok(diff() * angle > 0)
    const hand = (side) => pivot.worldToLocal(position('hand-rider-' + side))
    close(hand('left').y - hand('right').y, 0.056)
  }
  pivot.rotation.x = 0
  cast.update(115, true)
})
