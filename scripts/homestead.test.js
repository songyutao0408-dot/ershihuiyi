import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { tailor } from '../homestead/family.js'
import { kit } from '../src/textures/finish.js'
import { model } from '../src/yard/model.js'
import { penDetails } from '../src/buildings/pigpen.js'
import { joinery } from '../src/buildings/joinery.js'
import { stove } from '../src/buildings/stove.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { characters } from '../src/characters/index.js'
import { withoutPainting } from './canvas-stub.js'

test('两档场景保留同名的分区、屋顶、剖切面和七类材质', () => {
  const load = (path) => readFileSync(new URL('../homestead/' + path, import.meta.url))
  const sets = ['flow', 'detail'].map((mode) => {
    const bin = load('assets/' + mode + '.glb')
    const metadata = JSON.parse(load('stats/' + mode + '.json'))
    assert.equal(bin.readUInt32LE(8), bin.length)
    assert.equal(bin.length, metadata.bytes)
    const gltf = JSON.parse(bin.subarray(20, 20 + bin.readUInt32LE(12)))
    const names = gltf.scenes[gltf.scene ?? 0].nodes.map((index) => gltf.nodes[index].name)
    assert.equal(new Set(names).size, 29)
    assert.ok(names.includes('north_roof'))
    assert.equal(names.filter((n) => /^kitchen_[es]_/.test(n)).length, 4)
    assert.ok(gltf.extensionsRequired.includes('EXT_meshopt_compression'))
    assert.deepEqual(gltf.materials.map((m) => m.name).sort(), [
      'bark',
      'fired',
      'green',
      'lime',
      'loess',
      'oil',
      'oxide',
    ])
    for (const m of gltf.materials) {
      const pbr = m.pbrMetallicRoughness
      // The grass blades use vertex colour. Painted metal keeps its own metallic factor.
      if (m.name === 'green') assert.equal(pbr.baseColorTexture, undefined)
      else {
        assert.ok(m.normalTexture && m.occlusionTexture && pbr.baseColorTexture)
        if (m.name === 'oxide') assert.ok(Math.abs(pbr.roughnessFactor - 0.49) < 0.001)
        else assert.ok(pbr.metallicRoughnessTexture)
      }
    }
    return names.sort()
  })
  assert.deepEqual(...sets)
})
test('五人的头部和衣服匹配 Blender 顶点顺序，表情位移保持不变', () => {
  const root = model(),
    tools = kit({})
  withoutPainting(() => {
    penDetails(root, tools)
    joinery(root, tools)
    stove(root, tools)
    kitchenInterior(root, tools, () => {})
    characters(root, tools)
    const pairs = ['father', 'mother', 'girl', 'rider', 'pusher'].flatMap((role) =>
      ['head-', 'torso-'].map((part) => {
        const mesh = root.getObjectByName(part + role).children[0]
        return [mesh.geometry, mesh.geometry.clone()]
      }),
    )
    tailor(root, false)
    for (const [g, base] of pairs) {
      const delta = g.attributes.position.array.map(
        (value, i) => value - base.attributes.position.array[i],
      )
      assert.ok(delta.some((x) => Math.abs(x) > 0.00001))
      assert.ok(delta.every(Number.isFinite))
      assert.ok(g.attributes.normal.array.every(Number.isFinite))
      g.morphAttributes.position?.forEach((target, id) => {
        const ref = base.morphAttributes.position[id].array
        assert.ok(target.array.every((x, i) => Math.abs(x - ref[i] - delta[i]) < 1e-6))
      })
    }
  })
})
