import { BufferGeometry, Float32BufferAttribute, Quaternion } from 'three'
import { Batch, v, tau, tint } from '../trees/geometry.js'

// A ring profile runs from the shoulder/hip (0) through the joint (1)
// to the wrist/ankle (2). A doubled edge gives the fabric a turned hem.
function profile(role, leg) {
  const short = role === 'rider' || role === 'pusher',
    dress = role === 'girl'
  if (leg)
    return [
      [-0.13, 0],
      [-0.09, 0.72],
      [0, 0.94],
      [0.18, 1],
      [0.36, 0.97],
      [0.61, 0.88],
      ...(short || dress
        ? [
            [0.74, 0.86],
            [0.76, 0.9],
            [0.81, 0.89],
            [0.82, 0.68, 1],
            [0.9, 0.66],
          ]
        : [
            [0.72, 0.85],
            [0.81, 0.8],
            [0.87, 0.86],
            [0.92, 0.78],
          ]),
      [1, short || dress ? 0.65 : 0.8],
      [1.08, short || dress ? 0.58 : 0.81],
      [1.18, short || dress ? 0.63 : 0.77],
      [1.33, short || dress ? 0.65 : 0.8],
      ...(short || dress
        ? [
            [1.53, 0.53],
            [1.67, 0.42],
            [1.83, 0.36],
            [1.95, 0.38],
          ]
        : [
            [1.5, 0.76],
            [1.7, 0.71],
            [1.79, 0.67],
            [1.84, 0.73],
            [1.89, 0.67],
            [1.94, 0.72],
            [1.96, 0.71],
            [1.965, 0.38, 1],
          ]),
      [2, 0.36],
      [2.04, 0],
    ]
  const dad = role === 'father',
    mom = role === 'mother'
  return [
    [-0.27, 0],
    [-0.24, 0.55],
    [-0.16, 0.94],
    [-0.04, 1.11],
    [0.11, 1.17],
    [0.27, 1.12],
    [0.39, 1.06],
    ...(short || dress
      ? [
          [0.47, 1.04],
          [0.49, 1.09],
          [0.56, 1.06],
          [0.565, 0.76, 1],
          [0.68, 0.77],
          [0.84, 0.67],
        ]
      : [
          [0.54, 1.03],
          [0.7, 0.98],
          [0.77, 1.02],
          [0.83, 0.91],
          [0.89, 1.02],
        ]),
    [1, short || dress ? 0.64 : 0.93],
    ...(dad
      ? [
          [1.1, 0.98],
          [1.18, 0.9],
          [1.24, 0.97],
          [1.46, 0.9],
          [1.58, 0.86],
          [1.67, 0.91],
          [1.74, 0.84],
          [1.8, 0.91],
          [1.84, 0.71],
          [1.86, 0.75],
          [1.98, 0.73],
          [1.99, 0.48, 1],
        ]
      : [
          ...(mom
            ? [
                [1.05, 1.04],
                [1.08, 1],
                [1.1, 1.07],
                [1.2, 1.03],
                [1.21, 0.77, 1],
              ]
            : [
                [1.1, 0.69],
                [1.2, 0.73],
              ]),
          [1.32, 0.72],
          [1.48, 0.65],
          [1.72, 0.52],
          [1.91, 0.43],
        ]),
    [2, 0.46],
    [2.075, 0],
  ]
}

