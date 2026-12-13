import { MathUtils, MeshBasicMaterial, PointLight, Vector3, Color, Float32BufferAttribute } from 'three'
import { KITCHEN as K } from '../layout.js'
import { random } from '../textures/paint.js'
import { lathe } from '../well/pump.js'
import { soundBellows } from '../audio/bellows.js'

export const period = 0.86
// Time is in seconds. A queue of consecutive pulls needs only two timestamps.
export function airFlow() {
  let start = -Infinity,
    end = -Infinity,
    initial = 0
  return {
    pull(t) {
      if (t >= end) {
        initial = Math.exp((end - t) * 2.1)
        start = end = t
      }
      const delay = end - t
      end += period
      return delay
    },
    sample(t) {
      const age = t - start,
        rest = t - end
      const phase = rest < 0 ? (age / period) % 1 : 0
      const shift = Math.sin(phase * Math.PI) ** 2
      const previous = age >= period ? 1 : initial
      const heat =
        rest >= 0
          ? Math.exp(-rest * 2.1)
          : previous * (1 - MathUtils.smoothstep(phase, 0, 0.46)) +
            MathUtils.smoothstep(phase, 0.5, 0.86) -
            0.28 * shift
      return { shift, heat, active: rest < 2.8 }
    },
  }
}
function tongues(g, k) {
  const geometry = lathe([
    [0.01, 0],
    [0.035, 0.14],
    [0.032, 0.33],
    [0.016, 0.65],
    [0.007, 0.85],
    [0, 1],
  ])
  const colors = [],
    p = geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i)
    const color = new Color(y < 0.36 ? 0xfff7a6 : y < 0.7 ? 0xffa215 : 0xec3802)
    colors.push(...color.multiplyScalar(y < 0.36 ? 2 : 1.12).toArray())
    p.setX(i, p.getX(i) + 0.019 * Math.sin(y * 6) * y)
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  const mat = new MeshBasicMaterial({ vertexColors: true })
  const flames = []
  for (let i = 0; i < 9; i++) {
    const o = k.part(g, geometry, mat, (i - 4) * 0.039, 0.282, -0.055 - (i % 3) * 0.046)
    o.name = 'flame'
    o.castShadow = o.receiveShadow = false
    o.userData.skipAO = true
    flames.push(o)
  }
  return flames
}
export function fire(root, k, invalidate) {
  const stove = root.getObjectByName('stove')
  const slide = root.getObjectByName('bellows-slide'),
    home = slide.position.x
  const r = random(471),
    flow = airFlow()
  const glow = new PointLight(0xff741e, 0, 1.85)
  glow.name = 'firelight'
  glow.position.set(0, 0.398, 0.106)
  stove.add(glow)
  const embers = k.paint(0x442116).clone()
  embers.emissive.setHex(0xe53006)
  for (let i = 0; i < 44; i++) {
    const o = k.drum(
      stove,
      0x31241e,
      ((i % 8) - 3.5) * 0.048,
      0.269 + r() * 0.009,
      -0.025 - Math.floor(i / 8) * 0.052,
      0.02 + r() * 0.012,
      0.026,
      0.029,
      7,
    )
    o.rotation.z = r() - 0.5
    if (i % 3) o.material = embers
  }
  const flames = tongues(stove, k)
  function update(time, reduced, visible) {
    const { heat, shift, active } = flow.sample(time)
    const t = reduced ? 0 : time
    slide.position.x = home + K.bellows.stroke * shift
    glow.intensity = (0.43 + heat * 1.12) * (1 + 0.07 * Math.sin(19 * t) + 0.06 * Math.sin(31 * t))
    embers.emissiveIntensity = 1.07 + heat * 1.34
    flames.forEach((o, i) => {
      const wave = Math.sin(t * 14 + i * 2.1)
      o.scale.y =
        (0.149 + heat * 0.055) *
        (0.86 + 0.11 * wave + 0.09 * Math.sin(22 * t + i)) *
        (1.13 - 0.086 * Math.abs(i - 4))
      o.rotation.z = wave * 0.17
      o.rotation.y = t * 3 + i
    })
    return active || (visible && !reduced)
  }
  return {
    update,
    pull(time) {
      soundBellows(flow.pull(time), period)
      invalidate()
    },
    targets(pos, add) {
      if (
        pos &&
        (pos.x > K.rect.x1 - K.wall ||
          pos.x < K.rect.x0 + K.wall ||
          pos.z < K.rect.z0 + K.wall ||
          pos.z > K.rect.z1 - K.wall)
      )
        return
      for (const y of [-0.15, 0, 0.15])
        add('bellows', '拉风箱', slide.localToWorld(new Vector3(0, y, 0)), 1.84)
    },
  }
}
