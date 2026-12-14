import { patina } from './patina.js'
import {
  MeshStandardMaterial,
  Vector3,
  BoxGeometry,
  Mesh,
  CylinderGeometry,
  TorusGeometry,
  PlaneGeometry,
  DoubleSide,
} from 'three'
import { NORTH_HOUSE as N, KITCHEN as K, DETAIL as D } from '../layout.js'
import { group } from '../core/blocks.js'
import { texture } from './paint.js'

const cube = new BoxGeometry()
export function kit(lib) {
  const materials = new Map()
  function paint(key, tint = 0xffffff, ao = false) {
    const id = key + '-' + tint + '-' + ao
    if (materials.has(id)) return materials.get(id)
    const { w, h, ...p } = lib[key] || {}
    const mat = new MeshStandardMaterial({
      ...p,
      color: typeof key === 'number' ? key : tint,
      vertexColors: ao,
    })
    mat.name = String(key)
    materials.set(id, mat)
    return mat
  }
  // Project each box face in metres. World positions keep masonry courses aligned
  // over adjoining pieces, local positions follow rotated planks and metalwork.
  function finish(mesh, key, tint = 0xffffff, world = false) {
    const g = (mesh.geometry = mesh.geometry.clone())
    const { position, normal, uv, color } = g.attributes
    const p = new Vector3()
    const slots = []
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i)
      if (world) p.applyMatrix4(mesh.matrixWorld)
      else p.multiply(mesh.scale)
      const nx = normal.getX(i),
        ny = normal.getY(i),
        nz = normal.getZ(i)
      const name = typeof key === 'function' ? key(p, nx, ny, nz) : key
      if (world && color && (ny > 0 || (nx === 0 && !ny))) {
        const aging = patina(name, p, ny > 0)
        if (aging !== 1) color.setXYZ(i, color.getX(i) * aging, color.getY(i) * aging, color.getZ(i) * aging)
      }
      const m = lib[name]
      if (m) {
        let u = nx ? p.z : p.x,
          v = ny ? p.z : p.y
        if (name === 'step' && world) {
          u += m.w / 2
          if (ny) v = N.floor + D.brick[1] + N.rect.z1 + N.steps.count * N.steps.run - p.z
        }
        if (/^(out|in)[nesw]$/.test(name)) u -= nx ? K.rect.z0 : K.rect.x0
        if (!world) {
          u += m.w / 2
          v += m.h / 2
        }
        uv.setXY(i, u / m.w, v / m.h)
      }
      const index = nx ? (nx > 0 ? 0 : 1) : ny ? (ny > 0 ? 2 : 3) : nz > 0 ? 4 : 5
      if (!slots[index]) slots[index] = paint(name, tint, !!color)
    }
    mesh.material = slots.every((m) => m === slots[0]) ? slots[0] : slots
    return mesh
  }
  function part(parent, geo, mat, x, y, z) {
    const o = new Mesh(geo, mat)
    o.position.set(x, y, z)
    o.castShadow = o.receiveShadow = true
    parent.add(o)
    return o
  }
  function box(parent, key, x, y, z, w, h, d, tint) {
    const o = part(parent, cube, paint(key, tint), x, y, z)
    o.scale.set(w, h, d)
    if (lib[key]) finish(o, key, tint)
    return o
  }
  function drum(parent, col, x, y, z, rt, rb, h, n = 24) {
    return part(parent, new CylinderGeometry(rt, rb, h, n), paint(col), x, y, z)
  }
  function ring(parent, col, x, y, z, r, s) {
    return part(parent, new TorusGeometry(r, s, 8, 32), paint(col), x, y, z)
  }
  function face(parent, c, x, y, z, w, h, gloss = 0.84) {
    const m = new MeshStandardMaterial({
      map: texture(c),
      roughness: gloss,
      side: DoubleSide,
      transparent: true,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
    const o = part(parent, new PlaneGeometry(w, h), m, x, y, z)
    o.castShadow = false
    o.userData.skipAO = true
    return o
  }
  function frame(parent, name, x, y, z, angle = 0) {
    const a = group(parent, name)
    a.position.set(x, y, z)
    a.rotation.y = angle
    return a
  }
  return { part, box, drum, ring, face, frame, finish, paint }
}

function facade(k, p, nx, ny, nz) {
  if (ny) return 'cement'
  const { rect: r } = k ? K : N
  const side = nx ? (p.x < (r.x0 + r.x1) / 2 ? 'w' : 'e') : p.z < (r.z0 + r.z1) / 2 ? 'n' : 's'
  const exterior =
    Math.abs(nx ? p.x - (side === 'e' ? r.x1 : r.x0) : p.z - (side === 's' ? r.z1 : r.z0)) < 0.001
  if (k) return (exterior ? 'out' : 'in') + side
  return exterior ? 'brick' : 'lime'
}
export function finishShell(root, { finish }) {
  root.updateMatrixWorld()
  for (const owner of root.children)
    owner.traverse((o) => {
      if (!o.isMesh || o.geometry.type !== 'BoxGeometry') return
      const roof = o.parent.name === 'roof'
      let key
      switch (owner.name) {
        case 'north':
        case 'kitchen': {
          const kitchen = owner.name === 'kitchen'
          if (o.parent.name === 'stairs') key = 'step'
          else if (roof) key = 'brick'
          else if (o.position.y === o.scale.y / 2)
            key = (p, x, y) => (y > 0 ? (kitchen ? 'cement' : 'floor') : 'brick')
          else key = (...args) => facade(kitchen, ...args)
          break
        }
        case 'toilet':
        case 'pigpen':
        case 'screen':
          key = 'brick'
          break
        case 'wall-west':
        case 'wall-west-south':
        case 'wall-west-north':
        case 'wall-south':
        case 'wall-east':
          key = 'soil'
          break
        case 'ground':
          key = 'yard'
          break
        case 'stones':
          key = 'cement'
          break
        default:
          return
      }
      if (roof && o.parent.children[0] === o) key = 'cement'
      finish(o, key, 0xffffff, true)
    })
}
