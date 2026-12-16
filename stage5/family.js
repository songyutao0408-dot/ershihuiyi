import { stitch } from './stitch.js'
import { skin, eyes } from './skin.js'
import { comb } from './hair.js'
export const roles = ['father', 'rider', 'pusher', 'mother', 'girl']
export function portrait(head, id) {
  const face = skin(head, id),
    gaze = eyes(head, id)
  comb(head, id)
  return (state, smile = 0) => {
    face.morphTargetInfluences[0] = smile
    face.morphTargetInfluences[1] = state.z
    for (const update of gaze) update(state)
  }
}
export function family(root) {
  for (const id of roles) {
    const head = root.getObjectByName('head-' + id)
    if (head.userData.animateFace) continue
    head.clear()
    stitch(root.getObjectByName('torso-' + id), id)
    const apply = portrait(head, id)
    head.userData.animateFace = apply
    apply(head.userData.expression)
  }
}
