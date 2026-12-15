import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3, Box3 } from 'three'
import { trees } from '../src/trees/trees.js'
import { well } from '../src/well/pump.js'
import { waterVat } from '../src/yard/vat.js'
import { garden, rows } from '../src/garden/trellis.js'
import { artichokes } from '../src/garden/artichoke.js'
import { impatiens } from '../src/yard/impatiens.js'
import { kit } from '../src/textures/finish.js'
import { TREES, GARDEN, SWING, WELL, WATER_VAT, PLANTING } from '../src/layout.js'
const root = new Group()
const tools = kit({})
for (const build of [trees, well, waterVat, garden, artichokes, impatiens]) build(root, tools)
root.updateMatrixWorld()
const obj = (name) => root.getObjectByName(name)
const pos = (name) => obj(name).getWorldPosition(new Vector3())
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-5, a + ' != ' + b)
test('四棵树均有枝条与叶片，28 个石榴中 4 个开口，枣树有 260 颗枣', () => {
  for (const tree of TREES) {
    const crown = obj(tree.id).getObjectByName('canopy')
    assert.ok(crown.getObjectByName('branches').geometry.attributes.position.count > 1000)
    assert.ok(crown.getObjectByName('leaves-' + tree.kind).material.alphaTest > 0)
    assert.ok(!crown.children.some((c) => c.geometry?.type === 'SphereGeometry'))
  }
  const fruits = obj('pomegranate').getObjectByName('canopy').children
  assert.equal(fruits.filter((c) => c.name === 'split-pomegranate').length, 4)
  assert.equal(fruits.filter((c) => c.name === 'pomegranate-fruit').length, 24)
  assert.equal(obj('dates').userData.centers.length, 260)
})
test('秋千坐板离地 45 厘米，挂点位于枣树西北', () => {
  const t = TREES.find((t) => t.kind === 'jujube'),
    p = pos('swing-seat')
  near(p.x, t.x + SWING.dir[0] * SWING.hang)
  near(p.z, t.z + SWING.dir[1] * SWING.hang)
  near(p.y, 0.45)
  near(pos('swing-pivot').y, 1.75)
})
test('出水管末端朝下，对准井台上的半桶水', () => {
  const spout = obj('spout'),
    curve = spout.geometry.parameters.path
  const end = spout.localToWorld(curve.getPoint(1))
  const water = pos('bucket-water')
  const clearance = water.z - pos('cast-iron').z
  assert.ok(clearance > PLANTING.pump.flange + 0.11)
  assert.ok(clearance > PLANTING.pump.rim + 0.08)
  near(end.x, water.x)
  near(end.z, water.z)
  assert.ok(water.z > WELL.z && curve.getTangent(1).y < -0.9)
  near(water.y, WELL.platform.height + PLANTING.pump.bucketHeight * 0.5)
  assert.ok(end.y > WELL.platform.height + PLANTING.pump.bucketHeight)
  near(pos('vat').x, WATER_VAT.x)
  near(new Box3().setFromObject(obj('vat').children[1]).max.y, WATER_VAT.height)
})
test('每畦双垄，人字竹架间隔半米，丝瓜和豆角均有挂果', () => {
  GARDEN.beds.forEach((bed, i) => {
    const crop = obj(i ? 'beans' : 'loofahs')
    assert.equal(crop.children.filter((o) => o.name === 'ridge').length, 2)
    const positions = rows(bed)
    for (let j = 1; j < positions.length; j++) near(positions[j] - positions[j - 1], 0.5)
    assert.ok(positions[0] >= bed.z0 && positions.at(-1) <= bed.z1)
    assert.ok(crop.getObjectByName(i ? 'pods' : 'gourds').isMesh)
  })
})
test('洋姜在南墙下，指甲桃在东北屋墙外，不穿入屋内', () => {
  const patch = new Box3().setFromObject(obj('ginger'))
  assert.ok(patch.max.y > 1.9 && patch.max.y < 2.35 && patch.min.z > 5.8 && patch.max.z < 8.8)
  const flowers = new Box3().setFromObject(obj('flowers'))
  assert.ok(flowers.min.z >= -4 && flowers.min.x > 4.8 && flowers.max.y > 0.5 && flowers.max.y < 0.77)
})

test('瓜豆藤蔓越过横杆，叶片保留根部固定、叶梢随风的四三角面布局', () => {
  for (const kind of ['loofah', 'bean']) {
    const mesh = obj('leaves-' + kind)
    const { position, uv } = mesh.geometry.attributes
    const index = mesh.geometry.index
    let overRail = 0
    for (let i = 0; i < position.count; i += 6) {
      if (position.getY(i) > PLANTING.trellis.height) overRail++
      for (let k = 0; k < 6; k++) assert.equal(uv.getY(i + k), k < 3 ? 0 : 1)
    }
    assert.ok(overRail > 0)
    assert.equal(index.count, position.count * 2)
  }
})
