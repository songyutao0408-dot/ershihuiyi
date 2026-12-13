import { Group } from 'three'
import { LOT, EARTH_WALLS, SCREEN_WALL, BACK_YARD, MODEL } from '../layout.js'
import { block, group, slab, colors } from '../core/blocks.js'
import { north } from '../buildings/north.js'
import { kitchen } from '../buildings/kitchen.js'
import { latrine } from '../buildings/toilet.js'
import { pigpen } from '../buildings/pigpen.js'
import { gateLeaves } from '../buildings/gate.js'
import { trees } from '../trees/trees.js'

function stoneSlabs(root) {
  const { slabs, slabSize: s } = BACK_YARD
  const stones = group(root, 'stones', 'stone')
  for (const a of slabs)
    block(stones, colors.stone, a.x, a.y + s.t / 2, a.z, s.l, s.t, s.w).rotation.y = (a.rot * Math.PI) / 180
}

export function model() {
  const root = new Group()
  slab(root, LOT, -MODEL.baseDepth, 0, colors.earth).name = 'ground'
  for (const w of EARTH_WALLS)
    slab(group(root, 'wall-' + w.id), w.rect, 0, w.height, colors.wall).name = 'earth'
  slab(group(root, 'screen', 'screen'), SCREEN_WALL.rect, 0, SCREEN_WALL.height, colors.screen)
  for (const build of [north, kitchen, gateLeaves, pigpen, latrine, trees, stoneSlabs]) build(root)
  return root
}
