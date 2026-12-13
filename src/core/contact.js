import { Box3, BoxGeometry, BufferAttribute, Vector3 } from 'three'

// Approximate contact darkening for the static study model. A wall coplanar
// with a sample must not cast a seam across it. Ignore removable lids.
export function shadeContacts(root) {
  root.updateMatrixWorld()
  const surfaces = [],
    obstacles = []
  root.traverse((mesh) => {
    if (!mesh.isMesh || mesh.geometry.type !== 'BoxGeometry') return
    const box = new Box3().setFromObject(mesh)
    let owner = mesh,
      removable = false
    while (owner.parent !== root) {
      if (owner.userData.layer) removable = true
      owner = owner.parent
    }
    const item = { box, mesh, owner }
    surfaces.push(item)
    if (!removable && !mesh.userData.lintel && mesh.rotation.y === 0) obstacles.push(item)
  })
  const p = new Vector3(),
    n = new Vector3()
  for (const { mesh, box, owner } of surfaces) {
    const region = box.clone().expandByScalar(0.6)
    const indoor = ['north', 'kitchen'].includes(owner.name)
    const near = obstacles.filter(
      (o) => o.mesh !== mesh && (!indoor || o.owner === owner) && region.intersectsBox(o.box),
    )
    if (!near.length) continue
    const segments = mesh.scale.toArray().map((s) => Math.ceil(s / 0.1))
    const geometry = new BoxGeometry(1, 1, 1, ...segments)
    const { position, normal } = geometry.attributes
    const colors = new Float32Array(position.count * 3)
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld)
      n.fromBufferAttribute(normal, i).transformDirection(mesh.matrixWorld)
      let intensity = 1
      for (const {
        box: { min, max },
      } of near) {
        // Only geometry extending in front of the face can occlude it.
        const reach = Math.max(
          (max.x - p.x) * n.x,
          (min.x - p.x) * n.x,
          (max.y - p.y) * n.y,
          (min.y - p.y) * n.y,
          (max.z - p.z) * n.z,
          (min.z - p.z) * n.z,
        )
        if (reach < 0.005) continue
        const dx = Math.max(0, min.x - p.x, p.x - max.x),
          dy = Math.max(0, min.y - p.y, p.y - max.y),
          dz = Math.max(0, min.z - p.z, p.z - max.z)
        const d2 = dx * dx + dy * dy + dz * dz
        if (d2 < 0.36)
          intensity = Math.min(intensity, 1 - 0.41 * Math.min(1, reach / 0.2) * Math.exp(-6 * Math.sqrt(d2)))
      }
      colors.fill(intensity, i * 3, i * 3 + 3)
    }
    geometry.setAttribute('color', new BufferAttribute(colors, 3))
    mesh.geometry = geometry
    mesh.material.vertexColors = true
  }
}
