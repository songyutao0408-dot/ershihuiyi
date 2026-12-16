import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { DETAIL, gardenViews } from '../src/layout.js'
import { anchors } from '../stage2/source.js'
import { detailYard } from '../stage2/scene.js'
import { veins } from '../stage2/veins.js'

const file = (name) => readFileSync(new URL('../stage2/' + name, import.meta.url))
test('15 个近景都有有效的相机和目标，取景距离在控制器范围内', () => {
  assert.equal(Object.keys(gardenViews).length, 15)
  for (const id in gardenViews) {
    const shot = DETAIL.views[id]
    assert.ok(shot.closeUp && shot.site && shot.fov >= 35)
    assert.ok(new Vector3(...shot.position).distanceTo(new Vector3(...shot.target)) > 0.14)
  }
})
test('共享纹理及几何文件可以解压，叶脉与实时生成逐字节一致', () => {
  assert.ok(Buffer.from(veins()).equals(gunzipSync(file('veins.gz'))))
  const bytes = gunzipSync(file('finish.glb.gz'))
  assert.equal(bytes.toString('ascii', 0, 4), 'glTF')
  assert.equal(bytes.readUInt32LE(8), bytes.length)
  const gltf = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)))
  assert.deepEqual(
    gltf.nodes.filter((o) => o.mesh !== undefined).map((o) => o.name).sort(),
    Object.keys(JSON.parse(file('parts.json'))).sort(),
  )
})
test('近景几何边界、姿态和导出一致，摘果与打枣不留重影，摇杆和秋千附件跟随支点', () => {
  const root = anchors(),
    get = (n) => root.getObjectByName(n)
  const dateMesh = get('jujube-fruits').geometry
  const spines = ['gourds', 'pods'].map((n) => get(n).userData.spines.length)
  const fruit = get('pomegranate')
    .getObjectByName('canopy')
    .children.filter((o) => o.getObjectByName('rind'))
  const swing = get('swing-pivot'),
    handle = get('pump-handle')
  detailYard(root)
  const parts = JSON.parse(file('parts.json'))
  let total = 0
  root.traverse((o) => {
    if (!o.name.startsWith('autumn_')) return
    total++
    const info = parts[o.name],
      g = o.geometry
    assert.equal(info.triangles, g.index.count / 3)
    for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite), o.name)
    assert.ok(g.index.array.every((i) => i < g.attributes.position.count))
    const world = g.clone().applyMatrix4(o.matrixWorld)
    world.computeBoundingBox()
    for (const corner of ['min', 'max'])
      assert.ok(world.boundingBox[corner].distanceTo(new Vector3(...info[corner])) < 0.0001, o.name)
    world.dispose()
  })
  assert.equal(total, 67)
  assert.ok(spines[0] > 20 && spines[1] > 60)
  assert.equal(fruit.length, 28)
  assert.equal(fruit.filter((o) => o.name === 'split-pomegranate').length, 4)
  for (const [i, group] of fruit.entries()) {
    assert.equal(get('autumn_rind' + i).parent, group)
    if (i < 4) assert.equal(get('autumn_arils' + i).parent, group)
  }
  const { centers, offsets } = get('dates').userData
  assert.equal(centers.length, 260)
  assert.equal(dateMesh, get('autumn_dates').geometry)
  const end = offsets[2],
    indices = dateMesh.index.array
  const tail = indices.slice(end)
  indices.fill(0, offsets[1], end)
  assert.deepEqual(indices.slice(end), tail)
  assert.equal(get('autumn_hemp').parent, swing)
  assert.equal(get('autumn_grip').parent, handle)
  assert.equal(get('bucket-water').parent, get('zinc-bucket'))
  assert.equal(get('zinc-bucket').children.filter((o) => o.name === 'ripple').length, 3)
  for (const [obj, driver] of [
    [get('autumn_hemp'), swing],
    [get('autumn_grip'), handle],
  ]) {
    const start = obj.localToWorld(new Vector3(0.74, -0.65, 0.1))
    driver.rotation.z += 0.21
    assert.ok(start.distanceTo(obj.localToWorld(new Vector3(0.74, -0.65, 0.1))) > 0.1)
  }
})
