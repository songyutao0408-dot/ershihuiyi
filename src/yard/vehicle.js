import {
  BoxGeometry,
  CylinderGeometry,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  CatmullRomCurve3,
  Vector3,
  PlaneGeometry,
} from 'three'
import { rebuild } from '../../remake/form.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { canvas, wash } from '../textures/paint.js'
import { YARD_ITEMS } from '../layout.js'

const up = new Vector3(0, 1, 0)
const point = (p) => new Vector3(...p)
export const sides = [-1, 1]
export const steel = (color, roughness = 0.44, metalness = 0.32, map = null) =>
  new MeshStandardMaterial({ color, roughness, metalness, map })

// Build each parked vehicle in side elevation (+X forward, +Z on the rider's right).
// Bake the small static parts by finish, keeping only the collision boxes separate.
export function vehicle(root, tools, id) {
  const { x, z, rot } = YARD_ITEMS[id]
  const parent = tools.frame(root, id, x, 0, z, ((rot - 90) * Math.PI) / 180)
  const batches = new Map()
  function piece(m, geo, x, y, z) {
    const o = new Mesh(geo, m)
    o.position.set(x, y, z)
    if (!batches.has(m)) batches.set(m, [])
    batches.get(m).push(o)
    return o
  }
  function box(m, x, y, z, w, h, d, r = 0) {
    return piece(m, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new BoxGeometry(w, h, d), x, y, z)
  }
  function oval(m, x, y, z, w, h, d) {
    const o = piece(m, new SphereGeometry(1, 20, 12), x, y, z)
    o.scale.set(w, h, d)
    return o
  }
  function bar(m, a, b, r, n = 10, end = r) {
    const p = point(a),
      q = point(b),
      axis = q.clone().sub(p)
    const o = piece(m, new CylinderGeometry(end, r, axis.length(), n), ...p.lerp(q, 0.5).toArray())
    o.quaternion.setFromUnitVectors(up, axis.normalize())
    return o
  }
  function bend(m, path, r, n = 24) {
    return piece(m, new TubeGeometry(new CatmullRomCurve3(path.map(point)), n, r, 8), 0, 0, 0)
  }
  function ring(m, x, y, z, r, t, start = 0, arc = Math.PI * 2) {
    const o = piece(m, new TorusGeometry(r, t, 12, Math.ceil((52 * arc) / (2 * Math.PI)), arc), x, y, z)
    o.rotation.z = start
    return o
  }
  function panel(m, x, y, z, w, h, side) {
    const o = piece(m, new PlaneGeometry(w, h), x, y, z)
    if (side < 0) o.rotation.y = Math.PI
  }
  function obstacle(x, length, width) {
    const o = tools.box(parent, 0, x, 0.6, 0, length, 1, width)
    o.name = id + '-bounds'
    o.visible = false
    o.userData.solid = true
  }
  function contact(x, z, w, d, shade = '#281809bc') {
    const c = canvas(128)
    wash(c, 64, 64, 64, shade)
    const o = tools.face(parent, c, x, 0.003, z, w, d)
    o.material.depthWrite = false
    o.rotation.x = -Math.PI / 2
  }
  function finish() {
    for (const [m, parts] of batches) {
      const geo = mergeGeometries(
        parts.map((o, i) => {
          o.geometry = rebuild(o, id, i * 2.4)
          o.updateMatrix()
          const g = o.geometry.applyMatrix4(o.matrix)
          return g.index ? g.toNonIndexed() : g
        }),
      )
      const mesh = tools.part(parent, geo, m, 0, 0, 0)
      mesh.userData.workshop = parts.map((p) => p.geometry.userData.maker)
      if (mesh.userData.workshop.some((n) => !n)) throw Error('unformed vehicle component')
      geo.userData.maker = 'vehicle'
      mesh.name = m.name || id + '-parts'
    }
    return parent
  }
  return {
    piece,
    box,
    oval,
    bar,
    bend,
    ring,
    panel,
    contact,
    obstacle,
    finish,
    chrome: steel(0xd3d7ce, 0.24, 0.42),
    iron: steel(0x3b3733, 0.68),
    rubber: steel(0x282424, 0.94, 0.01),
    leather: steel(0x211c1a, 0.56, 0.03),
  }
}
