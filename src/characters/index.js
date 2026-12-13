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
  let crow = 0
  function update(seconds, reduced) {
    const t = reduced ? 0 : seconds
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
