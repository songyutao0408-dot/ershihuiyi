import { v, tau, polar, tint } from '../trees/geometry.js'

// Build cupped lobes in a local plane; each inner whorl faces out a little
// further. The balsam's double flowers differ from the single yellow rays.
export function bloom(batch, p, angle, radius, kind) {
  const double = kind === 'red' || kind === 'pink'
  const count = double ? 9 : kind === 'ginger' ? 13 : 5
  const forward = polar(angle, 0.87, double ? 0.39 : 0.69).normalize()
  const side = polar(angle + Math.PI / 2, 1)
  const up = side.clone().cross(forward)
  for (let j = 0; j < (double ? 3 : 1); j++)
    for (let i = 0; i < count; i++) {
      const a = (i * tau) / count + j * 1.84
      const dir = side.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a))
      const across = dir.clone().cross(forward)
      const l = radius * (1 - j * 0.22) * (1 + 0.11 * Math.cos(a * 3 + j))
      const w = kind === 'ginger' ? 0.16 : kind === 'loofah' ? 0.52 : 0.43
      const shade = kind === 'red' ? 0xf11934 : kind === 'pink' ? 0xff678f : 0xffb609
      const k = batch.points.length / 3
      for (const [x, y, z] of [
        [0, 0, 0],
        [0.65, w, 0.26],
        [0.71, 0, 0.02],
        [0.66, -w, 0.24],
        [0.97, w * 0.58, 0.35],
        [1, -w * 0.62, 0.33],
      ]) {
        const pos = p
          .clone()
          .addScaledVector(dir, l * x)
          .addScaledVector(across, l * y)
          .addScaledVector(forward, l * z + radius * j * 0.17)
        batch.vertex(pos, tint(shade, 0.51 + x * 0.71 + j * 0.13), x, y)
      }
      for (const n of [0, 1, 2, 0, 2, 3, 2, 1, 4, 2, 4, 5, 2, 5, 3]) batch.indices.push(k + n)
    }
  if (!double) {
    const size = radius * (kind === 'ginger' ? 0.26 : 0.19)
    batch.oval(
      p.clone().addScaledVector(forward, size * 0.44),
      size,
      size,
      size,
      kind === 'ginger' ? 0xa65b0c : 0xf2810f,
    )
  }
}
