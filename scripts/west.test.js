import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group } from 'three'
import { north } from '../src/buildings/north.js'
import { WEST_ROOM as W, NORTH_HOUSE as N } from '../src/layout.js'
import { kit } from '../src/textures/finish.js'
import { terrain } from '../src/controls/collision.js'
import { craft } from '../src/interiors/craft.js'
import { bedding } from '../src/interiors/bedding.js'
import { desk } from '../src/interiors/desk.js'
import { outer } from '../src/interiors/outer.js'
import { cupboard } from '../src/interiors/cupboard.js'
import { workshop } from '../src/interiors/candles.js'

// Exercise the real room geometry in Node. The paint commands have no effect on bounds.
function geometry() {
  const root = new Group()
  north(root)
  const g = root.getObjectByName('interior-anchor-west')
  const tools = craft(kit({}))
  const draw = {
    createImageData: () => ({ data: [] }),
    createRadialGradient: () => ({ addColorStop() {} }),
  }
  globalThis.document = {
    createElement: () => ({
      getContext() {
        return new Proxy({ ...draw, canvas: this }, { get: (o, key) => o[key] ?? (() => {}) })
      },
    }),
  }
  try {
    for (const build of [bedding, outer, cupboard, workshop, desk]) build(g, tools)
  } finally {
    delete globalThis.document
  }
  return root
}
const root = geometry()
const { blocked, move } = terrain(root)
test('西北屋从正门到电视、过隔墙到炕头的通路无阻', () => {
  const p = { x: N.rooms[0].door.x, z: -3 }
  const door = W.origin.z + W.innerDoor.z
  assert.equal(move(p, 0, door - p.z), N.floor)
  assert.ok(Math.abs(p.z - door) < 0.01)
  move(p, 3, 0)
  assert.ok(Math.abs(p.x + 0.75) < 0.01)
  move(p, -3, 0)
  assert.ok(Math.abs(p.x + 3.75) < 0.01)
})
test('两铺炕、柜桌、圆桌、缝纫机和靠墙家具不能穿过', () => {
  for (const [x, z] of [
    [1, 2],
    [7, 1],
    [3.3, 0.55],
    [2.5, 3.85],
    [5.4, 1.35],
    [8.4, 2.4],
    [8.4, 3.4],
    [6.24, 4.12],
    [7.01, 4.3],
    [7.83, 4.3],
    [5.36, 4.2],
  ])
    assert.ok(blocked(W.origin.x + x, W.origin.z + z), [x, z].join(','))
})
test('蚊帐与帘子不封门，两台蜡烛机各三排，座钟和闹钟都有三根表针', () => {
  const curtain = root.getObjectByName('flower-curtain')
  assert.equal(curtain.position.z, W.innerDoor.z)
  assert.ok(!blocked(W.origin.x + curtain.position.x, W.origin.z + curtain.position.z))
  assert.deepEqual(
    root.getObjectsByProperty('name', 'wax-heads').map((o) => o.count),
    [72, 72],
  )
  assert.equal(root.getObjectsByProperty('name', 'hand').length, 6)
})

test('电视使用动态画布，流畅档必须保留源画布', () => {
  const screen = root.getObjectByName('tv-screen')
  assert.ok(screen.material.map.userData.dynamic)
  assert.equal(screen.material.map, screen.material.emissiveMap)
})
