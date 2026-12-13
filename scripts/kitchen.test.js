import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { model } from '../src/yard/model.js'
import { KITCHEN as K } from '../src/layout.js'
import { kit } from '../src/textures/finish.js'
import { joinery } from '../src/buildings/joinery.js'
import { stove } from '../src/buildings/stove.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { airFlow, period } from '../src/interiors/fire.js'
import { terrain } from '../src/controls/collision.js'
import { withoutPainting } from './canvas-stub.js'

const root = model(),
  tools = kit({})
const fire = withoutPainting(() => {
  joinery(root, tools)
  stove(root, tools)
  return kitchenInterior(root, tools, () => {})
})
const { blocked, move } = terrain(root)
const named = (name) => root.getObjectsByProperty('name', name)
const close = (a, b) => assert.ok(Math.abs(a - b) < 0.0001, a + ' != ' + b)
test('一拉一推行程三十厘米，抽风时小火，送风时旺，余火回落', () => {
  const grip = named('bellows-grip')[0],
    light = named('firelight')[0]
  function sample(t) {
    const active = fire.update(t, true, true)
    return { x: grip.getWorldPosition(new Vector3()).x, power: light.intensity, active }
  }
  const idle = sample(0)
  assert.equal(idle.active, false)
  fire.pull(1)
  const out = sample(1 + period / 2),
    hit = sample(1 + period)
  close(out.x - idle.x, K.bellows.stroke)
  close(hit.x, idle.x)
  assert.ok(out.power > 0 && out.power < idle.power && hit.power > idle.power * 2)
  assert.ok(sample(2.5).power > idle.power)
  close(sample(8).power, idle.power)
  assert.equal(sample(8).active, false)
})
test('连点按顺序鼓风，间隔与刷新频率无关', () => {
  const f = airFlow()
  close(f.pull(0), 0)
  close(f.pull(0.11), period - 0.11)
  close(f.pull(0.23), 2 * period - 0.23)
  for (let i = 0; i < 3; i++) {
    close(f.sample((i + 0.5) * period).shift, 1)
    close(f.sample((i + 1) * period).heat, 1)
  }
  close(f.sample(8).shift, 0)
  assert.equal(f.sample(8).active, false)
})
test('东门内可够到风箱，门外不隔墙触发，能绕过木凳走到窗下', () => {
  const p = { x: -3.7, z: -0.8 }
  function nearby() {
    const pos = new Vector3(p.x, 1.25, p.z),
      list = []
    fire.targets(pos, (id, title, point, reach) => {
      if (pos.distanceTo(point) <= reach) list.push(id)
    })
    return list.includes('bellows')
  }
  assert.equal(nearby(), false)
  close(move(p, -1.46, 0), K.floor)
  assert.ok(nearby())
  move(p, 0, 0.31)
  move(p, -0.26, 0)
  move(p, 0, 0.52)
  move(p, 0, 0.255)
  move(p, -0.8, 0)
  move(p, 0, 1.45)
  assert.ok(p.z > 1.4)
  move(p, 2, 0)
  assert.ok(p.x < -5.32 && p.x > -5.39)
  for (const { x, z } of [K.stool, K.crock, K.coal, K.cornBasket, K.flourSack, K.fuel])
    assert.ok(blocked(x, z))
})
test('厨房器物与位置，灶前留小凳，北边三摞煤', () => {
  for (const name of [
    'fire-stool',
    'red-thermos',
    'flower-basin',
    'small-jar',
    'aluminium-pot',
    'rice-bowl',
    'enamel-mug',
    'dried-peppers',
    'skimmer',
    'bamboo-sieve',
    'brushwood',
    'pickle-crock',
  ])
    assert.equal(named(name).length, 1, name)
  assert.equal(named('fuel-stick').length, 3)
  assert.equal(named('coal-stack').length, 3)
  for (const [name, { x, z }] of [
    ['corn-basket', K.cornBasket],
    ['fire-stool', K.stool],
    ['pickle-crock', K.crock],
    ['flour-sack', K.flourSack],
  ]) {
    const point = named(name)[0].getWorldPosition(new Vector3())
    close(point.x, x)
    close(point.z, z)
    close(point.y, K.floor)
  }
})
