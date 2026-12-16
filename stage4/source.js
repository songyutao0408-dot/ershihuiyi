import { model } from '../src/yard/model.js'
import { kit } from '../src/textures/finish.js'
import { kit as rig } from '../src/characters/rig.js'
import { penDetails } from '../src/buildings/pigpen.js'
import { companions } from '../src/characters/dog.js'
import { birds } from '../src/characters/birds.js'
import { pigs } from '../src/characters/pigs.js'
import { eastRoom } from '../src/interiors/east.js'
import { withoutPainting } from '../scripts/canvas-stub.js'
export function source() {
  const root = model(),
    tools = kit({}),
    k = withoutPainting(() => rig(tools))
  const pose = withoutPainting(() => {
    penDetails(root, tools)
    const flock = birds(root, k),
      pets = companions(k.frame(root, 'family', 0, 0, 0), k),
      pen = pigs(root, k),
      east = eastRoom(root, tools)
    return { flock, pets, pen, east }
  })
  function tick(t) {
    pose.pets.update(t, false)
    pose.pen(t)
    pose.flock(t)
    pose.east({ position: { x: 7, z: -6 }, isPerspectiveCamera: true }, t, false)
    root.updateMatrixWorld(true)
  }
  tick(0)
  return { root, tick, ...pose }
}
