import { tau, polar, tint } from '../trees/geometry.js'

// Build cupped lobes in a local plane; each inner whorl faces out a little
// further. The balsam's double flowers differ from the single yellow rays.
export function bloom(batch, p, angle, radius, kind) {
  const double = kind === 'red' || kind === 'pink'
  const count = double ? 9 : kind === 'ginger' ? 13 : 5
  const forward = polar(angle, 0.87, double ? 0.39 : 0.69).normalize()
  ;(batch.blooms ??= []).push({ p, forward, radius, angle, kind })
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
      // Rounded, overlapping tips with a shallow notch and curled edges.
      for (let row = 0; row <= 5; row++) {
        const t = row / 5
        for (let col = -2; col <= 2; col++) {
          const u = col / 2
          const x = t * (1 - 0.18 * u * u * t) + (col === 0 ? -0.046 * t : 0)
          const y =
            w * u * [0.045, 0.41, 0.78, 0.98, 1, 0.71][row] * (1 + 0.14 * u * Math.sin(3 * a + angle))
          const z =
            t * (0.14 + j * 0.16 + 0.21 * u * u + 0.093 * Math.sin(3 * a + u * 4)) +
            0.085 * Math.sin(t * Math.PI) +
            t ** 3 * (0.083 * Math.sin(6 * u + a + angle) - 0.118 * (1 - j * 0.4))
          const pos = p
            .clone()
            .addScaledVector(dir, l * x)
            .addScaledVector(across, l * y)
            .addScaledVector(forward, l * z + radius * j * 0.119)
          const k = batch.points.length / 3
          const color = tint(shade, 0.34 + 0.71 * x + 0.08 * j + 0.13 * Math.sin(i * 4 + j))
          color.lerp(tint(double ? 0xffb1ac : 0xffed85, 1), t ** 4 * (double ? 0.13 : 0.52))
          batch.vertex(pos, color, t, u)
          if (row && col > -2) batch.indices.push(k - 6, k - 5, k, k - 6, k, k - 1)
        }
      }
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
