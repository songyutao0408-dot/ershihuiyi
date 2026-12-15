import { CHARACTERS as C, SWING as S, MODEL } from '../layout.js'
import { person, v } from './rig.js'

export function boys(root, k) {
  const swing = root.getObjectByName('swing'),
    pivot = swing.getObjectByName('swing-pivot')
  const { rider: r, pusher: p } = C.boys
  const seatTop = S.seatHeight - S.branchFrom + MODEL.seat.thickness / 2
  // The two ropes run along local Y. Local -Z of the branch points southwest.
  const seat = k.frame(pivot, 'rider', 0, seatTop, 0, Math.PI)
  const rider = person(seat, k, 'rider', r.height, 0.07)
  const back = k.frame(swing, 'pusher', S.hang, 0, p.behind, Math.PI)
  const brother = person(back, k, 'pusher', p.height, 0.65)
  k.block(seat, 0.175, 0, true)
  k.block(back, 0.159, 0, true)
  k.shade(back, 0, 0, 0.67, 0.59)
  for (const [i, s] of [-1, 1].entries()) {
    brother.legs[i](v(s * 0.117, 0.048, s * 0.105))
  }
  brother.skull.rotation.set(-0.038, -0.115, -0.06)
  rider.skull.rotation.set(-0.027, -0.335, 0.048)
  return () => {
    const angle = pivot.rotation.x
    const phase = Math.max(0, Math.min(1, 0.56 - angle * 10))
    const reach = phase * phase * (3 - 2 * phase)
    const retreat = Math.max(0, -Math.sin(angle) * 1.21 - 0.17)
    back.position.z = p.behind + retreat
    brother.torso.rotation.set(0.124 + 0.36 * reach - 0.2 * retreat, 0.092 * (1 - reach), -0.032)
    rider.torso.rotation.set(-0.075 + 0.23 * angle, 0.064, 0.028)
    for (const [i, s] of [-1, 1].entries()) {
      rider.arms[i](v((s * S.ropeGap) / 2, 0.417 + 0.028 * s, 0), v(0.38 * s, -1, 0.24))
      const kick = 0.38 + angle * 0.94 + s * 0.116
      rider.legs[i](
        v(s * 0.091, -0.222 + 0.249 * (1 - Math.cos(kick)), 0.246 + 0.249 * Math.sin(kick)),
        null,
        v(s * 0.079, 0.026, 0.246),
      )
      const target = back.worldToLocal(seat.localToWorld(v(s * 0.089, 0.288, -0.082)))
      const hand = v(s * 0.142, 0.696 + s * 0.038, 0.235 + s * 0.026).lerp(target, reach)
      brother.arms[i](hand, v(s * 0.58, -1, -0.12), 0.82 * (1 - reach))
    }
  }
}
