import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { model } from '../src/yard/model.js'
import { kit, finishShell } from '../src/textures/finish.js'
import { ironGate } from '../src/buildings/gate.js'
import { penDetails } from '../src/buildings/pigpen.js'
import { DETAIL, GATE, KITCHEN, NORTH_HOUSE, PIGPEN, SCREEN_WALL } from '../src/layout.js'

const tools = kit({ brick: { w: 2.5, h: 1.5 }, soil: { w: 4, h: 2.2 } })
const root = model()
finishShell(root, tools)
ironGate(root, tools)
penDetails(root, tools)
root.updateMatrixWorld()
test('南立面各墙段的砖缝使用同一个世界坐标原点', () => {
  let faces = 0
  root.getObjectByName('north').traverse((obj) => {
    if (!obj.isMesh || !Array.isArray(obj.material) || obj.material[4].name !== 'brick') return
    const { normal, uv, position } = obj.geometry.attributes
    for (let i = 0; i < position.count; i++) {
      if (normal.getZ(i) !== 1) continue
      const p = new Vector3().fromBufferAttribute(position, i).applyMatrix4(obj.matrixWorld)
      if (Math.abs(p.z - NORTH_HOUSE.rect.z1) > 0.0001) continue
      assert.ok(Math.abs(uv.getX(i) * 2.5 - p.x) < 0.0001)
      assert.ok(Math.abs(uv.getY(i) * 1.5 - p.y) < 0.0001)
      faces++
    }
  })
  assert.ok(faces > 30)
})
test('双扇铁门朝院内开，铰链位于西墙门洞两端', () => {
  const leaves = root.getObjectByName('gate').children
  assert.equal(leaves.length, 2)
  leaves.forEach((pivot, i) => {
    assert.equal(pivot.position.z, i === 0 ? GATE.z0 : GATE.z1)
    assert.ok(pivot.children[0].getWorldPosition(new Vector3()).x > GATE.x)
    assert.equal(pivot.children[0].children.filter((c) => c.userData.solid).length, DETAIL.gate.bars + 2)
  })
})
test('灶台剖面只移开东、南墙，保留西北墙与地坪', () => {
  const wall = root.getObjectByName('kitchen').children.filter((c) => c.isMesh)
  const { rect: r, wall: t } = KITCHEN
  for (const mesh of wall)
    assert.equal(!!mesh.userData.cutaway, mesh.position.x > r.x1 - t || mesh.position.z > r.z1 - t)
  assert.equal(wall.filter((o) => !o.userData.cutaway).length, 3)
})
test('瓷砖画尺寸、木栅门和东侧棚顶', () => {
  const { cols, rows, side } = DETAIL.tile
  assert.deepEqual([cols, rows, side], [11, 8, 0.2])
  assert.ok(cols * side < SCREEN_WALL.rect.z1 - SCREEN_WALL.rect.z0)
  assert.equal(root.getObjectByName('wicket').position.z, PIGPEN.gate.z)
  assert.equal(root.getObjectByName('corrugated').parent.userData.layer, 'roof')
  assert.ok(root.getObjectByName('corrugated').rotation.z > 0)
})