export function limb(g, k, role, side, leg, radius, fabric, skin) {
  const rings = profile(role, leg),
    n = 20,
    stride = n + 1
  const geo = new BufferGeometry()
  const pos = new Float32BufferAttribute(new Float32Array(rings.length * stride * 3), 3)
  const uv = [],
    index = [],
    section = [],
    colors = []
  let boundary = 0
  for (const [j, [t, width, change]] of rings.entries()) {
    if (change) boundary = j
    for (let i = 0; i <= n; i++) {
      const a = (i * tau) / n
      // Bias folds toward the inside of the joint, and let them run
      // diagonally into the cuff rather than forming parallel hoops.
      const seamSide = Math.cos(a) * side
      const ridge = t + 0.054 * seamSide + 0.025 * Math.sin(3 * a + side)
      const pinch = Math.exp(-((t - 1) ** 2) / 0.077) + 0.62 * Math.exp(-((t - 1.75) ** 2) / 0.042)
      const cuff = !leg && role === 'mother' && t >= 1.05 && t <= 1.21
      const fold = boundary
        ? 0
        : 0.028 * Math.sin(5 * a + 2 * t + side) +
          0.013 * Math.sin(9 * a - 3 * t) +
          pinch * (0.074 * Math.sin(31 * ridge) + 0.037 * Math.cos(15 * ridge + a * 2))
      const shade = boundary
        ? 1
        : (cuff ? 1.12 : 1) * (1 + Math.min(0, fold) * 2.1) * (1 - 0.13 * Math.max(0, seamSide) ** 36)
      colors.push(shade, shade, shade)
      // Vary the section through the calf or forearm and compress at the joint.
      const muscle = Math.exp(-((t - (leg ? 1.39 : 1.26)) ** 2) / 0.048)
      const joint = Math.exp(-((t - 1) ** 2) / 0.014)
      const taper = Math.exp(-((t - 1.83) ** 2) / 0.028)
      const r =
        radius *
        width *
        (1 +
          fold +
          muscle * (0.048 - 0.062 * Math.sin(a)) +
          0.048 * joint * Math.sin(a) -
          0.033 * taper * Math.cos(a) ** 2)
      section.push([Math.cos(a) * r * (leg ? 0.93 : 0.91), Math.sin(a) * r])
      uv.push((i / n) * 0.5, 1 - 0.55 * t)
      const q = j * stride + i
      if (i < n && j < rings.length - 1)
        index.push(q, q + 1, q + stride, q + 1, q + stride + 1, q + stride)
    }
  }
  geo.setAttribute('position', pos)
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.setIndex(index)
  const seam = boundary * n * 6
  geo.addGroup(0, seam, 0)
  geo.addGroup(seam, index.length - seam, 1)
  const cloth = (fabric.isMaterial ? fabric : k.paint(fabric)).clone()
  cloth.vertexColors = true
  cloth.roughness = 0.94
  const mesh = k.part(g, geo, [cloth, k.paint(skin)], 0, 0, 0)
  mesh.name = (leg ? 'leg-' : 'arm-') + role + (side < 0 ? '-right' : '-left')
  const cache = [v(), v(), v()]
  const center = v(),
    axis = v(),
    bin = v(),
    normal = v(),
    rot = new Quaternion()
  return (a, b, c) => {
    if (cache[0].equals(a) && cache[1].equals(b) && cache[2].equals(c)) return
    cache[0].copy(a)
    cache[1].copy(b)
    cache[2].copy(c)
    const start = b.clone().sub(a).normalize(),
      end = c.clone().sub(b).normalize()
    const turn = new Quaternion().setFromUnitVectors(start, end)
    const x = v(1, 0, 0).addScaledVector(start, -start.x).normalize()
    const y = v().crossVectors(start, x)
    const bend = leg ? 0.29 : 0.26
    const before = b.clone().lerp(a, bend),
      after = b.clone().lerp(c, bend)
    for (const [j, [t]] of rings.entries()) {
      const s = Math.min(1, Math.max(0, (t - 1 + bend) / (2 * bend)))
      if (s === 0) center.lerpVectors(a, b, t)
      else if (s === 1) center.lerpVectors(b, c, t - 1)
      else
        center
          .copy(before)
          .multiplyScalar((1 - s) ** 2)
          .addScaledVector(b, 2 * s * (1 - s))
          .addScaledVector(after, s * s)
      rot.identity().slerp(turn, s)
      axis.copy(x).applyQuaternion(rot)
      bin.copy(y).applyQuaternion(rot)
      for (let i = 0; i <= n; i++) {
        const q = j * stride + i,
          [u, w] = section[q]
        normal.copy(center).addScaledVector(axis, u).addScaledVector(bin, w)
        pos.setXYZ(q, normal.x, normal.y, normal.z)
      }
    }
    pos.needsUpdate = true
    geo.computeVertexNormals()
    const normals = geo.attributes.normal
    for (let j = 0; j < rings.length; j++) {
      const i = j * stride
      normal
        .fromBufferAttribute(normals, i)
        .add(axis.fromBufferAttribute(normals, i + n))
        .normalize()
      for (const q of [i, i + n]) normals.setXYZ(q, normal.x, normal.y, normal.z)
    }
    geo.computeBoundingSphere()
  }
}

