import { Vector3 } from 'three'
import { find } from './fiber.js'
// Translate the lens and controls together, retaining orbit angle, zoom and
// composition. Follow the root rather than transferring each peck to the lens.
export function tracking(root) {
  const mounts = {
    '78-chick': [find(root, 'chick', 0), new Vector3(0.9, 0, 1.04)],
    '79-striped': [find(root, 'chick', 1), new Vector3(1.26141, 0, 1.01047)],
    '80-gecko': [find(root, 'gecko-e'), new Vector3(7.258, 2.15, -6.56)],
  }
  // Keep the focal distance constant even when the swing is already in motion.
  for (const [key, id, point] of [
    ['85-rider', 'head-rider', [2.923, 1.015, 3.766]],
    ['86-pusher', 'head-pusher', [3.294, 1.123, 3.319]],
  ]) {
    const anchor = root.getObjectByName(id)
    if (anchor) mounts[key] = [anchor, new Vector3(...point)]
  }
  let track
  const last = new Vector3(),
    delta = new Vector3()
  return {
    enter(key) {
      track = mounts[key]
      if (track) last.copy(track[1])
    },
    update(camera, target) {
      if (!track) return
      track[0].getWorldPosition(delta)
      delta.sub(last)
      last.add(delta)
      camera.position.add(delta)
      target.add(delta)
    },
  }
}
