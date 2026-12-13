import { NORTH_HOUSE as house, WEST_ROOM as west, EAST_ROOM as east, MODEL } from '../layout.js'
import { group, slab, rect, colors, anchor } from '../core/blocks.js'
import { wall, roof } from './walls.js'

export function north(root) {
  const { rect: r, wall: t, floor, steps, rooms, partitionX } = house
  const g = group(root, 'north')
  const top = house.height - MODEL.slab
  const westRoom = group(g, 'west', 'west'),
    eastRoom = group(g, 'east', 'east')
  rooms.forEach(({ id, x0, x1, door, windows }, i) => {
    const room = i ? eastRoom : westRoom,
      data = i ? east : west
    slab(room, rect(x0, x1, r.z0, r.z1), 0, floor, colors.floor)
    wall(room, 'x', x0, x1, r.z0, t, floor, top)
    wall(room, 'x', x0, x1, r.z1 - t, t, floor, top, [door, ...windows])
    wall(room, 'z', r.z0 + t, r.z1 - t, i ? x1 - t : x0, t, floor, top)
    anchor(room, id, data.origin, floor, data.size)
  })
  wall(g, 'z', r.z0 + t, r.z1 - t, partitionX - t / 2, t, floor, top)
  const { partition, origin, innerDoor } = west
  wall(
    westRoom,
    'z',
    r.z0 + t,
    r.z1 - t,
    origin.x + partition.x - partition.thickness / 2,
    partition.thickness,
    floor,
    top,
    [{ ...innerDoor, z: origin.z + innerDoor.z }],
  )
  roof(g, house)
  const stairs = group(g, 'stairs', 'steps')
  for (let i = 0; i < steps.count; i++) {
    const z = r.z1 + i * steps.run
    slab(stairs, rect(steps.x0, steps.x1, z, z + steps.run), 0, (steps.count - i) * steps.rise, colors.step)
  }
}
