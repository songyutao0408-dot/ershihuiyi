import { kit } from './rig.js'
import { companions } from './dog.js'
import { washing, stoking } from './chores.js'
import { boys } from './boys.js'
import { pigs } from './pigs.js'
import { birds } from './birds.js'

export function characters(root, tools) {
  const k = kit(tools)
  const family = k.frame(root, 'family', 0, 0, 0)
  const dog = companions(family, k)
  const wash = washing(family, k),
    poke = stoking(root, k),
    swing = boys(root, k),
    pen = pigs(root, k),
    flock = birds(root, k)
  const faces = ['father', 'mother', 'girl', 'rider', 'pusher'].map((id) => {
    const head = root.getObjectByName('head-' + id)
    return { head, rest: head.rotation.clone(), y: head.position.y }
  })
  let crow = 0
  function update(seconds, reduced) {
    const t = reduced ? 0 : seconds
    faces.forEach(({ head, rest, y }, i) => {
      const phase = t * (1.54 + i * 0.061) + i * 1.9
      head.userData.blink(!reduced && (t + i * 0.89) % (3.64 + i * 0.19) < 0.143)
      head.rotation.x = rest.x + (reduced ? 0 : 0.034 * Math.sin(phase))
      head.rotation.y = rest.y + (reduced ? 0 : 0.085 * Math.sin(phase * 0.48))
      head.position.y = y
      if (!reduced) head.position.y += 0.004 * Math.sin(phase)
    })
    wash(t)
    poke(t)
    swing()
    pen(t)
    crow = flock(t)
    return dog.update(seconds, reduced)
  }
  update(0, true)
  return {
    update,
    get crow() {
      return crow
    },
    pet: dog.pet,
    targets: dog.targets,
  }
}
