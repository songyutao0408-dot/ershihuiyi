import { sculpt } from './sculpt.js'
import { portrait } from './portrait.js'
import { eyelids } from './expression.js'
import { hand, limb } from './limbs.js'
import { CylinderGeometry, SphereGeometry } from 'three'
import { craft, painted, flower } from '../interiors/craft.js'
import { fill, stroke, canvas, wash, random } from '../textures/paint.js'
import { Batch, v, tau } from '../trees/geometry.js'
export { v, tau }
const up = v(0, 1, 0),
  sphere = new SphereGeometry(1, 24, 18)
export function kit(tools) {
  const k = craft(tools)
  const material = (c) => (c?.isMaterial ? c : k.paint(c))
  function oval3(g, c, x, y, z, a, b = a, d = a) {
    const o = k.part(g, sphere, material(c), x, y, z)
    o.scale.set(a, b, d)
    return o
  }
  function bone(g, c, r1, r2 = r1) {
    const o = k.part(g, new CylinderGeometry(r2, r1, 1, 20, 14), material(c), 0, 0, 0)
    const p = o.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const u = p.getY(i) + 0.5
      const fold = c === shirt || c?.isMaterial || c === 0x1d1d23 || c === 0x1e2b40
      const a = Math.atan2(p.getX(i), p.getZ(i))
      const width =
        1 +
        Math.sin(Math.PI * u) * 0.088 +
        (fold
          ? 0.044 * Math.sin(32 * u + 2 * Math.cos(a)) + 0.027 * Math.cos(7 * a)
          : 0.056 * Math.sin(2 * Math.PI * u))
      p.setXYZ(i, p.getX(i) * width, p.getY(i), p.getZ(i) * width)
    }
    o.geometry.computeVertexNormals()
    return (a, b) => {
      o.position.lerpVectors(a, b, 0.5)
      const dir = b.clone().sub(a)
      o.scale.y = dir.length() + 0.002
      o.quaternion.setFromUnitVectors(up, dir.normalize())
    }
  }
  function block(g, r, z = 0, moving = false) {
    const o = k.solid(g, 0, 0.3, z, 0.01, 0.01, 0.01)
    Object.assign(o.userData, { radius: r, moving })
  }
  const footprint = canvas(128)
  wash(footprint, 64, 64, 63, '#27160db5')
  function shade(g, x, z, w, d, y = 0.004) {
    const plane = k.face(g, footprint, x, y, z, w, d)
    plane.material.depthWrite = false
    plane.rotation.x = -Math.PI / 2
  }
  return { ...k, oval3, bone, block, shade }
}
// Intersection of two spheres in the plane specified by the bend direction.
export function joint(a, b, pole, upper, lower) {
  const axis = b.clone().sub(a),
    length = Math.max(axis.length(), 1e-6)
  axis.normalize()
  const bend = pole.clone().addScaledVector(axis, -axis.dot(pole)).normalize()
  const along = Math.min(length, Math.max(0, (upper ** 2 - lower ** 2 + length ** 2) / (2 * length)))
  return a
    .clone()
    .addScaledVector(axis, along)
    .addScaledVector(bend, Math.sqrt(Math.max(0, upper ** 2 - along ** 2)))
}
const hair = 0x221e1c,
  skin = 0xd8a38b,
  shirt = 0xbab6c9
