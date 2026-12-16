import { veins } from './veins.js'
import { writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { Group } from 'three'
import { anchors } from './source.js'
import { detailYard } from './scene.js'

globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend({ target: this })
  }
}
const root = detailYard(anchors())
const objects = new Group()
root.traverse((m) => {
  if (!m.isMesh || !m.name.startsWith('autumn_')) return
  const mesh = m.clone(false)
  mesh.geometry.applyMatrix4(m.matrixWorld)
  mesh.position.set(0, 0, 0)
  mesh.rotation.set(0, 0, 0)
  mesh.scale.set(1, 1, 1)
  objects.add(mesh)
})
const summary = {}
for (const m of objects.children) {
  const g = m.geometry
  for (const a of Object.values(g.attributes)) if (!a.array.every(Number.isFinite)) throw Error(m.name)
  g.computeBoundingBox()
  summary[m.name] = {
    texture: m.material.userData.scan,
    triangles: g.index.count / 3,
    min: g.boundingBox.min.toArray(),
    max: g.boundingBox.max.toArray(),
  }
}
const buffer = await new GLTFExporter().parseAsync(objects, { binary: true })
writeFileSync('stage2/finish.glb.gz', gzipSync(new Uint8Array(buffer), { level: 6 }))
writeFileSync('stage2/parts.json', JSON.stringify(summary, null, 2))
console.log(Object.keys(summary).length, buffer.byteLength)
writeFileSync('stage2/veins.gz', gzipSync(veins()))
