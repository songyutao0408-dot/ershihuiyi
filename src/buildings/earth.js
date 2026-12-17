import { BufferGeometry, Float32BufferAttribute, DoubleSide, MeshStandardMaterial, Color } from 'three'
import { EARTH_WALLS } from '../layout.js'
import { random } from '../textures/paint.js'

// Sparse dry grass along the weathered crest, batched per wall section.
export function wallEdges(root, { part }) {
  const rand = random(118)
  for (const { id, height, rect: r } of EARTH_WALLS) {
    const vertices = [],
      colors = []
    const len = Math.max(r.z1 - r.z0, r.x1 - r.x0)
    for (let i = 0; i < len * 12; i++) {
      const x = r.x0 + (r.x1 - r.x0) * rand(),
        z = r.z0 + (r.z1 - r.z0) * rand()
      for (let j = 0; j < 11; j++) {
        const dx = x + 0.08 * rand() - 0.04,
          dz = z + 0.08 * rand() - 0.04
        const col = new Color([0xa49a50, 0x6b7139, 0x8b7336, 0x62602e][j % 4])
        vertices.push(
          dx - 0.008,
          height,
          dz,
          dx + 0.008,
          height,
          dz + 0.008,
          dx + rand() * 0.14 - 0.07,
          height + 0.026 + rand() ** 1.4 * 0.178,
          dz + rand() * 0.12 - 0.06,
        )
        for (const value of [0.45, 0.5, 1]) colors.push(col.r * value, col.g * value, col.b * value)
      }
    }
    const grass = new BufferGeometry()
    grass.setAttribute('position', new Float32BufferAttribute(vertices, 3))
    grass.setAttribute('color', new Float32BufferAttribute(colors, 3))
    grass.computeVertexNormals()
    part(
      root.getObjectByName('wall-' + id),
      grass,
      new MeshStandardMaterial({ side: DoubleSide, vertexColors: true }),
      0,
      0,
      0,
    )
  }
}
