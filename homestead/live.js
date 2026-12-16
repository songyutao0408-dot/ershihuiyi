import {family} from '../stage5/family.js'
import { animals } from '../stage4/scene.js'
import { dressRooms } from '../stage3/scene.js'
import { detailYard } from '../stage2/scene.js'
import { install } from '../stage1/scene.js'
import { weather } from '../stage1/age.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { RepeatWrapping } from 'three'
import small from './assets/flow.glb?url'
import large from './assets/detail.glb?url'
import { prepare } from './surfaces.js'

const decoder = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
function discard(scene, clones = []) {
  const maps = new Set(clones)
  for (const node of scene) {
    node.removeFromParent()
    node.traverse((o) => {
      if (!o.isMesh) return
      o.geometry.dispose()
      for (const m of Object.values(o.material)) if (m?.isTexture) maps.add(m)
      o.material.dispose()
    })
  }
  for (const t of maps) {
    t.dispose()
    t.source.data?.close?.()
  }
}
export function upgrade(root, renderer, invalidate) {
  const canvas = renderer.domElement
  let generation = 0,
    old = [],
    shared = [],
    start = true,
    requested
  async function update(profile) {
    if (profile === requested) return
    document.querySelector('.asset-retry')?.remove()
    requested = profile
    const job = ++generation
    const t = performance.now()
    const high = profile === 'high'
    const load = document.querySelector('#loading')
    try {
      const { scene } = await decoder.loadAsync(high ? large : small, (e) => {
        if (start && job === generation && e.total)
          load.firstChild.textContent = '正在载入院落　' + Math.floor((e.loaded * 100) / e.total) + '% '
      })
      const layers = [...scene.children]
      if (job !== generation) {
        discard(layers)
        return
      }
      weather(scene)
      const sources = {}
      scene.traverse((o) => {
        if (!o.isMesh) return
        const m = o.material
        if (!sources[m.name]) {
          sources[m.name] = m
          m.color.multiplyScalar({ fired: 2.44, lime: 1.53, oil: 1.54 }[m.name] || 1)
          if (m.name === 'green') m.emissive.setRGB(0.012, 0.017, 0.002)
          for (const tex of [m.map, m.normalMap, m.aoMap]) if (tex) tex.anisotropy = high ? 4 : 2
        }
        o.castShadow = o.receiveShadow = true
      })
      const targets = layers.map((o) => {
        const owner = o.name.split('_')[0]
        const dest = root.children.find((c) => c.name === owner)
        if (!dest) throw Error('场景分区未找到 ' + o.name)
        return dest
      })
      if (start) {
        load.firstChild.textContent = '正在绘制初秋的院子…'
        prepare(root)
        install(root)
        detailYard(root)
        dressRooms(root)
        animals(root)
        family(root)
        start = false
      }
      const flipped = new Map()
      function uv(t) {
        if (!t) return null
        if (!flipped.has(t)) {
          const clone = t.clone()
          clone.wrapS = clone.wrapT = RepeatWrapping
          clone.repeat.y = -1
          clone.offset.y = 1
          clone.needsUpdate = true
          flipped.set(t, clone)
        }
        return flipped.get(t)
      }
      const materials = new Set()
      root.traverse((o) => {
        if (o.isMesh)
          for (const m of [o.material, o.userData.accent, o.userData.original].flat())
            if (m?.userData.scan) materials.add(m)
      })
      for (const m of materials) {
        const from = sources[m.userData.scan]
        if (!m.userData.keep) m.map = uv(from.map)
        m.normalMap = uv(from.normalMap)
        m.normalScale.setScalar(m.userData.keep ? 0.26 : 0.65)
        m.roughnessMap = uv(from.roughnessMap)
        m.aoMap = uv(from.aoMap)
        m.aoMapIntensity = 0.45
        m.needsUpdate = true
      }
      discard(old, shared)
      old = layers
      shared = [...flipped.values()]
      root.updateMatrixWorld(true)
      layers.forEach((o, i) => {
        const dest = targets[i]
        if (o.name === 'north_roof') dest.getObjectByName('roof').add(o)
        else if (dest.name === 'ground') dest.attach(o)
        else dest.add(o)
        if (/^kitchen_[es]_/.test(o.name)) {
          o.userData.cutaway = true
          o.visible = dest.getObjectByName('outside').visible
        }
      })
      renderer.shadowMap.needsUpdate = true
      canvas.dataset.bundle = profile
      canvas.dataset.layers = layers.length
      canvas.dataset.buildMs = Math.round(performance.now() - t)
      invalidate()
    } catch (e) {
      if (job !== generation) return
      console.error(e)
      requested = null
      canvas.dataset.bundle = 'failed'
      const alert = document.createElement('button')
      alert.className = 'asset-retry'
      alert.textContent = '写实模型加载失败，点此重试'
      alert.onclick = () => {
        alert.remove()
        update(profile)
      }
      document.body.append(alert)
      invalidate()
    }
  }
  return update
}