function head(g, k, role, h) {
  if (['father', 'rider', 'pusher'].includes(role)) return sculpt(g, k, role, h)
  const { frame, oval3, line } = k
  const old = role === 'father',
    woman = role === 'mother',
    girl = role === 'girl'
  const r = old ? 0.094 : woman ? 0.084 : role === 'rider' ? 0.085 : 0.081
  const a = frame(g, 'head-' + role, 0, h, 0)
  const skinTone = old ? 0xbf8e76 : skin
  // Sculpt both profiles continuously so the cheeks blend into the nose and chin.
  const face = oval3(a, portrait(role), 0, 0, 0, r, old ? 0.12 : woman ? 0.114 : 0.107, old ? 0.106 : 0.095)
  const geometry = (face.geometry = new SphereGeometry(1, 104, 80))
  const pos = geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i)
    const spot = (u, t, w, d) => Math.exp(-(((Math.abs(x) - u) / w) ** 2 + ((y - t) / d) ** 2))
    const jaw = Math.max(0, -y)
    const relief =
      (old ? 0.055 : 0.069) * spot(0.41, -0.14, 0.285, 0.206) -
      0.045 * spot(0.34, 0.04, 0.235, 0.134) +
      0.032 * spot(0.31, 0.17, 0.28, 0.108) +
      (old ? 0.124 : 0.092) * spot(0, -0.048, 0.123, 0.242) +
      (old ? 0.129 : 0.108) * spot(0, -0.212, 0.139, 0.107) +
      0.091 * spot(0.113, -0.203, 0.081, 0.067) -
      0.03 * spot(0.098, -0.228, 0.046, 0.026) +
      0.087 * spot(0, -0.36, 0.32, 0.155) +
      0.034 * spot(0, -0.347, 0.19, 0.032) +
      0.032 * spot(0, -0.394, 0.15, 0.027) -
      0.023 * spot(0.223, -0.349, 0.049, 0.051) +
      0.186 * spot(0, -0.624, 0.37, 0.172)
    pos.setXYZ(
      i,
      x * (1 - jaw * (old ? -0.046 : woman ? 0.143 : 0.09) - 0.045 * Math.max(0, y)),
      y,
      z + Math.max(z, 0) * (relief + jaw * 0.24 + 0.072 * x * x) - jaw * 0.06,
    )
  }
  geometry.computeVertexNormals()
  a.userData.expression = eyelids(face.material, role)
  for (const s of [-1, 1]) {
    oval3(a, skinTone, s * r, 0.001, -0.005, 0.012, 0.029, 0.017)
    oval3(a, 0xb17966, s * (r + 0.009), 0, 0.002, 0.008, 0.019, 0.01)
  }
  const edgeAt = (phi) => {
    const front = Math.max(0, Math.cos(phi))
    return (
      1.63 +
      (girl ? 0.94 : 0.78) * Math.max(0, -Math.cos(phi)) -
      (old ? 0.744 : woman ? 0.351 : 0.41) * front +
      0.013 * Math.sin(22 * phi) +
      front *
        (0.038 * Math.sin(3 * phi) + (old ? -0.063 * Math.sin(3 * phi) ** 2 : 0.021 * Math.sin(9 * phi)))
    )
  }
  k.cloth(
    a,
    painted(
      '#241d1b',
      (c, r) => {
        for (let i = 0; i < 450; i++) {
          const x = r() * 512
          stroke(c, i % 4 ? '#0d090852' : '#91745851', 0.5 + r() * 1.5, [
            [x, 0],
            [x + 4, 150],
            [x - 4, 376],
            [x + 5, 512],
          ])
        }
      },
      0.83,
    ),
    (u, t) => {
      const phi = u * tau,
        theta = t * edgeAt(phi)
      return [
        (r + 0.008) * Math.sin(theta) * Math.sin(phi),
        (old ? 0.128 : woman ? 0.123 : 0.117) * Math.cos(theta),
        (old ? 0.115 : 0.105) * Math.sin(theta) * Math.cos(phi),
      ]
    },
    94,
    24,
  )
  // Sweep individual tapered locks along the cranium, thinning at the temples.
  const locks = new Batch()
  const rand = random(174 + role.length)
  const height = old ? 0.128 : woman ? 0.123 : 0.117
  const depth = old ? 0.115 : 0.105
  // Curved locks sweep in clumps with finer, uneven ends at the hairline.
  for (let i = 0; i < 120; i++) {
    const phi = (i / 119 - 0.5) * 3.53
    const end = edgeAt(phi) + rand() * (old ? 0.028 : 0.076) + 0.028 * Math.sin(13 * phi)
    const lift = 0.002 + 0.004 * rand()
    const shade =
      old && rand() < 0.025 + 0.21 * Math.abs(phi) ** 2 ? 0x494343 : rand() < 0.36 ? 0x302927 : 0x1c1918
    const path = [],
      width = []
    // Parallel sections of the scalp instead of meridians meeting
    // at the crown. Lean the part slightly and feather each temple.
    // Close to the ears the front angle wraps across ±π. Short
    // temple strands follow the scalp directly, never around the ear.
    if (Math.abs(phi) > 1.27) {
      const from = end - 0.41
      for (let j = 0; j <= 5; j++) {
        const f = j / 5,
          angle = from + f * 0.41
        const a = phi + Math.sign(phi) * 0.095 * (1 - f)
        path.push(
          v(
            (r + 0.009) * Math.sin(angle) * Math.sin(a),
            (height + 0.001) * Math.cos(angle),
            (depth + 0.001) * Math.sin(angle) * Math.cos(a),
          ),
        )
        width.push(0.00038 + 0.00134 * Math.sin(Math.PI * f))
      }
      locks.tube(path, width, shade, 5)
      continue
    }
    const lateral = Math.sin(end) * Math.sin(phi)
    const front = Math.atan2(Math.sin(end) * Math.cos(phi), Math.cos(end))
    for (let j = 0; j <= 9; j++) {
      const f = j / 9,
        t = 1 - f
      const d = lift * Math.sin(Math.PI * f)
      const x =
        lateral * (1 - 0.18 * t) +
        (1 - lateral * lateral) * t * ((old ? 0.17 : woman ? -0.33 : 0.26) + 0.053 * Math.sin(6 * phi))
      const arc = Math.sqrt(1 - x * x)
      const angle = front * f - (old ? 0.91 : 0.33) * t + 0.03 * Math.sin(5 * f + phi) * Math.sin(Math.PI * f)
      path.push(
        v((r + 0.008 + d) * x, (height + d) * arc * Math.cos(angle), (depth + d) * arc * Math.sin(angle)),
      )
      width.push(0.00049 + 0.00185 * Math.sin(Math.PI * f) ** 0.58)
    }
    locks.tube(path, width, shade, 5)
  }
  if (woman) {
    for (let j = 0; j < 84; j++) {
      const phase = 1.19 + (j / 83) * (tau - 2.38)
      const point = (radius, y) => v(Math.sin(phase) * radius, y, Math.cos(phase) * radius - 0.009)
      locks.tube(
        [
          point(0.04, 0.105),
          point(0.074, 0.085),
          point(0.091, 0.057),
          point(0.098, 0.029),
          point(0.102, 0.002),
          point(0.105, -0.05),
          point(0.093, -0.092 + 0.01 * Math.sin(phase * 3) + 0.006 * Math.sin(j)),
        ],
        [0.004, 0.006, 0.007, 0.007, 0.008, 0.007, 0.001],
        j % 4 ? hair : 0x382923,
        7,
      )
    }
    oval3(a, hair, 0, -0.013, -0.059, 0.084, 0.107, 0.052)
  }
  locks.build(a, 'hair-' + role, { roughness: 0.82 })
  if (girl) {
    oval3(a, hair, 0, 0.04, -0.078, 0.062, 0.06, 0.052)
    const ponytail = frame(a, 'ponytail', 0, 0.061, -0.121)
    ponytail.rotation.x = -0.54
    const strands = new Batch()
    for (let i = 0; i < 30; i++) {
      const x = 0.024 * Math.sin(i * 2.4),
        z = 0.019 * Math.cos(i * 2.4)
      strands.tube(
        [
          v(x, 0, 0.014),
          v(x, 0.004, -0.042),
          v(x, -0.026, -0.085),
          v(x + 0.012, -0.102, -0.108),
          v(x + 0.02, -0.204, -0.094 + z),
          v(x + 0.022, -0.249 - 0.016 * Math.cos(i), -0.066 + z),
        ],
        [0.004, 0.009, 0.011, 0.011, 0.009, 0.001],
        i % 3 ? hair : 0x382c22,
        7,
      )
    }
    strands.build(ponytail, 'tresses')
    line(
      ponytail,
      hair,
      0.027,
      [0, 0, 0.012],
      [0, 0.002, -0.058],
      [0.011, -0.092, -0.104],
      [0.012, -0.236, -0.084],
    )

    oval3(a, 0xc82622, 0, 0.056, -0.13, 0.041, 0.042, 0.016)
  }
  return a
}
function textile(color, draw = () => {}) {
  return painted(
    color,
    (c, r) => {
      draw(c, r)
      for (let i = 0; i < 512; i += 3) {
        fill(c, '#faf3e71a', 0, i, 512, 0.8)
        fill(c, '#2119291f', i, 0, 0.82, 512)
        fill(c, '#251a200c', 0, i + 1, 512, 0.7)
      }
      for (let j = 0; j < 5000; j++)
        fill(c, r() > 0.5 ? '#ffefed20' : '#1b121524', r() * 512, r() * 512, 0.7, 1 + 3 * r())
    },
    0.96,
  )
}
export function fabric(role) {
  if (role === 'girl')
    return textile('#f3dfbd', (c, r) => {
      for (let i = 0; i < 145; i++)
        flower(c, r() * 512, r() * 512, 3 + r() * 3, i % 2 ? '#a93129' : '#315784')
    })
  if (role === 'pusher')
    return textile('#eee9db', (c) => {
      for (let i = 0; i < 512; i += 37) fill(c, '#193455', 0, i, 512, 17)
    })
  if (role === 'rider') return textile('#ac3024')
  const vest = role === 'father'
  return textile(vest ? '#1a2847' : '#adcedf', (c) => {
    const gap = vest ? 42 : 19
    if (vest)
      for (let y = 0; y < 512; y += 6)
        for (let x = 0; x < 512; x += 5) {
          stroke(c, '#b9c2cb31', 1, [
            [x, y],
            [x + 2, y + 4],
            [x + 4, y],
          ])
        }
    for (let j = 0; j < 512; j += gap) {
      for (const [offset, col, w] of [
        [0, vest ? '#8390a690' : '#4b89a6bd', 2],
        [4, '#f4ead357', 1],
      ]) {
        fill(c, col, j + offset, 0, w, 512)
        fill(c, col, 0, j + offset, 512, w)
      }
    }
  })
}
export function person(g, k, role, height, hip) {
  const { frame, oval3, bone } = k
  const dad = role === 'father',
    mom = role === 'mother',
    girl = role === 'girl',
    child = role === 'rider' || role === 'pusher'
  const cotton = dad ? textile('#bcb7ca') : null
  const suit = fabric(role),
    tone = dad ? 0xc49880 : role === 'pusher' ? 0xd9a68a : role === 'rider' ? 0xe2b495 : skin
  const torso = frame(g, 'torso-' + role, 0, hip, 0)
  const top = height * 0.33 - (child ? 0.036 : 0),
    w = height * (child ? 0.116 : 0.112)
  const silhouette = [
    [0.78, -0.11],
    [0.95, -0.064],
    [0.987, -0.025],
    [0.96, 0],
    [0.985, 0.048],
    [1, 0.085],
    [0.941, 0.13],
    [0.96, 0.17],
    [0.926, 0.2],
    [0.923, 0.25],
    [0.913, 0.32],
    [0.932, 0.39],
    [0.96, 0.47],
    [0.989, 0.55],
    [1, 0.624],
    [0.99, 0.69],
    [1, 0.76],
    [1, 0.84],
    [0.985, 0.89],
    [0.88, 0.946],
    [0.68, 0.977],
    [0.38, 1.02],
    [0, 1.02],
  ]
  const profile = []
  for (let i = 1; i < silhouette.length; i++) {
    const [a, b] = silhouette[i - 1],
      [x, y] = silhouette[i]
    const count = Math.ceil((y - b) * 53)
    for (let j = 0; j < count; j++) profile.push([a + ((x - a) * j) / count, b + ((y - b) * j) / count])
  }
  profile.push(silhouette.at(-1))
  const chest = k.pot(torso, 0, 0, 0, 0, profile)
  const points = chest.geometry.attributes.position
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      y = points.getY(i),
      z = points.getZ(i)
    const along = Math.atan2(x, z)
    const crease = Math.exp(-((y - 0.19) ** 2) / 0.028)
    const tension = Math.exp(-((y - 0.64 - 0.22 * Math.abs(x)) ** 2) / 0.022)
    const roll =
      0.043 * crease * Math.sin(45 * y + 3 * Math.cos(along * 2) + x) +
      0.019 * Math.sin(14 * along + y * 3) * Math.sin(y * Math.PI) +
      0.029 * Math.sin(34 * y + 3 * x) * Math.exp(-12 * (y - 0.2) ** 2) +
      tension * Math.abs(x) * 0.049 * Math.sin(47 * y - 15 * Math.abs(x) + 2 * z) +
      0.028 * Math.cos(9 * along + 6 * y) * Math.exp(-15 * (y - 0.45) ** 2)
    const belly = child ? 0.061 * Math.exp(-((y - 0.3) ** 2) / 0.066) : 0
    const drop = child || dad ? 0.029 * x * x * Math.max(0, (y - 0.74) / 0.26) : 0
    points.setXYZ(
      i,
      x * (1 + roll),
      y - drop,
      z * (1 + roll + belly + (z > 0 && mom ? 0.15 * Math.sin(Math.PI * y) : 0)),
    )
  }
  chest.geometry.computeVertexNormals()
  chest.scale.set(w, top, w * 0.67)
  chest.material = suit.isMaterial ? suit : k.paint(suit)
  const neck = top + 0.053
  if (dad || child) {
    const base = dad ? 0.055 : 0.037
    const throat = k.pot(torso, tone, 0, top, 0, [
      [base * 1.34, -0.019],
      [base * 1.22, 0.006],
      [base * 1.06, 0.025],
      [base, 0.047],
      [base * 0.96, 0.081],
      [base * 1.03, 0.108],
      [base * 1.1, 0.123],
    ])
    const pos = throat.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i)
      pos.setZ(i, pos.getZ(i) * 0.89 + y * (dad ? 0.23 : 0.16))
    }
    throat.geometry.computeVertexNormals()
    throat.userData.oldThroat = true
    throat.material = throat.material.clone()
    throat.material.color.multiplyScalar(0.76)
  } else k.drum(torso, tone, 0, neck, 0, w * 0.232, w * 0.292, 0.144).userData.oldThroat = true
  if (dad) {
    const band = k.drum(torso, shirt, 0, top + 0.018, 0, 0.062, 0.081, 0.043)
    band.scale.z = 1.05
  }
  const skull = head(torso, k, role, top + (dad ? 0.158 : child ? 0.119 : 0.145))
  skull.position.z = dad ? 0.038 : child ? 0.013 : 0.024
  if (dad) {
    // Taper the shirt front along the V instead of covering the checked vest.
    k.cloth(
      torso,
      cotton,
      (u, t) => [
        (u - 0.5) * 0.184 * (1 - t),
        top + 0.008 - t * 0.241,
        w * 0.67 * (1 - 0.12 * (2 * u - 1) ** 2 * (1 - t)) + 0.003 - 0.066 * (1 - t) ** 12,
      ],
      12,
      10,
    )
    for (const s of [-1, 1]) {
      k.line(
        torso,
        0x14203b,
        0.011,
        [s * 0.082, top + 0.008, 0.052],
        [s * 0.081, top - 0.038, 0.112],
        [s * 0.046, top - 0.105, 0.13],
        [0, top - 0.23, 0.131],
      )
      k.cloth(
        torso,
        k.paint(0xccc9da),
        (u, t) => [
          s * ((0.006 + 0.065 * u) * (1 - t) + 0.046 * t),
          top + 0.037 - 0.018 * u - t * (0.113 - 0.018 * u),
          0.069 + 0.085 * (1 - (1 - t) ** 3) - 0.009 * u,
        ],
        6,
        8,
      )
    }
    k.line(torso, 0x868192, 0.002, [0, top - 0.028, 0.128], [0, top - 0.089, 0.135], [0, top - 0.195, 0.136])
    for (const dy of [0.077, 0.145]) oval3(torso, 0xede9e1, 0, top - dy, 0.136, 0.006, 0.006, 0.003)
    for (let j = 0; j < 5; j++)
      oval3(torso, 0xa09279, 0, 0.014 + j * 0.072, w * 0.66 - 0.004 * Math.sin(j), 0.009, 0.009, 0.006)
    for (let j = 0; j < 6; j++) oval3(torso, 0x101d34, 0, j * 0.008 - 0.037, 0, w * 0.96, 0.007, w * 0.65)
  }
  if (child) {
    const trim = role === 'rider' ? 0x8d261c : 0x253753
    const band = k.pot(torso, trim, 0, top, 0, [
      [0.078, -0.012],
      [0.072, 0.001],
      [0.063, 0.008],
      [0.052, 0.012],
      [0.046, 0.011],
      [0.042, 0.006],
    ])
    band.scale.z = 0.82
  }
  if (mom) {
    const collar = k.ring(torso, 0x798e99, 0, top + 0.005, 0, 0.06, 0.009)
    collar.rotation.x = Math.PI / 2
    collar.scale.y = 0.91
    const band = k.drum(torso, 0x89aabe, 0, top + 0.009, 0, 0.059, 0.079, 0.037)
    band.scale.z = 0.96
    for (const s of [-1, 1])
      k.cloth(
        torso,
        k.paint(0x94b4c8),
        (u, t) => [
          s * ((0.005 + 0.076 * u) * (1 - t) + 0.061 * t),
          top + 0.025 - 0.019 * u - t * (0.11 - 0.019 * u),
          0.05 + 0.096 * t + 0.018 * Math.sin(t * Math.PI) - 0.021 * u,
        ],
        8,
        10,
      )
    for (let i = 0; i < 5; i++)
      oval3(torso, 0xdfe2db, 0, top * (0.2 + i * 0.16), w * 0.692, 0.006, 0.006, 0.005)
  }
  if (girl)
    for (const s of [-1, 1]) {
      const flap = oval3(torso, 0xfff9ea, s * 0.038, top - 0.008, 0.071, 0.037, 0.048, 0.009)
      flap.rotation.set(-0.88, 0.19 * s, 0.1 * s)
    }
  const pants = dad ? 0x1d1d23 : mom ? 0x1e2b40 : role === 'pusher' ? 0x1e382d : 0x1a2842
  oval3(
    g,
    girl ? suit : pants,
    0,
    hip - 0.015,
    0,
    w * (girl ? 0.77 : 0.92),
    w * (girl ? 0.48 : 0.61),
    w * (girl ? 0.43 : 0.63),
  )
  const arms = [],
    legs = []
  for (const side of [-1, 1]) {
    const sleeve = dad ? cotton : suit
    const arm = limb(g, k, role, side, false, w * (child ? 0.29 : 0.329), sleeve, tone)
    const pose = hand(g, k, role, side, tone)
    arms.push((target, pole = v(side * 0.53, -0.34, -1), pressure = 0) => {
      const from = v(side * w * 0.859, top * 0.865, 0)
        .applyEuler(torso.rotation)
        .add(torso.position)
      const wrist = pose(target, pressure)
      const mid = joint(from, wrist, pole, height * 0.182, height * 0.157)
      arm(from, mid, wrist)
    })
    const leg = limb(
      g,
      k,
      role,
      side,
      true,
      w * (child ? 0.486 : girl ? 0.433 : 0.54),
      girl ? suit : pants,
      tone,
    )
    const sock = girl ? bone(g, 0xfaf5e9, 0.033, 0.047) : null
    const shoe = frame(g, 'shoe-' + role, 0, 0, 0)
    const length = height * 0.077
    const sandal = role === 'rider'
    oval3(shoe, sandal ? 0x724425 : 0x19191d, 0, -0.029, length * 0.31, 0.054, 0.019, length)
    oval3(shoe, sandal ? tone : 0x212125, 0, -0.004, length * 0.27, 0.052, 0.043, length * 0.94)
    if (sandal) {
      for (const z of [-0.003, 0.061]) {
        k.cloth(
          shoe,
          k.paint(0x76452a),
          (u, t) => {
            const a = (u - 0.5) * 3.6
            return [
              0.054 * Math.sin(a),
              0.003 + 0.04 * Math.cos(a),
              z + 0.022 * (t - 0.5) + 0.009 * Math.sin(a) * side,
            ]
          },
          18,
          3,
        )
      }
      oval3(shoe, 0xc49957, side * 0.043, 0.028, 0.003, 0.007, 0.005, 0.01)
    }
    if (dad)
      for (let i = 0; i < 3; i++)
        k.line(
          shoe,
          0x535057,
          0.003,
          [-0.032, 0.031, 0.024 + i * 0.023],
          [0, 0.039, 0.026 + i * 0.023],
          [0.032, 0.031, 0.024 + i * 0.023],
        )
    legs.push((ankle, pole = v(0, 0, 1), bend) => {
      const from = v(side * w * 0.49, hip, 0)
      const mid = bend || joint(from, ankle, pole, height * 0.239, height * 0.24)
      leg(from, mid, ankle)
      if (sock) sock(ankle, ankle.clone().lerp(mid, 0.42))
      shoe.position.copy(ankle)
      shoe.rotation.y = side * (child ? 0.11 : mom ? 0.33 : 0.165)
      shoe.scale.x = child ? 0.76 : 0.95
      shoe.rotation.x = role === 'rider' ? 0.24 + 0.065 * side : 0
    })
  }
  return { torso, skull, arms, legs, suit }
}
