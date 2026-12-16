import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { Box3, PerspectiveCamera, Vector3 } from 'three'
import { source } from '../stage4/source.js'
import { animals, retired, wallRise } from '../stage4/scene.js'
import { tracking } from '../stage4/follow.js'
import { DETAIL, animalViews, CHICKENS } from '../src/layout.js'
const file = (key) => readFileSync(new URL('../stage4/' + key, import.meta.url))
const { root, tick, pets } = source()
const get = (name) => root.getObjectByName(name)
const parts = JSON.parse(file('parts.json'))
const tracked = tracking(root)
animals(root)
test('共享网格、宿主和 Blender 静止姿势逐一匹配', () => {
  const glb = gunzipSync(file('finish.glb.gz'))
  assert.equal(glb.readUInt32LE(8), glb.length)
  const doc = JSON.parse(glb.toString('utf8', 20, 20 + glb.readUInt32LE(12)))
  assert.deepEqual(
    doc.nodes
      .filter((n) => n.mesh !== undefined)
      .map((n) => n.name)
      .sort(),
    Object.keys(parts).sort(),
  )
  assert.deepEqual(JSON.parse(file('base.json')), { retired, wallRise })
  for (const [key, part] of Object.entries(parts)) {
    const o = get(key)
    assert.ok(o?.isMesh, key)
    const g = o.geometry
    const [name, index] = part.host.split('.')
    assert.equal(root.getObjectsByProperty('name', name)[Number(index || 0)] === o.parent, true, key)
    for (const attr of Object.values(g.attributes)) assert.ok(attr.array.every(Number.isFinite), key)
    assert.equal(g.index.count, part.triangles * 3)
    assert.ok(g.index.array.every((i) => i < g.attributes.position.count))
    const box = new Box3().setFromObject(o)
    for (const e of ['min', 'max']) assert.ok(box[e].distanceTo(new Vector3(...part[e])) < 0.0001, key)
  }
})
test('没有重复冠羽与平面蛛网，保留两头猪、十只小鸡、三只壁虎', () => {
  for (const key of retired) assert.equal(!!get(key), false, key)
  assert.equal(root.getObjectsByProperty('name', 'chick').length, 10)
  assert.equal(root.getObjectsByProperty('name', 'chick').filter((o) => o.userData.striped).length, 2)
  assert.equal(root.getObjectsByProperty('name', 'pig-back').length, 2)
  for (const wall of ['n', 'e', 's']) assert.ok(get('gecko-' + wall))
  assert.equal(get('rooster').position.y, CHICKENS.rooster.y + wallRise)
  for (const [i, top] of [2.2151, 2.218].entries()) {
    const a = new Box3().setFromObject(get('fauna_claw' + i))
    assert.ok(Math.abs(a.min.y - top) < 0.003)
  }
})
test('14 个机位中三处跟拍保持相对距离，离开特写恢复手动镜头', () => {
  assert.equal(Object.keys(animalViews).length, 14)
  for (const [key, shot] of Object.entries(animalViews)) {
    assert.ok(DETAIL.views[key].closeUp)
    const lens = new PerspectiveCamera(),
      center = new Vector3(...shot.target)
    lens.position.set(...shot.position)
    const original = lens.position.clone().sub(center)
    tick(0)
    tracked.enter(key)
    tracked.update(lens, center)
    const start = lens.position.clone()
    for (const t of [0.2, 0.6, 1.8, 4, 6.5, 10]) {
      tick(t)
      tracked.update(lens, center)
      assert.ok(lens.position.clone().sub(center).distanceTo(original) < 1e-6)
    }
    assert.equal(
      lens.position.distanceTo(start) > 1e-5,
      ['78-chick', '79-striped', '80-gecko'].includes(key),
      key,
    )
  }
})
test('大黄撒娇、猪背呼吸、雄鸡打鸣、小鸡低头时，细节跟随原关节', () => {
  tick(0)
  const moving = [
    'fauna_iris1',
    'fauna_brush',
    'fauna_bristle1',
    'fauna_nose0',
    'fauna_crest',
    'fauna_peck1',
    'fauna_pads1-2',
  ]
  const old = moving.map((key) => get(key).matrixWorld.clone())
  pets.pet(0.05)
  const changed = new Set()
  for (const t of [0.38, 0.97, 1.65, 2.79, 3.91, 4.6, 8.9]) {
    tick(t)
    for (const [i, k] of moving.entries()) {
      assert.ok(get(k).matrixWorld.elements.every(Number.isFinite))
      if (!get(k).matrixWorld.equals(old[i])) changed.add(k)
    }
  }
  assert.equal(changed.size, moving.length)
})
