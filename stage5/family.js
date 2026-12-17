import { stitch } from './stitch.js'
import { skin, eyes } from './skin.js'
import { comb } from './hair.js'
export const roles = ['father', 'rider', 'pusher', 'mother', 'girl']
export function portrait(head, id) {
  // Centre the base of the skull over the spine when looking down to the right.
  if (id === 'father') head.position.x = -0.026
  const { face, follow } = skin(head, id),
    gaze = eyes(head, id)
  comb(head, id)
  return (state, smile = 0) => {
    follow(face.geometry)
    face.morphTargetInfluences[0] = smile
    face.morphTargetInfluences[1] = state.z
    for (const update of gaze) update(state)
  }
}
export function family(root) {
  for (const id of roles) {
    const head = root.getObjectByName('head-' + id)
    if (head.userData.animateFace) continue
    const throat = head.parent.children.find((o) => o.userData.oldThroat)
    if (!throat) throw Error('缺少颈部定位 ' + id)
    throat.removeFromParent()
    head.clear()
    stitch(root.getObjectByName('torso-' + id), id)
    const apply = portrait(head, id)
    head.userData.animateFace = apply
    apply(head.userData.expression)
  }
}
