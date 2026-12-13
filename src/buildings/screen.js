import { SCREEN_WALL as S, DETAIL } from '../layout.js'
import { lotusLake } from '../textures/mural.js'
export function screenWall(root, { box, frame, face }) {
  const { cols, rows, side, base, cap, center } = DETAIL.tile
  const { x0, x1, z0, z1 } = S.rect
  const g = frame(root.getObjectByName('screen'), 'mosaic', x0, 0, (z0 + z1) / 2, -Math.PI / 2)
  const w = z1 - z0,
    d = x1 - x0
  box(g, 'cement', 0, S.height - cap / 2, -d / 2, w + 0.17, cap, d + 0.14)
  box(g, 'brick', 0, base / 2, -d / 2, w + 0.16, base, d + 0.16)
  for (const y of [base, S.height - cap]) box(g, 'cement', 0, y, -d / 2, w + 0.12, cap * 0.56, d + 0.1)
  box(g, 'cement', 0, center, 0.01, cols * side + 0.07, rows * side + 0.07, 0.033)
  face(g, lotusLake(), 0, center, 0.03, cols * side, rows * side, 0.19)
}
