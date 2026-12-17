import { TREES, PLANTING, SWING, MODEL } from '../src/layout.js'
import { CatmullRomCurve3 } from 'three'
import {
  Relief,
  tone,
  v,
  sin,
  cos,
  PI,
  tau,
  clamp,
  gauss,
  abs,
  max,
  mix,
  ring,
  sides,
  loop,
  skin,
  finish,
  remove,
} from './form.js'

function bark(parent, t, i) {
  const date = t.kind === 'jujube',
    small = t.kind === 'pomegranate'
  const h = PLANTING[t.kind].fork,
    w = t.trunkRadius
  const b = new Relief(705 + i),
    r = b.r
  const spine = new CatmullRomCurve3(
    date
      ? [v(), v(0.16, 0.61, 0.11), v(0.23, 1.14, 0.04), v(0.06, 1.52, -0.025), v(0, 1.75), v(0, h)]
      : [v(), v(0.06 * w, h * 0.15), v(-0.25 * w, h * 0.6, 0.19 * w), v(0, h)],
  )
  const ridges = date ? 32 : 19
  const shell = (a, y) => {
    const u = clamp(y / h)
    const v0 = a + 0.028 * sin(6 * y + 3 * a) + 0.019 * sin(14 * y + 6 * a)
    const f =
      cos(v0 * ridges + sin(v0 * 5 + y * 8) * 1.15) * 0.6 +
      0.25 * cos(v0 * 47 + y * 4) +
      0.15 * sin(98 * a + y * 22)
    const foot = Math.exp(-max(y, 0) / (0.92 * w))
    const radius =
      w *
      (1.055 -
        0.225 * u +
        0.029 * sin(a * 7 + u * 4) +
        0.035 * cos(a * 3 - u * 8) +
        f * (date ? 0.048 : 0.019) +
        foot * (0.35 + 0.096 * cos(9 * a)))
    const p = spine.getPoint(u)
    p.y += y - h * u
    return [p.add(v(cos(a) * radius, 0, sin(a) * radius)), f, foot]
  }
  const base = date ? 0x644231 : small ? 0x826046 : 0x948679
  b.grid(small ? 48 : 168, small ? 10 : 103, (u, t) => {
    const a = tau * u,
      y = -0.028 + (h + 0.047) * t
    const [p, f, foot] = shell(a, y)
    const lichen = 0.53 * sin(a * 6 + y * 9) + 0.26 * cos(a * 24 - y * 12) + 0.19 * sin(y * 43 + a * 8)
    return [
      p,
      tone(
        mix(base, 0x97965c, (lichen - 0.41) * 1.48),
        (0.92 + f * (date ? 0.51 : 0.23) + 0.16 * r()) * (1 - 0.45 * foot),
      ),
      u * 2,
      y * 0.69,
    ]
  })
  for (let j = 0; j < (small ? 9 : 13); j++) {
    const a = j * 2.4 + 0.28 * r(),
      l = w * (1.86 + 0.96 * r()),
      s = j % 3 ? 1 : 0.67
    const path = new CatmullRomCurve3([
      v(0, w * 1.28),
      v(cos(a) * w * 0.87, w * 0.47, sin(a) * w * 0.87),
      v(w * 1.41 * cos(a + 0.17), w * 0.097, w * 1.41 * sin(a + 0.17)),
      v(l * 0.87 * cos(a), 0.005, l * 0.87 * sin(a)),
      v(l * cos(a - 0.12), -0.03, l * sin(a - 0.12)),
    ])
    const parts = Array.from({ length: 18 }, (_, i) => path.getPoint(i / 17))
    b.tube(
      parts,
      parts.map((_, i) => w * s * (0.43 * (1 - i / 17) ** 2 + 0.012)),
      (j, k) => tone(base, 0.5 + 0.18 * cos(k * 2.3 + j * 0.33) + r() * 0.37),
      16,
    )
    const start = parts[10]
    b.tube(
      [
        start,
        start.clone().add(v(0.27 * w * cos(a + 0.92), -0.012, 0.27 * w * sin(a + 0.92))),
        parts[16].clone().add(v(w * 0.5 * cos(a + 1), 0, w * 0.5 * sin(a + 1))),
      ],
      [w * 0.082, w * 0.053, 0.001],
      tone(base, 0.62),
      8,
    )
  }
  if (!small) {
    // Patchy crustose lichen and lenticels follow the actual radius of the trunk.
    for (let k = 0; k < 39; k++) {
      const a = tau * r(),
        y = 0.045 + r() * (h - 0.11)
      for (let j = 0; j < 18; j++) {
        const u = a + 0.13 * (r() - 0.5),
          q = y + 0.13 * (r() - 0.5),
          l = 0.002 + 0.014 * r()
        const [p] = shell(u, q)
        b.oval(
          p,
          l,
          l * (0.22 + 0.54 * r()),
          l * 0.81,
          tone(j % 3 === 0 ? 0xbdb897 : 0x79795c, 0.65 + 0.58 * r()),
          4,
        )
      }
    }
    for (let j = 0; j < 155; j++) {
      const a = tau * r(),
        q = r() * h,
        l = 0.014 + 0.18 * r()
      const path = Array.from(
        { length: 8 },
        (_, k) => shell(a + (date ? 0.016 : 0.006) * sin(k * 1.59 + j), q + (k * l) / 7)[0],
      )
      if (q + l < h)
        b.tube(
          path,
          [0.0003, 0.0018, 0.0028, 0.003, 0.0029, 0.0016, 0.001, 0.0002],
          date ? 0x35221c : 0x594632,
          4,
        )
    }
    for (let j = 0; j < 4; j++) {
      const a = 0.78 + j * 2.4,
        q = (0.18 + 0.21 * j) * h
      for (let l = 0; l < 5; l++)
        b.tube(
          ring((t) => shell(a + (0.068 + 0.018 * l) * cos(t), q + (0.026 + l * 0.008) * sin(t))[0], 21),
          0.005,
          tone(l % 2 ? 0x635041 : base, 0.6 + l * 0.09),
          5,
        )
    }
  }
  remove(parent, 'bole')
  finish(parent, b, t.id, {}, 'bark')
}
function pomegranate(host, i) {
  const b = new Relief(452 + i),
    r = b.r
  const open = host.name === 'split-pomegranate',
    s = 0.067 + 0.013 * r(),
    seed = r() * 7
  const lips = Array.from({ length: 33 }, (_, k) => [
    0.08 * sin(k * 0.48 + seed) + 0.14 * (r() - 0.5),
    0.07 * (r() - 0.5),
  ])
  const point = (u, t, depth = 0) => {
    const a = t * PI,
      st = sin(a),
      ct = cos(a),
      [drift, rough] = lips[Math.round(t * 32)]
    const gap = open ? (0.44 + 0.084 * sin(4 * a + seed) + rough) * st ** 2.35 : 0
    const angle = gap + (tau - 2 * gap) * u + (open ? drift * st : 0)
    const radius =
      st * (1 + 0.038 * cos(angle * 6) * st + 0.039 * ct - 0.017 * sin(9 * a + angle * 4)) - depth * st
    return v(
      s * radius * sin(angle),
      s * (ct * (1 - depth) * 0.98 + 0.015 * sin(3 * angle) * st * st),
      s * radius * cos(angle),
    )
  }
  const warm = 0xe7983c,
    red = i % 3 === 1 ? 0x961827 : 0xb92b1b
  b.grid(52, 32, (u, t) => {
    const p = point(u, t),
      d = p.x / s,
      z = p.z / s
    const blush =
      0.33 -
      0.37 * d -
      0.28 * t +
      0.15 * sin(z * 7 + d * 4 + seed) +
      0.078 * r() +
      0.1 * cos(t * 21 + d * 10)
    return [p, tone(mix(red, warm, blush), 0.75 + 0.33 * r() + 0.19 * sin(t * PI)), u, t]
  })
  for (let j = 0; j < (open ? 183 : 52); j++) {
    const u = r(),
      t = 0.09 + 0.78 * r(),
      w = 0.00025 + 0.00105 * r() ** 2
    b.oval(
      point(u, t, -0.003),
      w,
      w * 0.8,
      w,
      tone(r() < 0.52 ? 0x7d281b : 0xe8ad60, 0.68 + 0.55 * r()),
      3,
    )
  }
  for (let j = 0; j < 7; j++) {
    const a = (j * tau) / 7,
      h = 0.14 + 0.17 * r()
    b.grid(6, 6, (u, t) => {
      const angle = a + (u - 0.5) * (1.1 - 0.94 * t),
        w = s * (0.128 + 0.105 * t * t + 0.027 * sin(PI * u))
      return [
        v(w * sin(angle), -s * (0.91 + t * h), w * cos(angle)),
        tone(0x863416, (0.78 + 0.33 * r()) * (1 - t * 0.48)),
      ]
    })
  }
  loop(b, v(0, -0.983 * s, 0), s * 0.124, 0.003, 0x773318)
  if (open) {
    const arils = new Relief(i + 416)
    // Torn pale septa curl into the splitting skin at different heights.
    for (const side of [0, 1])
      for (let j = 0; j < 47; j++) {
        const t = 0.249 + 0.49 * r(),
          k = side === 0 ? -1 : 1
        const P = point(side, t, 0.073)
        b.tube(
          [
            P,
            P.clone().add(v(k * 0.0031, 0.0005, -0.0016)),
            P.clone().add(v(k * (0.003 + 0.003 * r()), 0.001, 0.0003 - 0.005 * r())),
          ],
          [0.0017, 0.0013, 0.0002],
          tone(0xf4ca8a, 0.76 + 0.4 * r()),
          5,
        )
      }
    for (const side of [0, 1])
      b.grid(5, 32, (u, t) => [
        point(side, t, u * 0.192).add(v((side === 0 ? -1 : 1) * 0.004 * u * sin(t * PI), 0, 0)),
        tone(u < 0.2 ? 0xe8ad62 : 0xffdd93, (0.69 + 0.27 * r()) * (1 - 0.39 * u)),
      ])
    skin(b, 24, 19, (a, q) => [
      v(sin(a) * sin(q) * s * 0.87, cos(q) * s * 0.95, cos(a) * sin(q) * s * 0.805),
      tone(0xc58a53, 0.8 + 0.18 * r()),
    ])
    for (let j = -6; j <= 6; j++) {
      const t = 0.5 + j * 0.041
      const left = point(1, t),
        right = point(0, t),
        w = right.x - left.x
      const count = max(1, Math.round(w / (s * 0.147)))
      for (let k = 0; k < count; k++) {
        const x = left.x + w * (0.11 + (0.78 * (k + 0.48 + 0.16 * (r() - 0.5))) / count),
          y = left.y + 0.002 * (r() - 0.5)
        const z = Math.sqrt(max(0, s * s - x * x - y * y)) * (0.857 + r() * 0.038)
        const scale = (0.0039 + 0.0015 * r()) * clamp(w / (s * 0.235)),
          color = mix(0x75081c, 0xe03422, r() * 0.96)
        skin(arils, 9, 7, (a, q) => {
          const f = sin(q) ** 0.79
          return [
            v(x + scale * f * cos(a) * 0.92, y + scale * cos(q) * 1.06, z + scale * f * sin(a) * 1.32),
            tone(color, 0.7 + 0.39 * sin(q) + 0.34 * cos(a) + 0.08 * r()),
          ]
        })
      }
    }
    finish(host, arils, 'arils' + i, { roughness: 0.235 })
  }
  remove(host, 'rind')
  finish(host, b, 'rind' + i, { roughness: 0.49 })
}
function dates(parent) {
  const fruit = parent.getObjectByName('jujube-fruits')
  const { stems, centers, offsets } = parent.userData
  const b = new Relief(166),
    r = b.r
  for (const [i, p] of centers.entries()) {
    offsets[i] = b.indices.length
    const w = 0.019 + 0.006 * r(),
      f = r() * tau
    b.tube([stems[i], p], 0.0017, 0x786334, 4)
    skin(b, 12, 10, (a, q) => {
      const y = cos(q),
        width = w * sin(q) ** 0.82 * (1 + 0.064 * y + 0.026 * sin(a * 3 + f))
      const t =
        i % 5 === 0
          ? 0.9
          : i % 5 === 1
            ? 0.43 + 0.56 * y + 0.105 * cos(a * 4 + q * 7)
            : 0.05 + 0.1 * cos(f)
      return [
        p.clone().add(v(cos(a) * width, w * y * (1.35 - 0.23 * gauss(q / 0.29)), width * sin(a))),
        tone(mix(0x982216, 0xb0c151, t), 0.72 + 0.33 * r() + 0.16 * y),
      ]
    })
    b.oval(p.clone().add(v(0, -1.312 * w, 0)), 0.003, 0.002, 0.003, 0x624325, 4)
  }
  // The action code keeps this BufferGeometry instance and removes one index range per fruit.
  const next = finish(parent, b, 'dates', { roughness: 0.365 })
  fruit.geometry.dispose()
  fruit.geometry.copy(next.geometry)
  fruit.material = next.material
  fruit.name = next.name
  next.removeFromParent()
}
function swing(host) {
  const b = new Relief(400),
    r = b.r,
    drop = SWING.branchFrom - SWING.seatHeight
  for (const side of sides) {
    const x = (side * SWING.ropeGap) / 2
    for (const y of [-0.13, -drop - 0.042]) {
      for (let j = 0; j < 6; j++)
        loop(
          b,
          v(x, y - 0.016 + j * 0.006, 0),
          0.021 + 0.004 * sin(j * 0.62),
          0.0038,
          tone(j % 2 ? 0xb89459 : 0x89673e, 0.8 + 0.32 * r()),
          13,
        )
      for (let j = 0; j < 24; j++) {
        const a = tau * r(),
          k = v(x + 0.023 * cos(a), y + 0.019 * (r() - 0.5), 0.023 * sin(a))
        b.tube(
          [
            k,
            k.clone().add(v(0.009 * cos(a), -0.013, 0.008 * sin(a))),
            k.clone().add(v(0.011 * cos(a), -0.016 - 0.028 * r(), 0.01 * sin(a))),
          ],
          [0.0014, 0.00082, 0.00018],
          0xbaa474,
          4,
        )
      }
    }
    for (let i = 0; i < 110; i++) {
      const a = tau * r(),
        q = -0.14 - r() * (drop - 0.18)
      b.tube(
        [v(x + 0.011 * cos(a), q, 0.011 * sin(a)), v(x + 0.016 * cos(a), q + 0.007, 0.016 * sin(a))],
        [0.00056, 0.00013],
        0xb2956a,
        3,
      )
    }
  }
  for (const side of sides)
    for (let i = 0; i < 74; i++) {
      const x = 0.59 * (r() - 0.5),
        l = 0.003 + r() ** 3 * 0.09,
        h = -drop + 0.05 * (r() - 0.5)
      b.tube(
        [v(x, h, side * 0.12), v(x * 0.61 + (x < 0 ? l : -l), h + 0.001, side * 0.1209)],
        [0.00091, 0.00025],
        i % 3 ? 0x61412a : 0xbc9364,
        3,
      )
    }
  finish(host, b, 'hemp', { roughness: 0.95 })
}
export function orchard(root) {
  root.updateMatrixWorld(true)
  for (const [i, t] of TREES.entries()) {
    const tree = root.getObjectByName(t.id)
    bark(tree.getObjectByName('trunk'), t, i)
    const leaves = tree.getObjectByName('leaves-' + t.kind)
    const { position: p, color: c } = leaves.geometry.attributes
    for (let j = 0; j < p.count; j += 6) {
      const f = sin(j * 2.23 + p.getY(j) * 2.6)
      for (let k = 0; k < 6; k++) {
        const u = j + k
        c.setXYZ(
          u,
          c.getX(u) * (1.06 + 0.33 * f),
          c.getY(u) * (0.88 + 0.15 * f),
          c.getZ(u) * (0.79 + 0.12 * f),
        )
        if (k === 3 || k === 5) p.setY(u, p.getY(u) - PLANTING[t.kind].leaf * (0.07 + 0.062 * f))
      }
    }
    leaves.geometry.computeVertexNormals()
    p.needsUpdate = c.needsUpdate = true
  }
  root
    .getObjectByName('pomegranate')
    .getObjectByName('canopy')
    .children.filter((o) => o.name === 'split-pomegranate' || o.name === 'pomegranate-fruit')
    .forEach(pomegranate)
  dates(root.getObjectByName('dates'))
  swing(root.getObjectByName('swing-pivot'))
}
