import {
  LOT,
  NORTH_HOUSE as house,
  WEST_ROOM,
  KITCHEN,
  KITCHEN_GAP,
  GATE,
  SCREEN_WALL,
  PIGPEN,
  TOILET,
  GARDEN,
  TREES,
  WELL,
  WATER_VAT,
  BACK_YARD,
  YARD_ITEMS,
  SWING,
} from '../layout.js'

export const width = (r) => +(r.x1 - r.x0).toFixed(2)
export const depth = (r) => +(r.z1 - r.z0).toFixed(2)
export const size = (r) => width(r) + ' × ' + depth(r) + ' 米'
export const partition = WEST_ROOM.origin.x + WEST_ROOM.partition.x
const [west, east] = house.rooms
const jujube = TREES.find((t) => t.kind === 'jujube')
export const seat = {
  x: jujube.x + SWING.dir[0] * SWING.hang,
  z: jujube.z + SWING.dir[1] * SWING.hang,
}
const { steps } = house
export const stair = { ...steps, z0: house.rect.z1, z1: house.rect.z1 + steps.count * steps.run }
const area = (name, rect, note) => ({ name, rect, note, measure: size(rect) })
const point = (name, p, note) => ({
  name,
  note,
  measure: 'X ' + +p.x.toFixed(2) + '  ·  Z ' + +p.z.toFixed(2) + ' 米',
})
export const places = {
  lot: area(
    '整座院子',
    LOT,
    '坐北朝南。南北进深含北屋，屋前露天部分约 ' + (LOT.z1 - house.rect.z1) + ' 米。',
  ),
  west: area(west.name, { ...house.rect, ...west }, '外屋在西，里屋在东，中间的小门挂着白布帘。'),
  east: area(east.name, { ...house.rect, ...east }, '存粮的屋子，和西北屋之间是实墙。南窗开在门东。'),
  steps: area('连通台阶', stair, steps.count + ' 级台阶，室内地坪高出院子 ' + house.floor + ' 米。'),
  gap: area('露天空当', KITCHEN_GAP, '厨房和西北屋之间，西头用土墙封住。'),
  kitchen: area('厨房', KITCHEN.rect, '门窗朝东，灶台在西北角。'),
  gate: {
    name: '大门',
    measure: '门洞宽 ' + depth(GATE) + ' 米',
    note: '院子西南角，朝西开，两扇铁门向院里半开。',
  },
  screen: area('影背墙', SCREEN_WALL.rect, '瓷砖画朝西，正对大门。'),
  garden: area('菜地', GARDEN.rect, '贴着东土墙，北边种丝瓜，南边种豆角。'),
  pig: area('猪圈', PIGPEN.rect, '东边搭棚，西边开小木栅门，南面挨着茅厕。'),
  toilet: area('茅厕', TOILET.rect, '在院子东南角，门朝西，上面露天。'),
  ginger: area('洋姜', BACK_YARD.jerusalemArtichoke, '南墙下的一片洋姜，初秋开小黄花。'),
  well: point(
    '压水井',
    WELL,
    '石榴树下，出水嘴朝南。井台 ' + WELL.platform.width + ' × ' + WELL.platform.depth + ' 米。',
  ),
  vat: point('大水缸', WATER_VAT, '西北屋门东，西梧桐树下。'),
  swing: point('秋千', seat, '挂在枣树伸向西北的枝上。'),
  flowers: point('指甲桃', YARD_ITEMS.impatiens, '东北屋台阶东侧，窗下偏西。'),
  stone: {
    name: '老青石板',
    measure: BACK_YARD.slabSize.l + ' × ' + BACK_YARD.slabSize.w + ' 米 / 块',
    note: '洋姜旁共四块，其中两块叠放。',
  },
  ...Object.fromEntries(
    TREES.map((t) => [
      t.id,
      point(
        t.name,
        t,
        (t.kind === 'wutong' ? '当地叫梧桐，实际是泡桐。' : '') +
          '树高约 ' +
          t.height +
          ' 米，树冠半径约 ' +
          t.crown +
          ' 米。',
      ),
    ]),
  ),
}
