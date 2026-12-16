import { writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { Group, Box3 } from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { source } from './source.js'
import { animals, retired, wallRise } from './scene.js'
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend({ target: this })
  }
}
const root = animals(source().root)
const objects = new Group(),
  summary = {}
root.traverse((m) => {
  if (!m.isMesh || !m.name.startsWith('fauna_')) return
  const g = m.geometry
  for (const a of Object.values(g.attributes)) if (!a.array.every(Number.isFinite)) throw Error(m.name)
  if (summary[m.name]) throw Error('duplicate ' + m.name)
  const host = m.parent.name,
    idx = root.getObjectsByProperty('name', host).indexOf(m.parent)
  g.computeBoundingBox()
  const box = g.boundingBox.clone().applyMatrix4(m.matrixWorld)
  summary[m.name] = {
    host: host + (idx ? '.' + String(idx).padStart(3, '0') : ''),
    triangles: g.index.count / 3,
    min: box.min.toArray(),
    max: box.max.toArray(),
  }
  objects.add(m.clone(false))
})
const glb = await new GLTFExporter().parseAsync(objects, { binary: true })
writeFileSync('stage4/finish.glb.gz', gzipSync(new Uint8Array(glb), { level: 6 }))
writeFileSync('stage4/parts.json', JSON.stringify(summary, null, 2))
writeFileSync('stage4/base.json', JSON.stringify({ retired, wallRise }, null, 2))
console.log(Object.keys(summary).length, glb.byteLength)
