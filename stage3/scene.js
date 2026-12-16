import { Group } from 'three'
import { hearth } from './hearth.js'
import { pantry } from './pantry.js'
import { outer } from './outer.js'
import { bedding } from './bedding.js'
import { storage } from './storage.js'
import { twill } from './cloth.js'
export function layers() {
  const g = new Group()
  hearth(g)
  pantry(g)
  outer(g)
  bedding(g)
  storage(g)
  return g
}
export function dressRooms(root) {
  root.updateMatrixWorld(true)
  const retired = []
  root.traverse((o) => {
    if (!o.isMesh) return
    const p = o.parent.name
    if (
      p === 'log' ||
      p === 'folded-quilt' ||
      (['wood-kang', 'inner-kang'].includes(p) &&
        Math.abs(o.position.z - 0.44) < 0.001 &&
        o.position.y > 0.6) ||
      (['wood-kang', 'inner-kang'].includes(p) &&
        Math.abs(o.position.z - 0.84) < 0.001 &&
        o.position.y > 0.6)
    )
      retired.push(o)
  })
  if (retired.length !== 78) throw Error('室内物件清单变化 ' + retired.length)
  for (const o of retired) o.removeFromParent()
  for (const m of [...layers().children]) {
    if (m.userData.cloth) m.material.map = twill()
    const host = root.getObjectByName(m.userData.host)
    if (!host) throw Error(m.userData.host)
    host.attach(m)
  }
  root.updateMatrixWorld(true)
  return root
}
