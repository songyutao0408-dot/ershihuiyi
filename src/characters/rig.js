import { CylinderGeometry, MeshStandardMaterial, SphereGeometry } from 'three'
import { craft, painted, flower } from '../interiors/craft.js'
import { fill, oval, stroke, canvas, wash } from '../textures/paint.js'
import { v, tau } from '../trees/geometry.js'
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
const hair = 0x201b1a,
  skin = 0xdca37a,
  shirt = 0xbab6c9
function faceTexture(role, closed = false) {
  const old = role === 'father',
    kid = !old && role !== 'mother'
  return painted(old ? '#ca8d66' : '#e1a882', (c) => {
    // The +Z meridian of a Three.js sphere is at u=1/4.
    c.translate(128, 256)
    for (const s of [-1, 1]) {
      c.save()
      c.scale(s, 1)
      wash(c, 40, 23, 31, kid ? '#dc533665' : '#b6483a4d')
      wash(c, 27, -10, 26, '#672e2059')
      wash(c, 21, 11, 14, '#ffe3b579')
      wash(c, 8, 23, 9, '#924430a3')
      wash(c, 53, 54, 34, '#86433055')
      stroke(c, '#392421', old ? 7 : 4, [
        [11, -25],
        [24, -31],
        [38, -31],
        [46, -26],
      ])
      c.lineCap = 'round'
      if (closed)
        stroke(c, '#512c23', 3, [
          [15, -4],
          [28, -2],
          [40, -5],
        ])
      else {
        c.save()
        c.translate(28, -6)
        c.scale(1, kid ? 1.12 : 0.86)
        c.beginPath()
        c.moveTo(-14, 1)
        c.quadraticCurveTo(-2, -11, 14, -1)
        c.quadraticCurveTo(1, 9, -14, 1)
        c.fillStyle = '#f3dfc7'
        c.fill()
        c.save()
        c.clip()
        oval(c, '#39241d', -1, -1, 6.4, 7.5)
        oval(c, '#150f0d', -1, -1, 4)
        oval(c, '#fff5de', -3, -3, 1.75)
        c.restore()
        stroke(c, '#3c251e', 2.65, [
          [-13, 0],
          [-7, -4],
          [0, -5],
          [8, -4],
          [14, -1],
        ])
        stroke(c, '#915442', 1.5, [
          [-11, -6],
          [-4, -9],
          [6, -9],
          [12, -6],
        ])
        c.restore()
      }
      if (old) {
        stroke(c, '#875138', 1.8, [
          [16, 3],
          [30, 6],
          [42, 3],
        ])
        stroke(c, '#9f5f41', 2, [
          [14, 24],
          [23, 34],
          [28, 50],
        ])
        stroke(c, '#844933', 1, [
          [42, -6],
          [51, -10],
        ])
      }
      c.restore()
    }
    if (old)
      for (const y of [-51, -62, -72])
        stroke(c, '#995839ac', 1.7, [
          [-38, y],
          [0, y + 4],
          [38, y],
        ])
    stroke(c, '#853d30', 4, [
      [-18, 43],
      [-10, 47],
      [1, 48],
      [13, 46],
      [19, 42],
    ])
    stroke(c, '#b96653', 2, [
      [-9, 51],
      [3, 53],
      [11, 50],
    ])
  })
}
function head(g, k, role, h) {
  const { frame, oval3, line } = k
  const old = role === 'father',
    woman = role === 'mother',
    girl = role === 'girl'
  const r = old ? 0.111 : woman ? 0.097 : 0.091
  const a = frame(g, 'head-' + role, 0, h, 0)
  const skinTone = old ? 0xc98962 : skin
  // Sculpt both profiles continuously so the cheeks blend into the nose and chin.
  const face = oval3(a, faceTexture(role), 0, 0, 0, r, 0.126, 0.111)
  const geometry = (face.geometry = new SphereGeometry(1, 72, 56))
  const pos = geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i)
    const spot = (u, t, w, d) => Math.exp(-(((Math.abs(x) - u) / w) ** 2 + ((y - t) / d) ** 2))
    const jaw = Math.max(0, -y)
    const relief =
      0.083 * spot(0.4, -0.14, 0.235, 0.19) -
      0.074 * spot(0.33, 0.04, 0.195, 0.1) +
      0.056 * spot(0.31, 0.17, 0.28, 0.096) +
      0.15 * spot(0, -0.036, 0.117, 0.24) +
      0.159 * spot(0, -0.144, 0.144, 0.094) +
      0.07 * spot(0.12, -0.16, 0.062, 0.066) +
      0.09 * spot(0, -0.31, 0.29, 0.13) +
      0.14 * spot(0, -0.55, 0.29, 0.16)
    pos.setXYZ(i, x * (1 - jaw * (old ? 0.19 : 0.245)), y, z + Math.max(z, 0) * (relief + jaw * 0.2))
  }
  geometry.computeVertexNormals()
  const open = face.material,
    closed = faceTexture(role, true)
  a.userData.blink = (shut) => {
    face.material = shut ? closed : open
  }
  for (const s of [-1, 1]) {
    oval3(a, skinTone, s * r, 0.001, -0.005, 0.016, 0.033, 0.019)
    oval3(a, 0xa85f48, s * (r + 0.009), 0, 0.002, 0.008, 0.019, 0.01)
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
      0.62,
    ),
    (u, t) => {
      const phi = u * tau,
        front = Math.max(0, Math.cos(phi))
      const edge =
        1.63 +
        0.6 * Math.max(0, -Math.cos(phi)) -
        (old ? 0.83 : 0.52) * front +
        0.016 * Math.sin(22 * phi) +
        front * 0.083 * Math.sin(3 * phi)
      const theta = t * edge
      return [
        (r + 0.008) * Math.sin(theta) * Math.sin(phi),
        0.137 * Math.cos(theta),
        0.121 * Math.sin(theta) * Math.cos(phi),
      ]
    },
    50,
    18,
  )
  if (old) {
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.014,
        z = 0.086 - 0.007 * Math.abs(i)
      line(
        a,
        i % 3 ? hair : 0x433936,
        0.008,
        [x, 0.088, z],
        [x * 0.96, 0.132 - 0.003 * Math.abs(i), 0.015],
        [x * 0.96, 0.107, -0.05],
      )
    }
  } else {
    for (let i = -6; i <= 6; i++) {
      const x = i * 0.012
      oval3(
        a,
        hair,
        x,
        0.072,
        0.084 - 0.031 * (i / 6) ** 2,
        0.017,
        0.042 + (woman || girl ? 0 : 0.012 * Math.sin(i)),
        0.017,
      ).rotation.x = -0.3
    }
  }
  if (woman) {
    oval3(a, hair, 0, -0.012, -0.061, 0.107, 0.138, 0.077)
    for (const s of [-1, 1]) oval3(a, hair, s * 0.09, -0.026, -0.005, 0.027, 0.108, 0.074)
  }
  if (girl) {
    const ponytail = frame(a, 'ponytail', 0, 0.063, -0.126)
    ponytail.rotation.x = -0.66
    line(
      ponytail,
      hair,
      0.027,
      [0, 0, 0.012],
      [0, 0.002, -0.058],
      [0.011, -0.092, -0.104],
      [0.012, -0.236, -0.084],
    )
    oval3(ponytail, hair, 0.012, -0.22, -0.086, 0.028, 0.058, 0.029)
    oval3(a, 0xc82622, 0, 0.056, -0.13, 0.041, 0.042, 0.016)
  }
  return a
}
export function fabric(role) {
  if (role === 'girl')
    return painted('#f3dfbd', (c, r) => {
      for (let i = 0; i < 145; i++)
        flower(c, r() * 512, r() * 512, 3 + r() * 3, i % 2 ? '#a93129' : '#315784')
    })
  if (role === 'pusher')
    return painted('#eee9db', (c) => {
      for (let i = 0; i < 512; i += 37) fill(c, '#193455', 0, i, 512, 17)
    })
  if (role === 'rider') return 0xb4271d
  const vest = role === 'father'
  return painted(vest ? '#1a2847' : '#adcedf', (c) => {
    const gap = vest ? 42 : 19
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
  const suit = fabric(role),
    tone = dad ? 0xc98962 : skin
  const torso = frame(g, 'torso-' + role, 0, hip, 0)
  const top = height * 0.33 - (child ? 0.036 : 0),
    w = height * 0.112
  const chest = k.pot(torso, 0, 0, 0, 0, [
    [0.78, -0.11],
    [0.92, 0.02],
    [0.87, 0.28],
    [0.99, 0.69],
    [1, 0.88],
    [0.9, 0.96],
    [0.38, 1.02],
    [0, 1.02],
  ])
  const points = chest.geometry.attributes.position
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      y = points.getY(i),
      z = points.getZ(i)
    const along = Math.atan2(x, z)
    const roll =
      0.03 * Math.sin(17 * along + y * 3) * Math.sin(y * Math.PI) +
      0.034 * Math.sin(34 * y + 3 * x) * Math.exp(-12 * (y - 0.2) ** 2)
    points.setXYZ(i, x * (1 + roll), y, z * (1 + roll))
  }
  chest.geometry.computeVertexNormals()
  chest.scale.set(w, top, w * 0.67)
  chest.material = suit.isMaterial ? suit : k.paint(suit)
  const neck = top + 0.043
  k.drum(torso, tone, 0, neck, 0, 0.051, 0.056, 0.13)
  const skull = head(torso, k, role, top + 0.146)
  skull.position.z = dad ? 0.043 : 0.024
  if (dad) {
    // Taper the shirt front along the V instead of covering the checked vest.
    k.cloth(
      torso,
      k.paint(shirt),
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
          top + 0.028 - 0.018 * u - t * (0.11 - 0.018 * u),
          0.049 + 0.092 * t + 0.018 * Math.sin(Math.PI * t) - 0.012 * u,
        ],
        6,
        8,
      )
    }
    for (let j = 0; j < 5; j++)
      oval3(torso, 0xa09279, 0, 0.014 + j * 0.072, w * 0.66 - 0.004 * Math.sin(j), 0.009, 0.009, 0.006)
    for (let j = 0; j < 6; j++) oval3(torso, 0x101d34, 0, j * 0.008 - 0.037, 0, w * 0.96, 0.007, w * 0.65)
  }
  if (!dad && !girl) {
    const collar = k.ring(
      torso,
      mom ? 0x798e99 : role === 'pusher' ? 0x183051 : 0x922312,
      0,
      top + 0.005,
      0,
      0.06,
      0.009,
    )
    collar.rotation.x = Math.PI / 2
    collar.scale.y = 0.91
  }
  if (girl)
    for (const s of [-1, 1]) oval3(torso, 0xfff8e6, s * 0.041, top - 0.006, 0.076, 0.041, 0.035, 0.025)
  const pants = dad ? 0x1d1d23 : mom ? 0x1e2b40 : role === 'pusher' ? 0x1e382d : 0x1a2842
  oval3(g, girl ? suit : pants, 0, hip - 0.015, 0, w * 0.92, w * 0.61, w * 0.63)
  const arms = [],
    legs = []
  for (const side of [-1, 1]) {
    const sleeve = dad ? shirt : suit
    const radius = w * 0.32
    const upper = bone(g, sleeve, radius * 1.1, radius * 0.87),
      lower = bone(g, dad ? shirt : tone, radius * 0.9, radius * 0.6)
    const bare = child || girl ? bone(g, tone, radius * 0.84, radius * 0.81) : null
    const shoulder = oval3(g, sleeve, 0, 0, 0, radius * 1.13, radius * 1.2, radius * 1.1)
    const elbow = oval3(g, dad ? shirt : tone, 0, 0, 0, radius * 0.89)
    const cuff = mom || dad ? bone(g, sleeve, radius * 0.94, radius * 0.93) : null
    const palm = frame(g, 'hand-' + role + (side < 0 ? '-right' : '-left'), 0, 0, 0)
    oval3(palm, tone, 0, 0, 0, 0.033, 0.027, 0.05)
    oval3(palm, tone, -side * 0.028, 0, 0.013, 0.015, 0.018, 0.03)
    for (let i = -1; i < 3; i++)
      oval3(palm, tone, (i - 0.5) * 0.014, -0.004, 0.038, 0.008, 0.013, 0.026 - Math.abs(i) * 0.003)
    arms.push((target, pole = v(side * 0.53, -0.34, -1)) => {
      const from = v(side * w * 0.95, top * 0.877, 0)
        .applyEuler(torso.rotation)
        .add(torso.position)
      const mid = joint(from, target, pole, height * 0.184, height * 0.18)
      shoulder.position.copy(from)
      elbow.position.copy(mid)
      if (bare) {
        const split = from.clone().lerp(mid, 0.57)
        upper(from, split)
        bare(split, mid)
      } else upper(from, mid)
      lower(mid, target)
      if (cuff) cuff(mid.clone().lerp(target, mom ? 0.03 : 0.86), mid.clone().lerp(target, mom ? 0.23 : 1))
      palm.position.copy(target)
      palm.quaternion.setFromUnitVectors(v(0, 0, 1), target.clone().sub(mid).normalize())
    })
    const thigh = bone(g, girl ? suit : pants, w * 0.5, w * 0.39),
      shin = bone(g, child || girl ? tone : pants, w * 0.378, w * (child || girl ? 0.23 : 0.32))
    const knee = oval3(g, child || girl ? tone : pants, 0, 0, 0, w * 0.38)
    const sock = girl ? bone(g, 0xfaf5e9, 0.039, 0.049) : null
    const shoe = frame(g, 'shoe-' + role, 0, 0, 0)
    const length = height * 0.078
    const sandal = role === 'rider'
    oval3(shoe, sandal ? 0x724425 : 0x19191d, 0, -0.029, length * 0.31, 0.054, 0.019, length)
    oval3(shoe, sandal ? tone : 0x212125, 0, -0.004, length * 0.27, 0.052, 0.043, length * 0.94)
    if (sandal) for (const z of [0, 0.064]) oval3(shoe, 0x693a20, 0, 0.012, z, 0.054, 0.036, 0.02)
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
      thigh(from, mid)
      shin(mid, ankle)
      knee.position.copy(mid)
      if (sock) sock(ankle, ankle.clone().lerp(mid, 0.42))
      shoe.position.copy(ankle)
    })
  }
  return { torso, skull, arms, legs, suit }
}
