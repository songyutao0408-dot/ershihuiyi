import { stitch } from './stitch.js'
import { Group, Vector3 } from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { portrait, roles } from './family.js'
window.bake = async () => {
  const root = new Group()
  for (const [i, id] of roles.entries()) {
    const head = new Group()
    stitch(root, id)
    const pose = portrait(head, id)
    pose(
      new Vector3(
        ...[
          [-1.42, 2.62, 0],
          [0, -0.34, 0],
          [1, 1.9, 0],
          [0, 1.9, 0],
          [0, 1.9, 0],
        ][i],
      ),
      [0.18, 0.54, 0.25, 0.08, 0.04][i],
    )
    for (const mesh of [...head.children]) {
      // Bake gaze into the UVs. Bake the relaxed expression in local space.
      const g = mesh.geometry,
        uv = g.attributes.uv,
        m = mesh.material
      if (m.map) {
        const { x, y } = m.map.offset
        for (let j = 0; j < uv.count; j++) uv.setXY(j, uv.getX(j) + x, uv.getY(j) + y)
        m.map.offset.set(0, 0)
      }
      if (g.morphAttributes.position) {
        const p = g.attributes.position
        for (let j = 0; j < p.count; j++) {
          const v = mesh.getVertexPosition(j, new Vector3())
          p.setXYZ(j, v.x, v.y, v.z)
        }
        g.morphAttributes = {}
        mesh.morphTargetInfluences = undefined
        g.computeVertexNormals()
      }
      root.add(mesh)
    }
  }
  const glb = await new GLTFExporter().parseAsync(root, { binary: true })
  for (let i = 0; i < glb.byteLength; i += 480000) {
    const a = new Uint8Array(glb.slice(i, i + 480000))
    let s = ''
    for (let j = 0; j < a.length; j += 8192) s += String.fromCharCode(...a.subarray(j, j + 8192))
    await save(btoa(s))
  }
}
