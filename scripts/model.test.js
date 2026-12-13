import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3 } from 'three'
import { model } from '../src/yard/model.js'
import { TREES, NORTH_HOUSE, KITCHEN, WEST_ROOM, EARTH_WALLS, GATE } from '../src/layout.js'
const root = model()
root.updateMatrixWorld()
const boxes = []
root.traverse((o) => {
  if (o.isMesh && o.userData.solid) boxes.push(new Box3().setFromObject(o))
})
const blocked = (x, y, z) => boxes.some((box) => box.containsPoint(new Vector3(x, y, z)))
const close = (a, b) => assert.ok(Math.abs(a - b) < 0.00001, a + ' != ' + b)
test('房间净空和锚点均从西北墙内地坪起算', () => {
  for (const [id, origin, size] of [
    ['west', [-7.26, 0.45, -8.76], [8.64, 2.9, 4.52]],
    ['east', [1.62, 0.45, -8.76], [5.64, 2.9, 4.52]],
    ['kitchen', [-7.26, 0.05, -1.76], [2.52, 2.1, 4.52]],
  ]) {
    const anchor = root.getObjectByName('interior-anchor-' + id)
    anchor
      .getWorldPosition(new Vector3())
      .toArray()
      .forEach((v, i) => close(v, origin[i]))
    const { w, h, d } = anchor.userData.size
    ;[w, h, d].forEach((v, i) => close(v, size[i]))
    const [x, y, z] = origin
    assert.equal(blocked(x + 0.04, y + 0.04, z + 0.04), false)
    assert.equal(blocked(x + 0.04, y + h - 0.04, z + 0.04), false)
    assert.equal(blocked(x + 0.04, y + h + 0.04, z + 0.04), true)
  }
})
test('北屋、厨房和里屋门洞全厚贯通，两侧及门顶有墙', () => {
  const inner = WEST_ROOM.innerDoor
  const doors = [
    ...NORTH_HOUSE.rooms.map((r) => [r.door.x, -4.12, 0.45, r.door, false]),
    [-4.62, KITCHEN.door.z, 0.05, KITCHEN.door, true],
    [-1.5, WEST_ROOM.origin.z + inner.z, 0.45, inner, true],
  ]
  for (const [x, z, floor, { width, height }, side] of doors) {
    const testPoint = (u, y, d) => blocked(x + (side ? d : u), floor + y, z + (side ? u : d))
    for (const d of [-0.14, 0, 0.14]) {
      for (const u of [-width / 2 + 0.01, 0, width / 2 - 0.01]) {
        for (const y of [0.02, height / 2, height - 0.01]) assert.equal(testPoint(u, y, d), false)
      }
    }
    for (const side of [-1, 1]) assert.ok(testPoint(side * (width / 2 + 0.01), 0.5, 0))
    assert.ok(testPoint(0, height + 0.01, 0))
  }
  for (let z = -8.7; z < -4.24; z += 0.05) assert.ok(blocked(1.5, 1.65, z))
})
test('门前三级台阶连接两屋，厨房与北屋之间留空', () => {
  for (const x of [-3.75, 0, 3.75]) {
    for (const [z, y] of [
      [-3.85, 0.45],
      [-3.55, 0.3],
      [-3.25, 0.15],
    ]) {
      assert.ok(blocked(x, y - 0.01, z))
      assert.ok(!blocked(x, y + 0.01, z))
    }
  }
  for (let z = -3.99; z < -2; z += 0.04) assert.ok(!blocked(-6, 1, z))
  for (const wall of EARTH_WALLS)
    assert.ok(wall.rect.x0 > GATE.x || wall.rect.z1 <= GATE.z0 || wall.rect.z0 >= GATE.z1)
})
test('院内四棵树的实际高度、冠幅和中心位置', () => {
  for (const t of TREES) {
    const obj = root.getObjectByName(t.id)
    const size = new Box3().setFromObject(obj.getObjectByName('canopy')).getSize(new Vector3())
    close(size.x, 2 * t.crown)
    close(size.z, 2 * t.crown)
    close(new Box3().setFromObject(obj).max.y, t.height)
    close(obj.children[0].position.x, t.x)
    close(obj.children[0].position.z, t.z)
  }
})
