import { eastRoom } from '../src/interiors/east.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gunzipSync } from 'node:zlib'
import { readFileSync } from 'node:fs'
import { Vector3, PerspectiveCamera } from 'three'
import { characters } from '../src/characters/index.js'
import { kit } from '../src/textures/finish.js'
import { model } from '../src/yard/model.js'
import { penDetails } from '../src/buildings/pigpen.js'
import { joinery } from '../src/buildings/joinery.js'
import { stove } from '../src/buildings/stove.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { withoutPainting } from './canvas-stub.js'
import { family, roles } from '../stage5/family.js'
import { tracking } from '../stage4/follow.js'
import { familyViews, DETAIL, SWING } from '../src/layout.js'
const root = model(),
  tools = kit({})
const get = (name) => root.getObjectByName(name)
const pos = (name) => get(name).getWorldPosition(new Vector3())
const cast = withoutPainting(() => {
  penDetails(root, tools)
  joinery(root, tools)
  eastRoom(root, tools)
  stove(root, tools)
  kitchenInterior(root, tools, () => {})
  const cast = characters(root, tools)
  family(root)
  family(root)
  return cast
})
test('五个新头部、眼球和领口与静帧导出一一对应，没有重复部件', () => {
  const src = gunzipSync(readFileSync(new URL('../stage5/finish.glb.gz', import.meta.url)))
  const gltf = JSON.parse(src.toString('utf8', 20, 20 + src.readUInt32LE(12)))
  const parts = gltf.nodes.filter((o) => o.mesh !== undefined)
  assert.equal(parts.length, 25)
  for (const { name, mesh } of parts) {
    const [m, ...rest] = root.getObjectsByProperty('name', name)
    assert.ok(m.isMesh && !rest.length, name)
    const g = m.geometry
    assert.equal(
      gltf.accessors[gltf.meshes[mesh].primitives[0].attributes.POSITION].count,
      g.attributes.position.count,
    )
    for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite))
    assert.ok(g.index.array.every((i) => i < g.attributes.position.count))
  }
  for (const role of roles) {
    const head = get('head-' + role)
    assert.equal(head.children.length, 4)
    assert.equal(head.children[0], get('kin_skin_' + role))
    assert.equal(get('kin_seam_' + role).parent, get('torso-' + role))
  }
})
test('五人的眨眼有完整闭合帧，眼神随动作移动，静止模式复位', () => {
  const max = roles.map(() => 0),
    offsets = roles.map(() => new Set())
  for (let step = 0; step < 350; step++) {
    cast.update(step / 50, false)
    roles.forEach((id, i) => {
      const [face, eye] = get('head-' + id).children
      const amount = face.morphTargetInfluences[1]
      max[i] = Math.max(max[i], amount)
      offsets[i].add(eye.material.map.offset.x)
      assert.equal(eye.visible, amount < 0.98)
    })
  }
  cast.update(8, true)
  roles.forEach((id, i) => {
    assert.ok(max[i] > 0.99, id)
    assert.ok(offsets[i].size > 5, id)
    assert.equal(get('kin_skin_' + id).morphTargetInfluences[1], 0)
  })
})
test('父亲微笑时手掌仍然搭在大黄头顶，弟弟握绳，两人随秋千交替回应', () => {
  cast.update(10, true)
  const smile = (id) => get('kin_skin_' + id).morphTargetInfluences[0]
  const before = smile('father')
  cast.pet(11)
  cast.update(11.48, true)
  assert.ok(smile('father') > before + 0.6)
  assert.ok(
    pos('hand-father-right').distanceTo(get('dog-head').localToWorld(new Vector3(0, 0.121, 0.006))) <
      1e-6,
  )
  const pivot = get('swing-pivot')
  for (const a of [-0.29, 0.29]) {
    pivot.rotation.x = a
    cast.update(15, true)
    assert.ok((smile('rider') - smile('pusher')) * a > 0)
    for (const side of ['left', 'right']) {
      const hand = pivot.worldToLocal(pos('hand-rider-' + side))
      assert.ok(Math.abs(Math.abs(hand.x) - SWING.ropeGap / 2) < 1e-6)
    }
  }
  pivot.rotation.x = 0
  cast.update(16, true)
})
test('十二个家庭机位，兄弟特写跟着秋千移动，离开时恢复手动控制', () => {
  const tracker = tracking(root)
  assert.equal(Object.keys(familyViews).length, 12)
  for (const [key, shot] of Object.entries(familyViews)) {
    assert.ok(DETAIL.views[key].people)
    const camera = new PerspectiveCamera(),
      target = new Vector3(...shot.target)
    camera.position.fromArray(shot.position)
    tracker.enter(key)
    tracker.update(camera, target)
    const start = camera.position.clone(),
      d = start.distanceTo(target)
    get('swing-pivot').rotation.x = -0.24
    cast.update(19, true)
    tracker.update(camera, target)
    assert.ok(Math.abs(camera.position.distanceTo(target) - d) < 1e-6)
    assert.equal(start.distanceTo(camera.position) > 0.001, ['85-rider', '86-pusher'].includes(key), key)
    get('swing-pivot').rotation.x = 0
    cast.update(19, true)
  }
})

