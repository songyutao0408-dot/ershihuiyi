import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { LOT, GATE, KITCHEN, NORTH_HOUSE, EARTH_WALLS, TREES, WELL } from '../src/layout.js'
import { width, depth, places, partition } from '../src/ui/places.js'
import { plan } from '../src/ui/plan.js'

test('院落与北屋尺寸、隔墙和厨房空当', () => {
  assert.deepEqual([width(LOT), depth(LOT)], [15, 18])
  assert.deepEqual(NORTH_HOUSE.rooms.map(width), [9, 6])
  assert.equal(partition, -1.5)
  assert.equal(NORTH_HOUSE.rooms[0].x1, NORTH_HOUSE.rooms[1].x0)
  assert.equal(KITCHEN.rect.z0 - NORTH_HOUSE.rect.z1, 2)
  assert.equal(LOT.z1 - NORTH_HOUSE.rect.z1, 13)
})
test('门洞连接两段西墙，井在石榴树南侧', () => {
  const wall = (id) => EARTH_WALLS.find((w) => w.id === id).rect
  assert.equal(GATE.z0, wall('west').z1)
  assert.equal(GATE.z1, wall('west-south').z0)
  assert.equal(depth(GATE), 2.2)
  const tree = TREES.find((t) => t.kind === 'pomegranate')
  assert.equal(WELL.x, tree.x)
  assert.ok(WELL.z > tree.z)
})
test('图纸与数据一致，位置菜单均有图形', () => {
  const svg = plan()
  assert.equal(svg, readFileSync(new URL('../docs/plan.svg', import.meta.url), 'utf8'))
  assert.doesNotMatch(svg, /NaN|undefined|Infinity/)
  for (const id of Object.keys(places)) {
    if (id !== 'lot') assert.ok(svg.includes('data-site="' + id + '"'), id)
  }
})
