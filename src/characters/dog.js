import { CHARACTERS as C, KITCHEN } from '../layout.js'
import { person, v } from './rig.js'
import { painted } from '../interiors/craft.js'
import { stroke } from '../textures/paint.js'
import { MathUtils } from 'three'
const cream = 0xeedab0,
  black = 0x241912
export function companions(root, k) {
  const { frame, oval3, line, block } = k
  const f = C.father,
    d = C.dog
  const father = frame(root, 'father', f.x, 0, f.z, (f.rot * Math.PI) / 180)
  const man = person(father, k, 'father', f.height, 0.873)
  block(father, 0.19)
  for (const s of [-1, 1]) k.shade(father, s * 0.139, 0.04, 0.25, 0.43)
  for (const [i, s] of [-1, 1].entries()) man.legs[i](v(s * 0.139, 0.048, s * 0.032))
  oval3(father, 0xd4d3cd, 0.146, 0.829, 0.088, 0.018, 0.008, 0.004).rotation.z = 0.3
  man.skull.rotation.set(0.33, -0.35, 0.09)
  const g = frame(root, 'dog', d.x, 0, d.z, (d.rot * Math.PI) / 180)
  g.scale.setScalar(d.scale)
  block(g, 0.172)
  k.shade(g, 0, 0.02, 0.81, 1.04)
  k.shade(g, 0, -0.036, 0.57, 0.61)
  for (const s of [-1, 1]) k.shade(g, 0.071 * s, 0.195, 0.18, 0.29)
  const fur = painted('#bb7936', (c, r) => {
    for (let i = 0; i < 4200; i++) {
      const x = r() * 512,
        y = r() * 512
      stroke(c, i % 3 ? '#64381b33' : '#fbe99757', 1.2, [
        [x, y],
        [x + 4, y + 11],
      ])
    }
  })
  oval3(g, fur, 0, 0.304, -0.006, 0.146, 0.267, 0.163).rotation.x = 0.35
  oval3(g, cream, 0, 0.316, 0.094, 0.114, 0.225, 0.096).rotation.x = 0.19
  const ears = [],
    eyes = []
  for (const s of [-1, 1]) {
    oval3(g, fur, s * 0.106, 0.134, -0.062, 0.092, 0.132, 0.156)
    oval3(g, fur, s * 0.12, 0.067, 0.002, 0.047, 0.053, 0.155)
    oval3(g, cream, s * 0.119, 0.041, 0.119, 0.048, 0.039, 0.086)
    oval3(g, fur, s * 0.072, 0.22, 0.137, 0.046, 0.191, 0.046).rotation.x = -0.09
    oval3(g, cream, s * 0.073, 0.066, 0.159, 0.036, 0.067, 0.04)
    oval3(g, cream, s * 0.073, 0.029, 0.199, 0.047, 0.029, 0.079)
    for (let j = -1; j <= 1; j++) oval3(g, 0xf5e7c4, s * 0.073 + j * 0.023, 0.025, 0.251, 0.016, 0.019, 0.031)
  }
  const neck = k.bone(g, fur, 0.115, 0.088)
  const head = frame(g, 'dog-head', 0, 0.652, 0.111)
  oval3(head, fur, 0, 0, 0, 0.121, 0.13, 0.127)
  oval3(head, cream, 0, -0.027, 0.106, 0.074, 0.05, 0.102)
  oval3(head, black, 0, -0.017, 0.198, 0.041, 0.032, 0.023)
  for (const s of [-1, 1]) {
    oval3(head, 0x100e11, s * 0.021, -0.013, 0.215, 0.008, 0.006, 0.006)
    oval3(head, 0xf4d4a0, s * 0.027, -0.048, 0.15, 0.043, 0.032, 0.046)
    for (let j = 0; j < 3; j++)
      oval3(head, 0x826040, s * (0.038 + j * 0.008), -0.039 - j * 0.005, 0.192 - 0.004 * j, 0.0026)
    oval3(head, 0xd79a4b, s * 0.054, 0.06, 0.087, 0.025, 0.014, 0.021)
  }
  const jaw = frame(head, 'pant', 0, -0.066, 0.062)
  oval3(jaw, cream, 0, -0.006, 0.055, 0.058, 0.027, 0.086)
  oval3(jaw, black, 0, 0.01, 0.066, 0.052, 0.016, 0.078)
  oval3(jaw, 0xc66161, 0, 0.008, 0.115, 0.031, 0.012, 0.057)
  for (const s of [-1, 1]) {
    const ear = frame(head, 'dog-ear', s * 0.072, 0.089, -0.031)
    ear.rotation.z = -s * 0.31
    const outer = k.drum(ear, 0xba7835, 0, 0.051, 0, 0.005, 0.062, 0.136, 18)
    outer.scale.z = 0.51
    const inside = k.drum(ear, 0x81492e, 0, 0.049, 0.016, 0.002, 0.039, 0.094, 18)
    inside.scale.z = 0.38
    ears.push(ear)
    const eye = frame(head, 'dog-eye', s * 0.057, 0.034, 0.105)
    oval3(eye, 0x57341d, 0, 0, 0, 0.02, 0.016, 0.012)
    oval3(eye, black, 0, 0, 0.006, 0.014, 0.014, 0.01)
    oval3(eye, 0xfff4ce, -0.004, 0.006, 0.015, 0.004)
    eyes.push(eye)
    line(
      head,
      0x885127,
      0.006,
      [s * 0.036, 0.058, 0.103],
      [s * 0.067, 0.063, 0.087],
      [s * 0.083, 0.055, 0.077],
    )
  }
  const tail = frame(g, 'wag', 0, 0.127, -0.152)
  line(
    tail,
    0xb97731,
    0.041,
    [0, 0, 0],
    [0, 0.054, -0.108],
    [0, 0.171, -0.194],
    [0, 0.254, -0.166],
    [0, 0.27, -0.109],
  )
  line(tail, cream, 0.033, [0, 0.269, -0.111], [0, 0.253, -0.064], [0, 0.206, -0.056])
  let touch = -5
  return {
    pet(t) {
      touch = t
    },
    targets(pos, add) {
      if (pos.x <= KITCHEN.rect.x1 && pos.z >= KITCHEN.rect.z0 && pos.z <= KITCHEN.rect.z1) return
      add('pet', '摸摸大黄', head.getWorldPosition(v()), 2.25)
    },
    update(time, reduced) {
      const elapsed = time - touch,
        t = reduced ? 0 : time
      const rub = MathUtils.smoothstep(elapsed, 0, 0.36) * (1 - MathUtils.smoothstep(elapsed, 3.2, 4.15))
      const nuzzle = rub * (0.5 - 0.5 * Math.cos(elapsed * 6.4))
      head.position.set(
        -0.066 + 0.03 * rub,
        0.648 + 0.005 * Math.sin(3 * t) - 0.087 * rub - 0.031 * nuzzle,
        0.123 + 0.043 * nuzzle,
      )
      head.rotation.set(-0.59 + 0.53 * rub + 0.16 * nuzzle, -0.18 - 0.016 * rub, 0.09 * nuzzle)
      neck(v(0, 0.421, 0.052), head.position)
      jaw.rotation.x = 0.28 + 0.104 * Math.sin(8 * t) - 0.19 * rub
      eyes.forEach(
        (e) => (e.scale.y = 1 - 0.91 * Math.max(rub, MathUtils.smoothstep(Math.cos(t * 1.6 + 2), 0.984, 1))),
      )
      ears.forEach((e) => (e.rotation.x = -0.08 - 1.22 * rub))
      tail.rotation.y = 0.49 * Math.sin(5 * t) + rub * 0.74 * Math.sin(elapsed * 11)
      man.torso.rotation.set(0.122 + 0.16 * rub, 0, 0.114 + 0.085 * rub)
      man.arms[0](father.worldToLocal(head.localToWorld(v(0, 0.121, 0.006))), v(-0.61, -0.23, -1))
      man.arms[1](v(0.13, 0.824, 0.042), v(0.62, 0.04, -1))
      return elapsed < 4.2
    },
  }
}
