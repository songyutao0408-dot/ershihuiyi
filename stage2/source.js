import { model } from '../src/yard/model.js'
import { kit } from '../src/textures/finish.js'
import { garden } from '../src/garden/trellis.js'
import { impatiens } from '../src/yard/impatiens.js'
import { artichokes } from '../src/garden/artichoke.js'
import { well } from '../src/well/pump.js'
import { waterVat } from '../src/yard/vat.js'
import { YARD_ITEMS } from '../src/layout.js'
// Recreate the live attachment points without a DOM, canvas textures or duplicate vehicle meshes.
export function anchors() {
  const root = model(),
    tools = kit({})
  garden(root, tools)
  artichokes(root)
  impatiens(root, tools)
  well(root, tools)
  waterVat(root, tools)
  for (const name of ['bicycle', 'tricycle']) {
    const { x, z, rot } = YARD_ITEMS[name]
    tools.frame(root, name, x, 0, z, ((rot - 90) * Math.PI) / 180)
  }
  root.updateMatrixWorld(true)
  return root
}
