import { wallEdges } from './earth.js'
import { materials } from '../textures/surfaces.js'
import { finishShell, kit } from '../textures/finish.js'
import { joinery } from './joinery.js'
import { shrine } from './shrine.js'
import { screenWall } from './screen.js'
import { stove } from './stove.js'
import { kitchenDetails } from './kitchenDetails.js'
import { ironGate } from './gate.js'
import { penDetails } from './pigpen.js'

export function architecture(root) {
  const tools = kit(materials())
  for (const apply of [
    finishShell,
    wallEdges,
    joinery,
    shrine,
    screenWall,
    ironGate,
    penDetails,
    kitchenDetails,
    stove,
  ])
    apply(root, tools)
  return tools
}
