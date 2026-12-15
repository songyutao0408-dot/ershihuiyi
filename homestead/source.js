import { village } from '../src/lighting/village.js'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { characters } from '../src/characters/index.js'
import { model } from '../src/yard/model.js'
import { architecture } from '../src/buildings/architecture.js'
import { shadeContacts } from '../src/core/contact.js'
import { yardDetails } from '../src/yard/details.js'
import { kitchenInterior } from '../src/interiors/kitchen.js'
import { eastRoom } from '../src/interiors/east.js'
import { westRoom } from '../src/interiors/west.js'
import * as data from '../src/layout.js'
import { prepare } from './surfaces.js'
async function send(bytes) {
  for (let k = 0; k < bytes.length; k += 1024 * 768) {
    let str = ''
    for (let i = k; i < Math.min(bytes.length, k + 1024 * 768); i += 8192)
      str += String.fromCharCode(...bytes.subarray(i, i + 8192))
    await save(btoa(str))
  }
}
window.collect = async function (family, bases) {
  const root = model(),
    noop = () => {}
  shadeContacts(root)
  const tools = architecture(root)
  yardDetails(root, tools)
  kitchenInterior(root, tools, noop)
  eastRoom(root, tools)
  westRoom(root, tools, {}, noop)
  if (family) characters(root, tools)
  if (bases) {
    const data = {}
    for (const role of ['father', 'mother', 'girl', 'rider', 'pusher']) {
      const face = root.getObjectByName('head-' + role).children[0],
        cloth = root.getObjectByName('torso-' + role).children[0]
      for (const [k, obj] of [
        ['skin', face],
        ['yarn', cloth],
      ]) {
        data[k + '-' + role] = {
          p: [...obj.geometry.attributes.position.array],
          uv: [...obj.geometry.attributes.uv.array],
          s: obj.scale.toArray(),
          i: [...obj.geometry.index.array],
        }
      }
    }
    return JSON.stringify(data)
  }
  await Promise.all([...document.images].map((i) => i.decode()))
  await new Promise((r) => setTimeout(r, 800))
  village(root, root).name = 'fields'
  prepare(root, true)
  let stats = {},
    details = {},
    oldMaps = new Set(),
    materials = new Set()
  root.updateMatrixWorld()
  root.traverse((o) => {
    if (!o.isMesh) return
    let par = o
    while (par.parent !== root) par = par.parent
    const name = par.name
    const g = o.geometry
    stats[name] ??= [0, 0]
    stats[name][0]++
    stats[name][1] += (g.index || g.attributes.position).count / 3
    if (!g.attributes.position.count) o.visible = false
    for (const m of [o.material].flat()) {
      if (!m || materials.has(m)) continue
      materials.add(m)
      details[m.name] = (details[m.name] || 0) + 1
      if (m.map) oldMaps.add(m.map)
      if (m.name.startsWith('scan_')) m.map = null
      m.bumpMap = m.normalMap = m.roughnessMap = null
      if (m.map?.image?.width === 0) m.map = null
    }
    o.userData = {}
  })
  console.log(JSON.stringify([stats, details, oldMaps.size, materials.size]))
  const x = new GLTFExporter()
  const buf = await x.parseAsync(root, { binary: true, maxTextureSize: 1024, onlyVisible: true })
  console.log('glb', buf.byteLength)
  await send(new Uint8Array(buf))
  return JSON.stringify(data)
}
