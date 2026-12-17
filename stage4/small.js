import {
  Relief,
  tone,
  v,
  tau,
  sin,
  cos,
  PI,
  sides,
  clamp,
  mix,
  gauss,
  arc,
  curve,
  attach,
  find,
  groom,
  oval,
  strand,
} from './fiber.js'
import { feather, scutes } from './birds.js'
export function chicks(root) {
  for (const [i, g] of root.getObjectsByProperty('name', 'chick').entries()) {
    const stripe = g.userData.striped,
      head = find(g, 'peck'),
      gold = stripe ? 0xda9e55 : [0xf6d679, 0xf4c360, 0xffdb80][i % 3]
    const body = new Relief(538 + i),
      b = new Relief(749 + i)
    for (const [owner, key, mesh, n] of [
      [g, 'chick-body', body, 2380],
      [head, 'chick-face', b, 1720],
    ]) {
      groom(mesh, find(owner, key), n, (p, N, r) => {
        if (owner === head && p.z > 0.027 && p.y > 0.033 && p.y < 0.048 && Math.abs(p.x) > 0.019) return
        const d = Math.abs(p.x + 0.001 * sin(172 * p.z))
        const shade = stripe
          ? clamp((N.y - 0.19) * 3) * (gauss(d / 0.007) + gauss((d - 0.021) / 0.004))
          : 0
        const c = mix(mix(gold, 0xffefd0, clamp(-N.y)), 0x673b21, shade)
        return [v(N.x * 0.5, -0.5, -0.84), owner === head ? 0.0046 : 0.0069, 0.00043, c, 0.52]
      })
    }
    for (const [j, s] of sides.entries()) {
      scutes(find(g, 'bird-foot', j), 2 + i * 2 + j, true)
      for (let k = 0; k < 7; k++) {
        const y = 0.083 - 0.005 * k
        feather(
          body,
          [
            v(0.037 * s, y, 0.011),
            v(0.05 * s, y - 0.002, -0.012),
            v(0.036 * s, y + 0.006, -0.051 + k * 0.002),
          ],
          v(s, 0, 0),
          0.0062,
          tone(stripe ? (k % 2 ? 0x98612d : 0xdca35b) : 0xffdd89, 0.85 + body.r() * 0.24),
          8,
        )
      }
      const P = v(0.028 * s, 0.04, 0.04)
      b.tube(
        arc(26, (t) =>
          P.clone().add(v(s * 0.0043 * cos(t * tau), 0.0068 * sin(t * tau), -0.0047 * cos(t * tau))),
        ),
        0.00083,
        0xae7729,
        6,
      )
      oval(b, P.clone().add(v(0.001 * s, 0.0006, 0.001)), 0.0055, 0.0057, 0.0055, 0x201911, 16)
      oval(b, P.clone().add(v(0.0043 * s, 0.0023, 0.0044)), 0.001, 0.0011, 0.001, 0xfffbee, 8)
      b.tube(
        [v(0.009 * s, 0.024, 0.05), v(0.007 * s, 0.023, 0.059), v(0, 0.022, 0.069)],
        [0.00093, 0.00072, 0.00029],
        0x965827,
        5,
      )
    }
    b.grid(16, 10, (u, t) => [
      v(
        0.011 * cos(u * PI) * (1 - t * 0.97),
        0.025 + 0.009 * sin(u * PI) * (1 - t) - 0.002 * t,
        0.049 + 0.021 * t,
      ),
      mix(0xdb7922, 0xfabc4d, t),
    ])
    attach(g, body, 'brood' + i)
    attach(head, b, 'peck' + i, 0.64)
  }
}
function gecko(g, i) {
  const body = find(g, 'spine'),
    head = find(body, 'head'),
    a = new Relief(912 + i),
    b = new Relief(178 + i)
  // Paired dorsal marks and granular scales follow the convex back.
  for (const [mesh, rx, ry, rz, X, Z] of [
    [a, 0.041, 0.014, 0.009, 0, 0.009],
    [b, 0.022, 0.016, 0.011, 0.015, 0],
  ]) {
    mesh.grid(44, 28, (u, t) => {
      const x = (u - 0.5) * 1.999,
        d = Math.sqrt(1 - x * x),
        y = sin(PI * (t - 0.5)) * d
      const z = cos(PI * (t - 0.5)) * d
      const bands = gauss((Math.abs(y) - 0.39) / 0.26) * (0.54 + 0.43 * sin(14 * x + 3 * y))
      return [
        v(X + x * rx * 1.018, y * ry * 1.04, Z + rz * z * 1.15),
        tone(mix(0xb59c76, 0x503827, bands), 0.7 + mesh.r() * 0.42),
      ]
    })
    for (let j = 0; j < 440; j++) {
      const x = mesh.r() * 1.86 - 0.93,
        y = (mesh.r() - 0.5) * 1.86 * Math.sqrt(1 - x * x)
      mesh.oval(
        v(X + rx * 1.018 * x, ry * 1.04 * y, Z + rz * 1.15 * Math.sqrt(1 - x * x - y * y)),
        0.00068,
        0.00064,
        0.00041,
        tone(j % 4 ? 0x947554 : 0xddd2a5, 0.65 + mesh.r() * 0.48),
        5,
      )
    }
  }
  for (const s of sides) {
    const P = v(0.019, s * 0.013, 0.005)
    oval(b, P, 0.0052, 0.0046, 0.0055, 0xb19249, 16)
    oval(b, P.clone().add(v(0, s * 0.001, 0.0052)), 0.00086, 0.0027, 0.00057, 0x170f09, 14)
    oval(b, P.clone().add(v(0.001, s * 0.001, 0.0053)), 0.00045, 0.00044, 0.00039, 0xffedbe, 8)
    b.line(
      v,
      0x523b21,
      0.00046,
      [0.018, s * 0.015, -0.002],
      [0.029, s * 0.013, -0.002],
      [0.037, s * 0.008, -0.002],
      [0.04, 0, -0.002],
    )
  }
  attach(body, a, 'spine' + i)
  attach(head, b, 'gecko' + i)
  const tail = new Relief(48 + i)
  tail.tube(
    curve(
      [
        v(),
        v(-0.021, 0.002, 0),
        v(-0.046, 0.014, -0.002),
        v(-0.067, 0.018, -0.004),
        v(-0.088, 0.013, -0.005),
      ],
      34,
    ),
    arc(34, (t) => 0.0106 * (1 - t) + 0.00033),
    (j) => tone(0x937556, 0.92 + 0.32 * cos(j * 1.3)),
    14,
  )
  attach(find(body, 'tail'), tail, 'taper' + i)
  for (const [j, o] of body.getObjectsByProperty('name', 'leg').entries()) {
    const pad = new Relief(19),
      end = j % 2 ? 1 : -1,
      s = j < 2 ? -1 : 1
    for (let n = -2; n <= 2; n++) {
      const a = n * 0.61 + 0.6
      const p = v(end * (0.013 + 0.009 * cos(a)), s * (0.029 + 0.009 * sin(a)), -0.006)
      oval(pad, p, 0.00193, 0.00176, 0.001, 0xcdaf82, 10)
      for (let k = -2; k <= 2; k++)
        pad.tube(
          [p.clone().add(v(k * 0.00049, -0.001, 0.00073)), p.clone().add(v(k * 0.00049, 0.001, 0.00073))],
          0.000114,
          0x846744,
          4,
        )
    }
    attach(o, pad, 'pads' + i + '-' + j)
  }
}
export function corners(root) {
  for (const [i, wall] of ['n', 'e', 's'].entries()) gecko(find(root, 'gecko-' + wall), i)
  const silk = new Relief(844),
    r = silk.r
  for (const [x, y, z, L] of [
    [0, 2.9, 0, 0.71],
    [5.64, 2.9, 0, 0.58],
    [5.64, 2.9, 4.52, 0.48],
    [0, 2.9, 4.52, 0.51],
    [0, 1.65, 0, 0.46],
  ]) {
    const P = (u, t) => v(x + (x ? -1 : 1) * u * L, y - 0.01 - L * t, z + (z ? -1 : 1) * (1 - u) * L)
    const hub = P(0.52, 0.18),
      spokes = arc(19, (t) => P(t, 0.036 + 0.65 * sin(PI * t) + 0.049 * r()))
    for (const p of spokes) silk.tube([hub, p], 0.00048, 0xb4ad99, 4)
    for (let j = 1; j <= 16; j++) {
      let prev
      for (const p of spokes) {
        const q = hub.clone().lerp(p, (j + 0.46 * r()) / 17)
        if (prev && r() > 0.14) {
          const mid = prev
            .clone()
            .lerp(q, 0.5)
            .add(v(0.002, -0.002 - r() * 0.004, 0.002))
          silk.tube([prev, mid, q], 0.00029, 0xb4ac99, 3)
          if (r() < 0.13) silk.oval(mid, 0.0017, 0.002, 0.0012, 0xb4a993, 5)
        }
        prev = q
      }
    }
    for (const d of [0, 1]) silk.tube([P(d, 0.035), hub, P(0.5, 0)], 0.00058, 0xd8c8ad, 4)
  }
  attach(find(root, 'interior-anchor-east'), silk, 'webs').castShadow = false
}
