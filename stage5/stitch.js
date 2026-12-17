import { Batch, v, tint, tau } from '../src/trees/geometry.js'
import { CHARACTERS } from '../src/layout.js'
import { CatmullRomCurve3, Euler } from 'three'
const { sin, cos, PI } = Math
export function stitch(torso, id) {
  const cloth = new Batch(),
    dad = id === 'father',
    mom = id === 'mother',
    girl = id === 'girl',
    kid = !dad && !mom && !girl
  const top = (kid ? CHARACTERS.boys : CHARACTERS)[id].height * 0.33 - (kid ? 0.036 : 0)
  const line = (fn, n, thick, c) =>
    cloth.tube(
      Array.from({ length: n + 1 }, (_, j) => fn(j / n)),
      thick,
      c,
      5,
    )
  if (dad || mom) {
    for (const s of [-1, 1]) {
      const flap = (u, t) =>
        dad
          ? v(
              s * ((0.006 + 0.065 * u) * (1 - t) + 0.046 * t),
              top + 0.037 - 0.018 * u - t * (0.113 - 0.018 * u),
              0.069 + 0.085 * (1 - (1 - t) ** 3) - 0.009 * u + 0.001,
            )
          : v(
              s * ((0.005 + 0.076 * u) * (1 - t) + 0.061 * t),
              top + 0.025 - 0.019 * u - t * (0.11 - 0.019 * u),
              0.05 + 0.096 * t + 0.018 * sin(t * PI) - 0.021 * u + 0.001,
            )
      for (const h of [0.025, 0.975]) {
        line((t) => flap(h, t), 24, 0.00085, dad ? 0xa49daf : 0x7998a9)
        for (let j = 0; j < 28; j++)
          line(
            (u) => flap(h < 0.5 ? 0.071 : 0.929, (j + 0.67 * u) / 28),
            1,
            0.00036,
            dad ? 0xe5e0e2 : 0xccd9d7,
          )
      }
      if (dad) {
        const rim = new CatmullRomCurve3([
          v(0.082 * s, top + 0.008, 0.052),
          v(0.081 * s, top - 0.038, 0.112),
          v(0.046 * s, top - 0.105, 0.13),
          v(0, top - 0.23, 0.131),
        ])
        for (let i = 0; i < 97; i++) {
          const f = i / 97,
            center = rim.getPoint(f),
            along = rim.getTangent(f)
          const right = v(1, 0, 0).cross(along).normalize(),
            up = along.clone().cross(right)
          line(
            (t) =>
              center
                .clone()
                .addScaledVector(right, 0.01146 * cos(tau * t))
                .addScaledVector(up, 0.01146 * sin(tau * t)),
            12,
            0.00094,
            tint(0x303d53, 0.86 + 0.16 * sin(i * 2)),
          )
        }
      }
    }
    for (let j = 0; j < 5; j++) {
      const y = dad ? 0.014 + j * 0.072 : top * (0.2 + j * 0.16),
        z = dad ? 0.12714 - 0.004 * sin(j) + 0.0058 : 0.12246 + 0.00485
      for (const s of [-1, 1]) cloth.oval(v(0.00185 * s, y, z), 0.0012, 0.00115, 0.0006, 0x504234, 7)
      line((t) => v(0.0037 * t - 0.00185, y, z + 0.00062), 3, 0.00054, dad ? 0xb6a179 : 0xe2ded5)
    }
  } else if (kid) {
    const col = id === 'rider' ? 0xb34030 : 0x394e64
    for (let i = 0; i < 112; i++) {
      const a = (tau * i) / 112
      line(
        (t) =>
          v(
            sin(a) * (0.0784 - 0.006 * t),
            top - 0.012 + 0.013 * t,
            cos(a) * (0.0784 - 0.006 * t) * 0.82,
          ),
        3,
        0.00057,
        col,
      )
    }
    for (const y of [0.008, 0.011])
      line((t) => v(0.063 * sin(t * tau), top + y, 0.063 * 0.82 * cos(t * tau)), 88, 0.00061, col)
  } else {
    for (const s of [-1, 1]) {
      const offset = v(0.038 * s, top - 0.008, 0.071)
      line(
        (t) =>
          v(0.037 * sin(t * tau), 0.048 * cos(t * tau), 0.001)
            .applyEuler(new Euler(-0.88, 0.19 * s, 0.1 * s))
            .add(offset),
        68,
        0.0012,
        0xe4d5bc,
      )
    }
  }
  return cloth.build(torso, 'kin_seam_' + id, { roughness: 0.91 })
}
