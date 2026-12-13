import { NORTH_HOUSE as N, DETAIL } from '../layout.js'
import { CylinderGeometry, DoubleSide } from 'three'
import { inscription } from './joinery.js'
export function shrine(root, { frame, box, face, drum, ring, part, paint }) {
  const { x, width: w, height: h, depth: d } = N.shrine
  const { post: p, tray, tile, ledge, incense } = DETAIL.altar
  const g = frame(root.getObjectByName('north'), 'shrine', x, N.floor, N.rect.z1)
  g.userData.site = 'steps'
  box(g, 'step', 0, tray / 2, d / 2, w, tray, d)
  box(g, 'lime', 0, h / 2, 0.037, w, h - 0.12, 0.07)
  for (const side of [-1, 1]) box(g, 'step', (side * (w - p)) / 2, h / 2, d * 0.36, p, h - 0.14, d * 0.7)
  for (const y of [tray, h - 0.16]) box(g, 'cement', 0, y, d / 2, w + 0.06, ledge, d + 0.04)
  face(g, inscription('天地神位', true), 0, (tray + h - 0.09) / 2, 0.074, 0.147, 0.48)
  const count = Math.ceil(w / (2 * tile))
  const pitch = (w + 0.08) / count
  // Alternating concave pan tiles and narrower ridge caps.
  for (let i = 0; i < count * 2 + 1; i++) {
    const ridge = i % 2 === 0
    const radius = ridge ? pitch * 0.26 : pitch * 0.56
    const mat = paint(ridge ? 0x555753 : 0x41494b).clone()
    mat.side = DoubleSide
    const geom = new CylinderGeometry(
      radius,
      radius,
      d + 0.07,
      18,
      1,
      true,
      ridge ? Math.PI / 2 : -Math.PI / 2,
      Math.PI,
    )
    const t = part(g, geom, mat, ((i - count) * pitch) / 2, h - 0.084, d * 0.54)
    t.rotation.x = Math.PI / 2 + 0.21
  }
  const bronze = 0x786041
  drum(g, bronze, 0, tray + 0.103, d * 0.77, 0.077, 0.047, 0.12)
  for (const dir of [-1, 1]) ring(g, bronze, dir * 0.078, tray + 0.138, d * 0.77, 0.024, 0.006)
  drum(g, 0xa69a82, 0, tray + 0.164, d * 0.77, 0.065, 0.065, 0.004)
  ring(g, bronze, 0, tray + 0.16, d * 0.77, 0.075, 0.009).rotation.x = Math.PI / 2
  for (const s of [-1, 0, 1]) {
    drum(g, 0x9f492a, s * 0.024, tray + 0.16 + incense / 2, d * 0.77, 0.003, 0.003, incense).rotation.z =
      -s * 0.1
    drum(g, 0xe78235, s * 0.033, tray + 0.16 + incense, d * 0.77, 0.004, 0.004, 0.01)
  }
}