// Keep the contact point in the parent frame. The wrist ends at the heel
// of the palm. Fingers curl around a vertical rope or a horizontal stick.
export function hand(parent, k, role, side, tone) {
  const palm = k.frame(parent, 'hand-' + role + (side < 0 ? '-right' : '-left'), 0, 0, 0)
  const b = new Batch(),
    grip = role === 'rider' || (role === 'girl' && side < 0)
  const size = role === 'father' ? 1 : role === 'mother' ? 0.92 : role === 'rider' ? 0.76 : 0.82
  const skin = tint(tone, 1),
    warm = tint(tone, 0.91)
  const wrist = v()
  const fingers = []
  function digit(points, radii) {
    const p = points.map(([x, y, z]) => v(side * x, y, z))
    const rings = [],
      widths = []
    p.forEach((q, i) => {
      if (i) {
        rings.push(p[i - 1].clone().lerp(q, 0.56))
        widths.push((radii[i - 1] + radii[i]) * 0.464)
      }
      rings.push(q)
      widths.push(radii[i] * (i && i < p.length - 1 ? 1.034 : 1))
    })
    b.tube(rings, widths, tone, 12)
    const tip = p.at(-1),
      r = radii.at(-1)
    b.oval(tip, r, r, r, skin, 9)
  }
  if (grip) {
    b.oval(v(side * 0.024, 0, -0.01), 0.017, 0.039, 0.034, skin, 12)
    for (let i = 0; i < 4; i++) {
      const h = (i - 1.5) * 0.017
      const reach = [0.019, 0.023, 0.021, 0.016][i]
      digit(
        [
          [0.025, h, -0.006],
          [0.025, h, 0.011],
          [0.013, h, 0.024],
          [-0.006, h, 0.025],
          [-reach, h + 0.002, 0.013],
          [-reach - 0.001, h + 0.003, 0.002 + i * 0.001],
        ],
        [0.01, 0.01, 0.009, 0.009, 0.008, 0.007],
      )
    }
    digit(
      [
        [0.023, 0.006, -0.024],
        [0.007, 0.024, -0.027],
        [-0.016, 0.028, -0.016],
        [-0.024, 0.022, 0.006],
      ],
      [0.016, 0.014, 0.011, 0.009],
    )
    wrist.set(side * 0.026, -0.024, -0.032)
    if (role === 'girl') palm.rotation.x = Math.PI / 2
  } else {
    b.oval(v(0, 0.005, 0), 0.039, 0.019, 0.052, skin, 14)
    b.oval(v(0, 0.006, -0.039), 0.029, 0.021, 0.031, warm, 12)
    for (let i = 0; i < 4; i++) {
      fingers.push(b.points.length / 3)
      const x = (i - 1.5) * 0.017,
        l = [0.062, 0.069, 0.063, 0.048][i]
      const curl = (role === 'father' ? 0.03 : 0.01) * [0.93, 1, 1.08, 1.15][i]
      digit(
        [
          [x, 0.006, 0.019],
          [x, 0.007, 0.035],
          [x * 1.12, 0.004, 0.034 + l * 0.43],
          [x * 1.18, -curl * 0.4, 0.035 + l * 0.79],
          [x * 1.15, -curl, 0.033 + l],
        ],
        [0.011, 0.01, 0.009, 0.008, 0.0068],
      )
      b.oval(v(side * x, 0.009, 0.032), 0.0109, 0.0095, 0.014, warm, 9)
      b.oval(
        v(side * x * 1.16, 0.006 - curl * 0.78, 0.027 + l),
        0.005,
        0.002,
        0.006,
        tint(0xf5c7ac, 0.9),
        7,
      )
    }
    fingers.push(b.points.length / 3)
    digit(
      [
        [-0.019, 0, -0.025],
        [-0.035, -0.004, -0.007],
        [-0.049, -0.012, 0.017],
        [-0.051, -0.014, 0.036],
      ],
      [0.018, 0.016, 0.012, 0.009],
    )
    wrist.set(0, 0.006, -0.046)
    if (role === 'mother') palm.rotation.set(0.716, -side * 0.12, 0)
    if (role === 'father')
      palm.rotation.set(side < 0 ? 0.42 : 1.54, side < 0 ? -1.07 : 0.1, side < 0 ? 0.16 : -0.62)
    if (role === 'pusher') palm.rotation.set(-1.23, 0, side * 0.12)
    if (role === 'girl') palm.rotation.x = 0.21
  }
  const mesh = b.build(palm, 'fingers-' + role, { roughness: 0.85 })
  if (!grip && !(role === 'father' && side > 0) && role !== 'girl') {
    // Bake a flexed shape once, including the nails and normals. The
    // palm, thumb and wrist stay anchored to the moving prop.
    const geo = mesh.geometry,
      flexed = geo.clone(),
      p = flexed.attributes.position
    for (let i = 0; i < 4; i++) {
      const curl = [0.76, 0.91, 1, 1.08][i] * (role === 'mother' ? 0.21 : 0.53)
      for (let j = fingers[i]; j < fingers[i + 1]; j++) {
        const z = p.getZ(j) - 0.035
        if (z <= 0) continue
        const a = curl * Math.min(1, z / 0.058)
        const y = p.getY(j) - 0.006
        p.setY(j, 0.006 + y * Math.cos(a) - z * Math.sin(a))
        p.setZ(j, 0.035 + z * Math.cos(a) + y * Math.sin(a))
      }
    }
    flexed.computeVertexNormals()
    geo.morphAttributes.position = [p]
    geo.morphAttributes.normal = [flexed.attributes.normal]
    mesh.updateMorphTargets()
  }
  palm.scale.setScalar(size)
  wrist.multiplyScalar(size).applyEuler(palm.rotation)
  return (target, pressure = 0) => {
    if (mesh.morphTargetInfluences) mesh.morphTargetInfluences[0] = pressure
    palm.position.copy(target)
    return target.clone().add(wrist)
  }
}
