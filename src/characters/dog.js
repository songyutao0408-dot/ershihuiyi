import { CHARACTERS as C, KITCHEN } from '../layout.js'
import { person, v } from './rig.js'
import { painted } from '../interiors/craft.js'
import { stroke } from '../textures/paint.js'
import { Batch, tint } from '../trees/geometry.js'
import { coat, earShell } from './coat.js'
import { CatmullRomCurve3, MathUtils } from 'three'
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
  man.skull.rotation.set(0.389, -0.884, -0.086, 'YXZ')
  const g = frame(root, 'dog', d.x, 0, d.z, (d.rot * Math.PI) / 180)
  g.scale.setScalar(d.scale)
  block(g, 0.172)
  k.shade(g, 0, 0.02, 0.81, 1.04)
  k.shade(g, 0, -0.036, 0.57, 0.61)
  for (const s of [-1, 1]) k.shade(g, 0.071 * s, 0.195, 0.18, 0.29)
  // The white blaze follows the chest all the way into the throat.
  const coatMap = painted('#f3e5cb', (ctx, r) => {
    for (let j = 0; j < 12500; j++) {
      const x = r() * 512,
        y = r() * 512
      stroke(ctx, j % 2 ? '#61351236' : '#fffbeb9a', 1, [
        [x, y],
        [x + 3 * Math.sin(x * 0.08), y + 7],
      ])
    }
  }).map
  const gold = (f) => tint(0xc6823c, 1.15 + 0.18 * f)
  coat(
    g,
    'dog-chest',
    [
      [0.015, -0.076, 0.012, 0.015],
      [0.05, -0.076, 0.103, 0.132],
      [0.16, -0.065, 0.143, 0.176],
      [0.29, -0.018, 0.129, 0.159],
      [0.392, 0.021, 0.148, 0.173],
      [0.484, 0.064, 0.126, 0.128],
      [0.554, 0.077, 0.093, 0.102],
      [0.587, 0.082, 0.065, 0.066],
    ],
    (p, f) => gold(f).lerp(tint(cream, 1.19), MathUtils.smoothstep(f, 0.62, 0.9)),
    true,
    coatMap,
  )
  const ears = [],
    eyes = []
  for (const s of [-1, 1]) {
    const haunch = coat(
      g,
      'haunch',
      [
        [0.009, -0.084, 0.015, 0.018],
        [0.044, -0.081, 0.074, 0.115],
        [0.118, -0.05, 0.09, 0.157],
        [0.184, -0.034, 0.083, 0.138],
        [0.264, -0.066, 0.055, 0.068],
        [0.292, -0.075, 0.004, 0.004],
      ],
      (p, f) => gold(f).multiplyScalar(0.88),
      true,
      coatMap,
    )
    haunch.position.x = s * 0.099
    oval3(g, 0xb77735, s * 0.12, 0.067, 0.002, 0.047, 0.053, 0.155)
    oval3(g, cream, s * 0.119, 0.041, 0.119, 0.048, 0.039, 0.086)
    const leg = coat(
      g,
      'foreleg',
      [
        [0.024, 0.173, 0.031, 0.035],
        [0.084, 0.16, 0.031, 0.039],
        [0.194, 0.138, 0.034, 0.039],
        [0.255, 0.115, 0.041, 0.05],
        [0.349, 0.094, 0.061, 0.081],
        [0.406, 0.084, 0.05, 0.061],
        [0.457, 0.078, 0.012, 0.022],
      ],
      (p, f) => gold(f).lerp(tint(cream, 1.15), 1 - MathUtils.smoothstep(p.y, 0.087, 0.139)),
      true,
      coatMap,
    )
    leg.position.x = s * 0.074
    oval3(g, cream, s * 0.073, 0.029, 0.199, 0.047, 0.029, 0.079)
    for (let j = -1; j <= 1; j++)
      oval3(
        g,
        0xf5e7c4,
        s * 0.073 + j * 0.023,
        0.022,
        0.256 - 0.008 * Math.abs(j),
        0.014,
        0.018,
        0.032 - 0.003 * Math.abs(j),
      )
  }
  const neck = coat(
    g,
    'throat',
    [
      [0, 0, 0.086, 0.092],
      [0.23, 0, 0.132, 0.129],
      [0.64, 0, 0.119, 0.124],
      [1, 0, 0.082, 0.086],
    ],
    (p, f) => gold(f).lerp(tint(cream, 1.17), MathUtils.smoothstep(f, 0.6, 0.91)),
    true,
    coatMap,
  )
  const head = frame(g, 'dog-head', 0, 0.652, 0.111)
  coat(
    head,
    'dog-profile',
    [
      [-0.13, 0.003, 0.005, 0.005],
      [-0.103, 0.006, 0.079, 0.087],
      [-0.048, 0.003, 0.116, 0.122],
      [0.014, 0, 0.115, 0.112],
      [0.073, -0.008, 0.105, 0.091],
      [0.089, -0.013, 0.093, 0.067],
      [0.102, -0.018, 0.075, 0.051],
      [0.139, -0.024, 0.061, 0.041],
      [0.178, -0.028, 0.052, 0.04],
      [0.202, -0.028, 0.033, 0.026],
      [0.206, -0.028, 0.002, 0.002],
    ],
    (p, f) => gold(f).lerp(tint(cream, 1.16), MathUtils.smoothstep(p.z - 0.072 * f, 0.087, 0.164)),
    false,
    coatMap,
  )
  oval3(head, black, 0, -0.017, 0.198, 0.035, 0.023, 0.024)
  for (const s of [-1, 1]) {
    oval3(head, 0x100e11, s * 0.021, -0.013, 0.215, 0.008, 0.006, 0.006)
    oval3(head, 0xf4d4a0, s * 0.027, -0.048, 0.15, 0.033, 0.02, 0.04)
    for (let j = 0; j < 3; j++)
      oval3(head, 0x826040, s * (0.038 + j * 0.008), -0.039 - j * 0.005, 0.194 - 0.008 * j, 0.0019)
    for (let i = 0; i < 3; i++) {
      const x = 0.045 + i * 0.005
      line(
        head,
        0x9b794e,
        0.00046,
        [s * x, -0.044 - i * 0.005, 0.18 - i * 0.007],
        [s * (x + 0.032), -0.048 - i * 0.006, 0.186 - i * 0.011],
        [s * (x + 0.059), -0.058 - i * 0.008, 0.179 - i * 0.014],
      )
    }
    oval3(head, 0xd79a4b, s * 0.054, 0.056, 0.075, 0.023, 0.011, 0.017)
  }
  line(head, black, 0.002, [0, -0.028, 0.212], [0, -0.054, 0.2], [0, -0.067, 0.186])
  const jaw = frame(head, 'pant', 0, -0.066, 0.062)
  oval3(jaw, cream, 0, -0.006, 0.055, 0.058, 0.027, 0.086)
  oval3(jaw, black, 0, 0.01, 0.066, 0.052, 0.016, 0.078)
  oval3(jaw, 0xc66161, 0, 0.008, 0.115, 0.031, 0.012, 0.057)
  line(jaw, 0xa33d42, 0.0014, [0, 0.019, 0.102], [0, 0.02, 0.123], [0, 0.016, 0.146])
  for (const s of [-1, 1]) {
    const ear = frame(head, 'dog-ear', s * 0.072, 0.089, -0.031)
    ear.rotation.z = -s * 0.31
    earShell(ear, s)
    ear.rotation.y = s * 0.34
    ears.push(ear)
    const eye = frame(head, 'dog-eye', s * 0.057, 0.034, 0.091)
    oval3(eye, 0x57341d, 0, 0, 0, 0.02, 0.016, 0.012)
    oval3(eye, black, 0, 0, 0.006, 0.013, 0.012, 0.009)
    oval3(eye, 0xfff4ce, -0.004, 0.006, 0.015, 0.003)
    eye.rotation.y = s * 0.48
    line(eye, black, 0.0025, [-0.021, 0, 0.001], [0, 0.015, 0.004], [0.021, 0, 0.001])
    eyes.push(eye)
  }
  const tail = frame(g, 'wag', 0, 0.127, -0.152)
  const curl = new Batch()
  const path = new CatmullRomCurve3([
    v(),
    v(0, 0.054, -0.108),
    v(0.01, 0.171, -0.194),
    v(0.018, 0.254, -0.166),
    v(0.014, 0.27, -0.109),
    v(0.009, 0.253, -0.067),
    v(0, 0.204, -0.045),
  ]).getPoints(36)
  curl.tube(
    path,
    path.map((_, i) => 0.037 + 0.014 * Math.sin((Math.PI * i) / 36) - 0.036 * (i / 36) ** 5),
    (i) => tint(0xc38136, 1).lerp(tint(cream, 1), MathUtils.smoothstep(i, 21, 29)),
    14,
  )
  curl.build(tail, 'tail-coat', { map: coatMap })
  let touch = -5,
    response = 0
  return {
    get nuzzle() {
      return response
    },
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
      response = 0.6 * rub + 0.4 * nuzzle
      head.position.set(
        -0.066 + 0.03 * rub,
        0.648 + 0.005 * Math.sin(3 * t) - 0.087 * rub - 0.031 * nuzzle,
        0.123 + 0.043 * nuzzle,
      )
      head.rotation.set(-0.59 + 0.53 * rub + 0.16 * nuzzle, -0.18 - 0.016 * rub, 0.09 * nuzzle)
      neck.position.set(0, 0.402, 0.045)
      const axis = head.position.clone().sub(neck.position)
      neck.scale.y = axis.length()
      neck.quaternion.setFromUnitVectors(v(0, 1), axis.normalize())
      jaw.rotation.x = 0.28 + 0.104 * Math.sin(8 * t) - 0.19 * rub
      eyes.forEach(
        (e) =>
          (e.scale.y = 1 - 0.91 * Math.max(rub, MathUtils.smoothstep(Math.cos(t * 1.6 + 2), 0.984, 1))),
      )
      ears.forEach(
        (e, i) =>
          (e.rotation.x = -0.08 - 1.22 * rub - 0.17 * (1 - rub) * Math.max(0, Math.sin(2 * t + i)) ** 36),
      )
      tail.rotation.y = 0.49 * Math.sin(5 * t) + rub * 0.74 * Math.sin(elapsed * 11)
      man.torso.rotation.set(0.148 + 0.145 * rub, -0.053 - 0.046 * nuzzle, 0.098 + 0.082 * rub)
      man.arms[0](
        father.worldToLocal(head.localToWorld(v(0, 0.121, 0.006))),
        v(-0.61, -0.23, -1),
        0.16 + 0.19 * rub + 0.59 * nuzzle,
      )
      man.arms[1](v(0.143, 0.8, 0.04), v(0.62, 0.04, -1))
      return elapsed < 4.2
    },
  }
}
