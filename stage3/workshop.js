import { front } from '../stage1/relief.js'
import { Relief, tau, v, sin, cos, tone, loop, mix, PI, gauss, sides } from '../stage2/form.js'
export { front, Relief, tau, v, sin, cos, tone, loop, mix, PI, gauss, sides }
export const floor =
  (x, y, z) =>
  (u, h, d = 0) =>
    v(x + u, y + d, z - h)
export function finish(g, b, name, texture = 'oil', roughness = 0.72, metalness = 0, host = 'north') {
  const o = b.flush(g, 'room_' + name, { roughness, metalness })
  o.userData.host = host
  if (texture === 'cloth') o.userData.cloth = true
  else if (texture) Object.assign(o.material.userData, { scan: texture, keep: true })
  return o
}
// A turned vessel, with independent radii and colours at each height.
export function turn(b, F, profile, n = 48, warp = 0) {
  b.grid(n, profile.length - 1, (u, t, i, j) => {
    const [r, h, c] = profile[j],
      a = u * tau,
      R = r * (1 + warp * (sin(5 * a + 0.5 * h) + 0.45 * cos(9 * a + h * 7)))
    return [
      F(R * cos(a), h, R * sin(a)),
      tone(c, 0.94 + 0.04 * sin(a * 5 + t) + b.r() * 0.09),
      u * 2,
      h * 2,
    ]
  })
}
export function board(b, F, x, y, d, w, h, col, grain = 10) {
  const r = b.r
  b.block(F, x, y, d, w, h, 0.009, col, 0.003)
  const knot = x + w * (r() - 0.5) * 0.6,
    cy = y + h * (r() - 0.5) * 0.44
  for (let j = 0; j < grain; j++) {
    const yy = y + (r() - 0.5) * h * 0.86,
      span = w * (0.06 + 0.44 * r()),
      l = x - w * 0.45 + r() * (0.9 * w - span)
    const pts = Array.from({ length: 9 }, (_, i) => {
      const u = l + (span * i) / 8
      return F(
        u,
        yy +
          h * (0.012 * sin(22 * u + j) + 0.062 * gauss((u - knot) / 0.062) * Math.tanh((yy - cy) * 120)),
        d + 0.00053,
      )
    })
    b.tube(
      pts,
      [0.00011, 0.0004, 0.00065, 0.00067, 0.00052, 0.00046, 0.00045, 0.00025, 0.0001],
      tone(col, r() > 0.6 ? 1.75 : 0.48),
      4,
    )
  }
  for (let j = 0; j < 15; j++) {
    const s = j % 2 ? 1 : -1
    b.spot(
      F,
      x + w * (r() - 0.5) * 0.91,
      y + s * h * (0.43 + r() * 0.045),
      d + 0.00063,
      0.001 + r() * 0.013,
      0.0006 + 0.002 * r(),
      mix(col, 0xdba571, r() * 0.57),
    )
  }
}
export function edging(b, F, x, y, d, w, h, t, c) {
  for (const s of sides) {
    b.block(F, x + (s * w) / 2, y, d, t, h + t, t, c)
    b.block(F, x, y + (s * h) / 2, d, w - t, t, t, c)
  }
}
export function screw(b, F, x, y, z, r = 0.006) {
  b.dome(F, x, y, z, r, 0x594334)
  b.line(
    F,
    0x281f16,
    0.00061,
    [x - r * 0.5, y - r * 0.3, z + r * 0.44],
    [x + r * 0.5, y + r * 0.3, z + r * 0.44],
  )
}