import { shoulder } from '../stage5/neck.js'
import profiles from '../stage5/profiles.json' with { type: 'json' }
import { neckViews } from '../src/layout.js'

test('五人头颈共用一张皮肤，唯一开口留在衣领内，低头、摸狗和荡秋千时领口不滑动', () => {
  for (const key of Object.keys(neckViews)) assert.ok(DETAIL.views[key].people)
  const collars = roles.map((id) => {
    const face = get('kin_skin_' + id),
      head = face.parent,
      g = face.geometry
    assert.ok(!head.parent.children.some((o) => o.userData.oldThroat))
    const count = g.attributes.position.count,
      edges = new Set()
    const index = g.index.array
    for (let i = 0; i < index.length; i += 3) {
      for (let j = 0; j < 3; j++) {
        const a = index[i + j],
          b = index[i + ((j + 1) % 3)]
        assert.ok(!edges.has(a * count + b), id + ' 同向重边')
        edges.add(a * count + b)
      }
    }
    const rim = new Map()
    for (const edge of edges) {
      const a = Math.floor(edge / count),
        b = edge % count
      if (!edges.has(b * count + a)) rim.set(a, b)
    }
    assert.equal(rim.size, profiles.rim.length, id)
    const first = rim.keys().next().value
    let k = first
    const anchor = new Map()
    head.updateMatrix()
    do {
      assert.ok(rim.has(k) && !anchor.has(k))
      const point = face.getVertexPosition(k, new Vector3()).applyMatrix4(head.matrix)
      assert.ok(Math.abs(point.y - shoulder(id) + 0.012) < 1e-6, id)
      anchor.set(k, point)
      k = rim.get(k)
    } while (k !== first)
    assert.equal(anchor.size, rim.size, id)
    return { id, head, face, anchor }
  })
  cast.pet(21)
  for (const time of [21, 21.26, 21.48, 22.1, 25]) {
    get('swing-pivot').rotation.x = 0.29 * Math.sin(time * 3)
    cast.update(time, false)
    for (const { id, head, face, anchor } of collars) {
      head.updateMatrix()
      for (const [k, point] of anchor) {
        const moved = face.getVertexPosition(k, new Vector3()).applyMatrix4(head.matrix)
        assert.ok(point.distanceTo(moved) < 1e-6, id)
      }
      for (const k of profiles.rim) {
        const n = new Vector3().fromBufferAttribute(face.geometry.attributes.normal, k)
        assert.ok(Math.abs(n.length() - 1) < 1e-5, id)
      }
    }
  }
  get('swing-pivot').rotation.x = 0
  cast.update(26, true)
})

test('五人分开绘制皮肤、发丝、起伏和分区粗糙度，父亲沿用精修规格', () => {
  const textures = new Set()
  for (const id of roles) {
    const skin = get('kin_skin_' + id).material
    const hair = get('kin_hair_' + id).material
    const dad = id === 'father'
    for (const map of [skin.map, skin.bumpMap, skin.roughnessMap, hair.map]) {
      assert.ok(map.isTexture)
      assert.ok(!textures.has(map))
      textures.add(map)
    }
    assert.equal(skin.bumpMap.image.width, dad ? 1024 : 512)
    assert.equal(skin.roughnessMap.image.width, dad ? 512 : 384)
    assert.equal(hair.map.image.width, dad ? 1536 : 768)
    assert.equal(skin.roughnessMap.colorSpace, '')
    assert.equal(skin.bumpMap.colorSpace, '')
    assert.equal(hair.map.colorSpace, 'srgb')
    const shader = { fragmentShader: '#include <lights_physical_pars_fragment>' }
    skin.onBeforeCompile(shader)
    assert.match(shader.fragmentShader, /vec3 wrap =/)
    assert.match(shader.fragmentShader, /reflectedLight.directDiffuse \+= directLight.color/)
  }
})
