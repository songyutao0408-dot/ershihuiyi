import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { model } from '../src/yard/model.js'
import { kit } from '../src/textures/finish.js'
import { joinery } from '../src/buildings/joinery.js'
import { stove } from '../src/buildings/stove.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { bicycle } from '../src/yard/bicycle.js'
import { tricycle } from '../src/yard/tricycle.js'
import { withoutPainting } from './canvas-stub.js'
import { BoxGeometry, Mesh, PlaneGeometry, Float32BufferAttribute } from 'three'
import { rebuild } from '../remake/form.js'

const read = (name) =>
  JSON.parse(readFileSync(new URL('../remake/' + name + '.json', import.meta.url), 'utf8'))
test('全院清单包含旧版每一个可见节点，换名与移位也不复用原网格', () => {
  const before = read('baseline'),
    after = read('ledger')
  const old = new Set()
  for (const [k, [n, h, , visible]] of Object.entries(before)) {
    if (!visible) continue
    old.add(n + '/' + h)
    assert.ok(['changed', 'retired'].includes(after[k]?.[0]), k)
  }
  const count = {}
  for (const [k, [state, n, h, instances, visible]] of Object.entries(after)) {
    if (state === 'retired') {
      assert.match(k, /coal-stack|vat-/)
      continue
    }
    if (!visible) continue
    assert.ok(n > 0 && instances > 0 && !old.has(n + '/' + h), k)
    const part = k.split('/').at(-1).split('[')[0]
    count[part] = (count[part] || 0) + 1
  }
  assert.equal(count.briquette, 10)
  assert.equal(count.maize, 18)
  assert.equal(Object.keys(count).filter((x) => x.startsWith('seeds-')).length, 6)
})
test('十块蜂窝煤逐块贯通，车辆合批后的顶点、法线和贴图坐标有限', () => {
  const root = model(),
    tools = kit({})
  withoutPainting(() => {
    joinery(root, tools)
    stove(root, tools)
    kitchenInterior(root, tools, () => {})
    const flame = root.getObjectByName('flame')
    const fire = rebuild(flame, 'kitchen/stove/flame')
    assert.equal(fire.attributes.color.count, fire.attributes.position.count)
    assert.ok(fire.attributes.color.getY(0) > fire.attributes.color.getY(fire.attributes.color.count - 1))
    const coal = root.getObjectsByProperty('name', 'briquette')
    assert.equal(coal.length, 10)
    for (const block of coal) assert.equal(block.geometry.parameters.shapes.holes.length, 12)
    for (const build of [bicycle, tricycle]) {
      const vehicle = build(root, tools)
      const parts = vehicle.children.flatMap((m) => m.userData.workshop || [])
      assert.ok(parts.length > 400)
      if (build === bicycle) assert.ok(parts.includes('saddle'))
      for (const m of vehicle.children) {
        if (!m.userData.workshop) continue
        for (const a of Object.values(m.geometry.attributes))
          assert.ok(a.array.every(Number.isFinite), m.name)
      }
    }
  })
})
test('板面重建保留纹理边界，表情控制点随曲面同步细分', () => {
  const box = new Mesh(new BoxGeometry(0.27, 0.01, 0.07))
  const board = rebuild(box, 'desk', 5)
  assert.ok(board.attributes.position.count > box.geometry.attributes.position.count)
  assert.equal(Math.min(...board.attributes.uv.array), 0)
  assert.equal(Math.max(...board.attributes.uv.array), 1)
  const face = new Mesh(new PlaneGeometry(1, 1, 6, 6))
  const src = face.geometry.attributes.position
  face.geometry.morphAttributes.position = [new Float32BufferAttribute(src.array.slice(), 3)]
  const skin = rebuild(face, 'head-rider/sculpt-rider', 1)
  assert.equal(skin.morphAttributes.position[0].count, skin.attributes.position.count)
  assert.ok(skin.attributes.position.count > src.count)
})
