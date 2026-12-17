import { PIGPEN as P } from '../layout.js'
import { painted } from '../interiors/craft.js'
import { oval, random, stroke } from '../textures/paint.js'
import { tau, v } from './rig.js'
import { coat, earShell } from './coat.js'
import { Batch, tint } from '../trees/geometry.js'
export function pigs(root, k) {
  const pen = root.getObjectByName('pigpen')
  const { frame, oval3, line, drum } = k
  const r = random(422),
    scatter = new Batch()
  const trough = pen.getObjectByName('trough')
  k.box(trough, 0x9a835b, 0, 0.115, 0, 0.242, 0.025, 0.597)
  for (let j = 0; j < 220; j++) {
    const x = 5.42 + r() * 1.57,
      z = 3.61 + r() * 1.85,
      h = x > P.shed.x0 ? 0.039 : 0.017
    if (j % 4 === 0 && h < 0.02) scatter.oval(v(x, h, z), 0.021, 0.002, 0.03, 0x37241c)
    else
      scatter.tube(
        [v(x, h, z), v(x + 0.111 * r() - 0.05, h + 0.004, z + r() * 0.11 - 0.05)],
        0.0028,
        j % 3 ? 0xc99653 : 0x957144,
        3,
      )
  }
  scatter.build(pen, 'pig-straw')
  for (const [x, z] of [
    [5.61, 4.22],
    [5.84, 4.55],
    [5.69, 3.79],
  ]) {
    const puddle = oval3(pen, 0x584439, x, 0.016, z, 0.185, 0.004, 0.114)
    puddle.material = puddle.material.clone()
    puddle.material.roughness = 0.12
  }
  const hide = painted('#332e2c', (c, r) => {
    for (let i = 0; i < 4700; i++) {
      const x = r() * 512,
        y = r() * 512
      stroke(c, i % 3 ? '#0f0d0a83' : '#7a6e6273', 1, [
        [x, y],
        [x + 4, y + 7],
      ])
    }
  })
  const muddy = painted('#382f2a', (c, r) => {
    for (let i = 0; i < 240; i++) oval(c, '#674a30b7', r() * 512, 514 - 265 * r(), r() * 18, r() * 27)
  })
  const animate = P.pigs.map(({ x, z, rot, pose }) => {
    const lying = pose === 'lie',
      g = frame(pen, 'pig-' + pose, x, 0, z, (rot * Math.PI) / 180)
    const y = lying ? 0.266 : 0.443
    const skin = (p, f) => tint(0xfff8f7, 1.2 + 0.47 * f)
    const body = coat(
      g,
      'pig-back',
      [
        [-0.495, 0, 0.01, 0.01],
        [-0.457, 0.002, 0.124, 0.136],
        [-0.318, 0.003, 0.214, 0.224],
        [-0.114, 0, 0.247, 0.258],
        [0.068, -0.014, 0.253, 0.264],
        [0.234, -0.004, 0.222, 0.224],
        [0.346, 0.004, 0.175, 0.183],
        [0.41, 0, 0.082, 0.096],
        [0.428, 0, 0.002, 0.002],
      ],
      skin,
      false,
      hide.map,
    )
    body.position.y = y
    for (const s of [-1, 1])
      for (const end of [-1, 1]) {
        const hip = oval3(g, hide, s * 0.132, y - 0.083, end * 0.261, 0.114, 0.195, 0.149)
        const foot = oval3(
          g,
          muddy,
          s * 0.144,
          lying ? 0.097 : 0.182,
          end * 0.285,
          0.071,
          lying ? 0.065 : 0.168,
          lying ? 0.153 : 0.078,
        )
        if (lying) hip.rotation.x = -end * 0.59
        for (const toe of [-1, 1])
          oval3(
            g,
            0x322b28,
            foot.position.x + 0.034 * toe,
            0.061,
            foot.position.z + (lying ? 0.131 : 0.025),
            0.029,
            0.042,
            0.077,
          ).rotation.y = toe * 0.142
      }
    const head = frame(g, 'snout-' + pose, 0, y + 0.009, 0.311)
    coat(
      head,
      'pig-face',
      [
        [-0.117, 0, 0.08, 0.096],
        [-0.024, 0, 0.179, 0.184],
        [0.063, -0.006, 0.19, 0.2],
        [0.143, -0.019, 0.172, 0.169],
        [0.182, -0.034, 0.149, 0.141],
        [0.214, -0.041, 0.131, 0.127],
        [0.267, -0.051, 0.095, 0.09],
        [0.32, -0.043, 0.079, 0.077],
        [0.355, -0.036, 0.073, 0.066],
      ],
      skin,
      false,
      hide.map,
    )
    for (let j = 0; j < 3; j++) {
      const z = 0.196 + j * 0.023
      const y = 0.104 - j * 0.02
      line(head, 0x4c413a, 0.0045, [-0.081, y - 0.028, z], [0, y, z + 0.005], [0.081, y - 0.028, z])
    }
    oval3(head, 0xa4736a, 0, -0.036, 0.354, 0.085, 0.066, 0.027)
    line(head, 0x271e1d, 0.005, [-0.074, -0.081, 0.301], [0, -0.118, 0.324], [0.074, -0.081, 0.301])
    const ears = []
    for (const s of [-1, 1]) {
      oval3(head, 0x80554d, s * 0.032, -0.034, 0.376, 0.019, 0.028, 0.007)
      oval3(head, 0x251918, s * 0.032, -0.034, 0.38, 0.013, 0.022, 0.006)
      oval3(head, 0x140e0c, s * 0.127, 0.025, 0.167, 0.012)
      const ear = frame(head, 'floppy-ear', s * 0.105, 0.119, 0.034)
      earShell(ear, s, true)
      ears.push(ear)
    }
    const tail = frame(g, 'curled-tail', 0, y + 0.095, -0.431)
    const curl = Array.from({ length: 23 }, (_, j) => [
      0.044 * Math.sin((j * tau) / 13),
      0.044 * (1 - Math.cos((j * tau) / 13)),
      -j * 0.006,
    ])
    line(tail, 0x4a3531, 0.011, ...curl)
    return (t) => {
      head.rotation.x = lying ? 0.102 : 0.54 + 0.114 * Math.sin(3 * t)
      head.rotation.y = lying ? -0.11 : 0.065 * Math.sin(t * 1.45)
      tail.rotation.z = lying ? 0 : Math.sin(t * 6) * 0.82
      if (lying) {
        body.scale.y = 0.985 + 0.027 * Math.sin(t * 2.1)
        ears[0].rotation.x = -0.58 * Math.max(0, Math.sin(t * 1.26)) ** 28
      }
    }
  })
  return (t) => animate.forEach((fn) => fn(t))
}
