import { dog } from './dog.js'
import { pigs } from './pigs.js'
import { rooster } from './birds.js'
import { chicks, corners } from './small.js'
// Existing wing and mane batches, comb and planar webs have full successors.
// Keep the sickle mesh as an articulated pivot and underfeather layer.
export const retired = [
  'comb',
  'coverts',
  'golden-cape',
  'down',
  'fluff',
  'dust-web',
  'nap-dog-chest',
  'nap-dog-profile',
  'nap-foreleg',
  'nap-haunch',
  'nap-pig-back',
  'nap-golden-cape',
]
export const wallRise = 0.0155
export function animals(root) {
  const old = []
  root.traverse((o) => {
    if (o.isMesh && retired.includes(o.name)) old.push(o)
  })
  for (const o of old) o.removeFromParent()
  root.getObjectByName('rooster').position.y += wallRise
  dog(root)
  pigs(root)
  rooster(root)
  chicks(root)
  corners(root)
  root.updateMatrixWorld(true)
  return root
}
