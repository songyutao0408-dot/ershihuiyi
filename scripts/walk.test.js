import { test } from 'node:test'
import assert from 'node:assert/strict'
import { model } from '../src/yard/model.js'
import { terrain } from '../src/controls/collision.js'
import { kit } from '../src/textures/finish.js'
import { ironGate } from '../src/buildings/gate.js'
import { well } from '../src/well/pump.js'
import { VIEWS, LOT, WALK } from '../src/layout.js'
const root = model(),
  tools = kit({})
ironGate(root, tools)
well(root, tools)
const { height, move, blocked } = terrain(root)
const close = (a, b) => assert.ok(Math.abs(a - b) < 0.001, a + ' != ' + b)
test('从大门口前进不能穿影背墙，后退能出门并停在院外 25 米内', () => {
  const p = { ...VIEWS.walkStart }
  move(p, 30, 0)
  assert.ok(p.x < -3.6 && p.x > -3.7)
  move(p, -60, 0)
  assert.ok(p.x >= LOT.x0 - WALK.limit && p.x < LOT.x0 - WALK.limit + 0.05)
})
test('北屋三级台阶逐级抬升，两个门洞均可通过并自动靠中', () => {
  for (const x of [-3.75, 3.75]) {
    const p = { x: x + 0.29, z: -3 }
    for (const y of [0.15, 0.3, 0.45]) close(move(p, 0, -0.3), y)
    move(p, 0, -2)
    close(p.x, x)
    close(p.z, -5.9)
  }
})
test('北屋窗户、厨房灶台、树干、菜地和井台阻挡通行', () => {
  const p = { x: 0, z: -3 }
  move(p, 0, -6)
  assert.ok(p.z > -4)
  for (const [x, z] of [
    [-6.6, -1],
    [-2.9, -1.4],
    [4, 4.6],
    [6, 1],
    [1.6, -0.8],
  ])
    assert.ok(blocked(x, z))
  close(height(0.55, 5.6), 0.24)
})
test('走过影背墙北端可以到达秋千和压水井，穿过厨房门后地坪抬高', () => {
  const p = { ...VIEWS.walkStart }
  for (const [x, z] of [
    [2.1, 0],
    [0, -2.7],
    [6.6, 0],
    [0, -3.42],
  ])
    move(p, x, z)
  close(p.x, 2)
  close(p.z, 0.38)
  const k = { x: -3.6, z: -0.74 }
  close(move(k, -1.65, 0), 0.05)
  close(k.z, -0.8)
  close(k.x, -5.25)
})
