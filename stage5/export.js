import { shoulder } from './neck.js'
import { stitch } from './stitch.js'
import { Group, Vector3 } from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { portrait, roles } from './family.js'
window.bake = async () => {
  const root = new Group()
  for (const [i, id] of roles.entries()) {
    const head = new Group()
    // The new skin reaches the torso. Match the pose in animals.blend before baking.
    head.quaternion
      .fromArray(
        {
          father: [0.19258107, -0.41178489, 0.04447404, 0.88958853],
          rider: [-0.01730731, -0.16633525, 0.02590966, 0.98557687],
          pusher: [-0.01723544, -0.05800103, -0.02884918, 0.99775076],
          mother: [-0.00880896, -0.0662322, 0.02790006, 0.99737519],
          girl: [0.10291029, -0.11278338, -0.00089519, 0.98827559],
        }[id],
      )
      .normalize()
    const child = id === 'rider' || id === 'pusher'
    head.position.set(
      0,
      shoulder(id) + (id === 'father' ? 0.158 : child ? 0.119 : 0.145),
      id === 'father' ? 0.038 : child ? 0.013 : 0.024,
    )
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
