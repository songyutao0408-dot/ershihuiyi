import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { model } from '../src/yard/model.js'
import { install } from '../stage1/scene.js'
import { sample, wear } from '../stage1/earth.js'
import { seepage } from '../stage1/age.js'
import { readFileSync } from 'node:fs'

test('地面边界不动，门口两轮压痕，井旁湿土，屋檐底暗于墙中', () => {
  for (const x of [-7.5, 7.5]) for (const z of [-9, -0.5, 9]) assert.equal(Math.abs(sample(x, z)[0]), 0)
  for (const z of [6.48 - 0.613, 6.48 + 0.613]) assert.ok(wear(-6.38, z) > 0.86)
  assert.equal(wear(0, 1), 0)
  assert.ok(sample(1.62, -0.57)[2] > 0.8)
  assert.ok(sample(1.62, -0.57)[1] < sample(-2, 2)[1])
  assert.ok(seepage('north_02', -1, 3.33) < seepage('north_02', -1, 2))
})
test('分区加载与导出一致，院地变换、揭顶及灶房剖切不丢失', () => {
  const root = model()
  const kitchen = root.getObjectByName('kitchen')
  if (!kitchen.getObjectByName('outside')) {
    const outside = new Group()
    outside.name = 'outside'
    kitchen.add(outside)
  }
  kitchen.getObjectByName('outside').visible = false
  install(root)
  root.updateMatrixWorld(true)
  for (const [name, info] of Object.entries(
    JSON.parse(readFileSync(new URL('../stage1/parts.json', import.meta.url))),
  )) {
    const mesh = root.getObjectByName(name === 'ground-yard' ? 'ground' : name)
    assert.ok(mesh?.isMesh, name)
    const g = mesh.geometry
    assert.equal(g.index.count, info.triangles * 3)
    for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite))
    g.computeBoundingBox()
    const b = g.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
    for (const k of ['min', 'max']) assert.ok(b[k].distanceTo(new Vector3(...info[k])) < 0.0001, name)
    if (name.includes('coping')) assert.equal(mesh.parent.name, 'roof')
    else if (name.startsWith('kitchen-')) assert.ok(mesh.userData.cutaway && !mesh.visible)
  }
})
