import { scuffs } from '../textures/patina.js'
import { autumn } from './autumn.js'
import { bicycle } from './bicycle.js'
import { tricycle } from './tricycle.js'
import { garden } from '../garden/trellis.js'
import { artichokes } from '../garden/artichoke.js'
import { impatiens } from '../yard/impatiens.js'
import { well } from '../well/pump.js'
import { waterVat } from '../yard/vat.js'
export function yardDetails(root, tools) {
  for (const build of [well, waterVat, garden, artichokes, impatiens, tricycle, bicycle, autumn, scuffs])
    build(root, tools)
  tools.finish(root.getObjectByName('swing-seat'), 'plank', 0xac8963)
  for (const stone of root.getObjectByName('stones').children) tools.finish(stone, 'cement', 0x758591)
}
