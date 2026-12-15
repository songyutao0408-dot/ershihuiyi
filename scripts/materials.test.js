import { test } from 'node:test'
import assert from 'node:assert/strict'
import { model } from '../src/yard/model.js'
import { kit, finishShell } from '../src/textures/finish.js'
import { materials } from '../src/textures/surfaces.js'
import { patina, scuffs } from '../src/textures/patina.js'
import { joinery } from '../src/buildings/joinery.js'
import { DETAIL, WELL, NORTH_HOUSE as N } from '../src/layout.js'
import { withoutPainting } from './canvas-stub.js'

const lib = withoutPainting(materials)
test('砖、土、门、台阶和厨房外墙的凹凸与粗糙度共用数据图，独立于底色', () => {
  for (const id of ['brick', 'yard', 'soil', 'door-oil', 'step', 'oute', 'outw', 'outn', 'outs']) {
    const { map, bumpMap, roughnessMap } = lib[id]
    assert.equal(bumpMap, roughnessMap)
    assert.notEqual(bumpMap.image, map.image)
    assert.notEqual(bumpMap.colorSpace, map.colorSpace)
    assert.equal(bumpMap.image.width, map.image.width)
    assert.equal(bumpMap.image.height, map.image.height)
  }
  assert.equal(lib.step.h, lib.brick.h)
  assert.equal(lib.step.w % lib.brick.w, 0)
  assert.ok(lib.step.w >= N.steps.x1 - N.steps.x0)
  assert.equal(lib.brick.h / 20, DETAIL.brick[1])
})
test('两间北屋和厨房的竖板门各有五块木板一扇，门脚与木纹下沿对齐', () => {
  const root = model()
  withoutPainting(() => joinery(root, kit(lib)))
  const panels = root.getObjectsByProperty('name', 'planks')
  assert.equal(panels.length, 6)
  for (const panel of panels) {
    const boards = panel.children.filter((o) => o.material?.name === 'door-oil')
    assert.equal(boards.length, 5)
    const columns = new Set()
    for (const board of boards) {
      const { position, normal, uv } = board.geometry.attributes
      for (let j = 0; j < position.count; j++) {
        if (normal.getZ(j) !== 1) continue
        assert.ok(Math.abs(uv.getY(j) - (position.getY(j) < 0 ? 0.002 : 0.998)) < 1e-5)
        columns.add(Math.floor(uv.getX(j) * 5))
      }
    }
    assert.equal(columns.size, 5)
  }
})
test('井边压暗、门前磨亮，地面擦痕不参与碰撞和投影', () => {
  const wet = { x: WELL.x, z: WELL.z + 0.36 }
  assert.ok(patina('yard', wet, true) < patina('yard', { x: wet.x, z: wet.z + 2 }, true))
  const step = (x) => patina('step', { x, y: N.floor, z: N.rect.z1 + 0.18 }, true)
  assert.ok(step(N.rooms[0].door.x) > step(0))
  const root = model()
  withoutPainting(() => scuffs(root, kit(lib)))
  const marks = root.getObjectsByProperty('name', 'earth-scuff')
  assert.ok(marks.length)
  for (const mesh of marks) {
    assert.ok(!mesh.userData.solid && mesh.userData.skipAO && !mesh.castShadow)
    assert.ok(mesh.material.polygonOffset && !mesh.material.depthWrite)
  }
})

test('连通两屋的台阶共用整段纹理，踏面与立面分别取样', () => {
  const root = model()
  finishShell(root, kit(lib))
  const stairs = root.getObjectByName('stairs')
  const treads = new Set()
  for (const step of stairs.children) {
    const { normal, uv } = step.geometry.attributes
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i),
        y = uv.getY(i) * lib.step.h
      assert.ok(u >= 0 && u <= 1)
      if (normal.getY(i) === 1) {
        assert.ok(y > N.floor && y < lib.step.h)
        treads.add(Math.round(y * 1000))
      }
      if (normal.getZ(i) === 1) assert.ok(y <= N.floor + 0.00001)
    }
  }
  assert.equal(treads.size, N.steps.count + 1)
})
