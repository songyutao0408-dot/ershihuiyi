import { weave } from './cloth.js'
import { writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { layers } from './scene.js'

globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend({ target: this })
  }
}
const objects = layers()
const summary = {}
for (const m of objects.children) {
  const g = m.geometry
  for (const a of Object.values(g.attributes)) if (!a.array.every(Number.isFinite)) throw Error(m.name)
  g.computeBoundingBox()
  summary[m.name] = {
    texture: m.material.userData.scan,
    host: m.userData.host,
    cloth: m.userData.cloth,
    triangles: g.index.count / 3,
    min: g.boundingBox.min.toArray(),
    max: g.boundingBox.max.toArray(),
  }
}
const buffer = await new GLTFExporter().parseAsync(objects, { binary: true })
writeFileSync('stage3/finish.glb.gz', gzipSync(new Uint8Array(buffer), { level: 6 }))
writeFileSync('stage3/parts.json', JSON.stringify(summary, null, 2))
console.log(Object.keys(summary).length, buffer.byteLength)
writeFileSync('stage3/cloth.gz', gzipSync(weave()))
