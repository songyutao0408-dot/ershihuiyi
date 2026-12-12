import { Group, CylinderGeometry } from 'three'
import {
  LOT,
  EARTH_WALLS,
  SCREEN_WALL,
  GARDEN,
  BACK_YARD,
  WELL,
  WATER_VAT as vat,
  MODEL,
  YARD_ITEMS,
} from '../layout.js'
import { block, solid, group, slab, colors } from '../core/blocks.js'
import { north } from '../buildings/north.js'
import { kitchen } from '../buildings/kitchen.js'
import { latrine } from '../buildings/toilet.js'
import { pigpen } from '../buildings/pigpen.js'
import { gateLeaves } from '../buildings/gate.js'
import { trees } from '../trees/masses.js'

function markers(root) {
  const { slabs, slabSize: s, jerusalemArtichoke } = BACK_YARD
  const stones = group(root, 'stones', 'stone')
  for (const a of slabs)
    block(stones, colors.stone, a.x, a.y + s.t / 2, a.z, s.l, s.t, s.w).rotation.y = (a.rot * Math.PI) / 180
  const garden = group(root, 'beds', 'garden')
  for (const bed of GARDEN.beds) slab(garden, { ...GARDEN.rect, ...bed }, 0, MODEL.bedHeight, colors.bed)
  slab(group(root, 'ginger', 'ginger'), jerusalemArtichoke, 0, MODEL.gingerHeight, colors.bed)
  const f = YARD_ITEMS.impatiens
  block(group(root, 'flowers', 'flowers'), colors.bed, f.x, f.r, f.z, 2 * f.r, 2 * f.r, 2 * f.r)
  const { x, z, platform: p } = WELL,
    pump = MODEL.pump
  const well = group(root, 'pump', 'well')
  block(well, colors.stone, x, p.height / 2, z, p.width, p.height, p.depth)
  block(well, colors.gate, x, p.height + pump.height / 2, z, pump.width, pump.height, pump.width)
  block(
    well,
    colors.gate,
    x,
    p.height + pump.height - pump.width,
    z + pump.spout / 2,
    pump.width,
    pump.width,
    pump.spout,
  )
  solid(
    group(root, 'vat', 'vat'),
    new CylinderGeometry(vat.rimRadius, vat.baseRadius, 1, 32),
    colors.wood,
    vat.x,
    vat.height / 2,
    vat.z,
    1,
    vat.height,
    1,
  )
}

export function model() {
  const root = new Group()
  slab(root, LOT, -MODEL.baseDepth, 0, colors.earth).name = 'ground'
  for (const w of EARTH_WALLS)
    slab(group(root, 'wall-' + w.id), w.rect, 0, w.height, colors.wall).name = 'earth'
  slab(group(root, 'screen', 'screen'), SCREEN_WALL.rect, 0, SCREEN_WALL.height, colors.screen)
  for (const build of [north, kitchen, gateLeaves, pigpen, latrine, trees, markers]) build(root)
  return root
}
