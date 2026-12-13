import { PIGPEN as P } from '../layout.js'
import { painted } from '../interiors/craft.js'
import { oval, random, stroke } from '../textures/paint.js'
import { tau, v } from './rig.js'
import { Batch } from '../trees/geometry.js'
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
    const body = oval3(g, hide, 0, y, -0.029, 0.251, 0.25, 0.465)
    oval3(g, hide, 0, y - 0.083, 0.036, 0.227, 0.185, 0.336)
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
        oval3(
          g,
          0x2b2322,
          foot.position.x,
          0.062,
          foot.position.z + (lying ? 0.131 : 0.021),
          0.064,
          0.044,
          0.077,
        )
      }
    const head = frame(g, 'snout-' + pose, 0, y + 0.009, 0.311)
    oval3(head, hide, 0, 0, 0.041, 0.188, 0.189, 0.215)
    oval3(head, hide, 0, -0.035, 0.21, 0.099, 0.111, 0.166)
    oval3(head, 0xb68177, 0, -0.036, 0.353, 0.082, 0.064, 0.028)
    const ears = []
    for (const s of [-1, 1]) {
      oval3(head, 0x251918, s * 0.032, -0.034, 0.38, 0.013, 0.022, 0.006)
      oval3(head, 0x140e0c, s * 0.127, 0.025, 0.167, 0.012)
      const ear = frame(head, 'floppy-ear', s * 0.105, 0.119, 0.034)
      oval3(ear, 0x28201f, s * 0.045, -0.062, 0.071, 0.093, 0.143, 0.045).rotation.x = -0.65
      oval3(ear, 0x352e2d, s * 0.051, -0.126, 0.113, 0.066, 0.081, 0.027).rotation.z = s * 0.32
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
      tail.rotation.z = lying ? 0 : Math.sin(t * 6) * 0.82
      if (lying) {
        body.scale.y = 0.243 + 0.008 * Math.sin(t * 2.1)
        ears[0].rotation.x = -0.58 * Math.max(0, Math.sin(t * 1.26)) ** 28
      }
    }
  })
  return (t) => animate.forEach((fn) => fn(t))
}
