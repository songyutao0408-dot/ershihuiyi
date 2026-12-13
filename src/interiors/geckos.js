import { MathUtils } from 'three'
import { EAST_ROOM as E } from '../layout.js'
import { Batch, tint, v } from '../trees/geometry.js'
import { painted } from './craft.js'
import { oval } from '../textures/paint.js'

// Paths in wall coordinates. The southern path stays above the window lintel.
const routes = {
  n: [
    [0, 0],
    [-0.5, 0.18],
    [-0.3, -0.22],
    [0.33, -0.08],
    [0.16, 0.28],
  ],
  e: [
    [0, 0],
    [0.32, 0.12],
    [0.22, -0.15],
    [-0.29, -0.19],
    [-0.27, 0.18],
  ],
  s: [
    [0, 0],
    [-0.49, 0.17],
    [-0.92, -0.06],
    [-0.74, 0.27],
    [-0.18, 0.23],
  ],
}
const ease = (t) => MathUtils.smoothstep(t, 0, 1)
export function pose({ wall, u, v }, time, index) {
  const path = routes[wall]
  const period = 3.85 + 0.74 * index
  const cycle = time / period
  const i = Math.floor(cycle) % path.length
  const t = cycle % 1
  const point = (offset) => path[(i + offset + path.length) % path.length]
  const sign = wall === 's' ? -1 : 1
  const angle = (a, b) => Math.atan2(b[1] - a[1], sign * (b[0] - a[0]))
  const from = angle(point(-1), point(0)),
    to = angle(point(0), point(1))
  const turn = Math.atan2(Math.sin(to - from), Math.cos(to - from))
  const run = ease((t - 0.8) / 0.17)
  const [dx, dy] = point(0).map((a, j) => MathUtils.lerp(a, point(1)[j], run))
  const stride = Math.sin(Math.PI * run)
  return {
    u: u + dx,
    v: v + dy,
    heading: from + turn * ease((t - 0.65) / 0.16),
    tilt:
      0.32 * Math.sin(Math.PI * ease((t - 0.25) / 0.31)) +
      0.42 * Math.sign(turn) * Math.sin(Math.PI * ease((t - 0.57) / 0.23)),
    flex: stride * Math.sin(6 * Math.PI * run),
    trail: stride * Math.sin(6 * Math.PI * run - 1.2),
  }
}
function animal(root, k, spec, skin) {
  const { wall } = spec
  const g = k.frame(root, 'gecko-' + wall, 0, 0, 0, wall === 'n' ? 0 : wall === 'e' ? -Math.PI / 2 : Math.PI)
  const body = k.frame(g, 'spine', 0, 0, 0)
  k.ball(body, 0, 0, 0, 0.009, 0.041, 0.014, 0.009).material = skin
  const head = k.frame(body, 'head', 0.031, 0, 0.009)
  k.ball(head, 0, 0.015, 0, 0, 0.022, 0.016, 0.011).material = skin
  k.ball(head, 0xa88b64, 0.028, 0, -0.002, 0.012, 0.013, 0.008)
  const feet = []
  for (const side of [-1, 1]) {
    k.ball(head, 0xcba559, 0.019, side * 0.013, 0.005, 0.005, 0.004, 0.005)
    k.ball(head, 0x281d10, 0.019, side * 0.014, 0.008, 0.001, 0.0025, 0.0024)
    for (const end of [-1, 1]) {
      const leg = k.frame(body, 'leg', end * 0.023, side * 0.006, 0.008)
      const limb = new Batch()
      limb.tube(
        [
          v(),
          v(-end * 0.01, side * 0.015, 0.002),
          v(end * 0.009, side * 0.026, -0.004),
          v(end * 0.013, side * 0.029, -0.005),
        ],
        [0.005, 0.004, 0.003, 0.0025],
        0x8e7352,
      )
      for (let i = -2; i <= 2; i++) {
        const p = v(
          end * (0.013 + 0.009 * Math.cos(i * 0.61 + 0.6)),
          side * (0.029 + 0.009 * Math.sin(i * 0.61 + 0.6)),
          -0.006,
        )
        limb.tube([v(end * 0.013, side * 0.029, -0.005), p], [0.00085, 0.00055], 0x92744c, 4)
        limb.oval(p, 0.0015, 0.0015, 0.0008, 0xb59769, 4)
      }
      limb.build(leg, 'toes')
      feet.push([leg, side * end])
    }
  }
  const tail = k.frame(body, 'tail', -0.029, 0, 0.008)
  const taper = new Batch()
  taper.tube(
    [v(), v(-0.021, 0.002, 0), v(-0.046, 0.014, -0.002), v(-0.067, 0.018, -0.004), v(-0.088, 0.013, -0.005)],
    [0.01, 0.008, 0.005, 0.003, 0.0006],
    (i) => tint(0x91785a, i % 2 ? 0.8 : 1.1),
    10,
  )
  taper.build(tail, 'taper')
  g.traverse((o) => {
    o.castShadow = false
  })
  return (time, index) => {
    const p = pose(spec, time, index)
    if (wall === 'e') g.position.set(E.size.w - 0.002, p.v, p.u)
    else g.position.set(p.u, p.v, wall === 's' ? E.size.d - 0.002 : 0.002)
    body.rotation.z = p.heading
    head.rotation.z = p.tilt + 0.09 * p.flex
    tail.rotation.z = 0.41 * p.trail - 0.12 * p.tilt
    for (const [leg, phase] of feet) leg.rotation.z = phase * 0.47 * p.flex
  }
}
export function geckos(root, k) {
  const skin = painted('#91785a', (c, r) => {
    for (let j = 0; j < 800; j++)
      oval(c, j % 3 ? '#503c2f88' : '#eed9a8aa', 512 * r(), 512 * r(), 1 + r() * 9, 2 + r() * 5)
  })
  const animals = E.geckos.map((spec) => animal(root, k, spec, skin))
  return (camera, seconds, reduced) => {
    const { x, z } = camera.position
    const active =
      camera.isPerspectiveCamera &&
      x >= E.origin.x &&
      x <= E.origin.x + E.size.w &&
      z >= E.origin.z &&
      z <= E.origin.z + E.size.d + 0.6
    animals.forEach((animate, i) => animate(reduced ? 0 : seconds, i))
    return active && !reduced
  }
}
