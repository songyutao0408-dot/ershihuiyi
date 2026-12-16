import { orchard } from './orchard.js'
import { gardenWork } from './garden.js'
import { waterWork } from './water.js'
import { garage } from './garage.js'

export function detailYard(root) {
  orchard(root)
  gardenWork(root)
  waterWork(root)
  garage(root)
  root.updateMatrixWorld(true)
  return root
}
