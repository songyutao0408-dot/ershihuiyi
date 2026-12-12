import {
  LOT,
  NORTH_HOUSE as house,
  WEST_ROOM,
  KITCHEN,
  GATE,
  EARTH_WALLS,
  TREES,
  WELL,
  WATER_VAT,
  BACK_YARD,
  YARD_ITEMS,
  TOILET,
  PIGPEN,
  GARDEN,
} from '../layout.js'
import { places, width, depth, partition, stair, seat } from './places.js'

const ink = '#624a37'
const mid = (a, b) => (a + b) / 2
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const rect = (x, z, w, h, fill, stroke = 'none', s = 0.025) =>
  `<rect x="${x}" y="${z}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${s}"/>`
const box = (r, ...style) => rect(r.x0, r.z0, width(r), depth(r), ...style)
const line = (x, z, X, Z, color = ink, s = 0.025) =>
  `<path d="M${x} ${z}L${X} ${Z}" stroke="${color}" stroke-width="${s}"/>`
const dot = (x, z, r, fill, stroke = 'none', s = 0.025) =>
  `<circle cx="${x}" cy="${z}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${s}"/>`
const label = (x, z, str, size = 0.36, color = '#422f21', attrs = '') =>
  `<text x="${x}" y="${z}" dy=".35em" font-size="${size}" fill="${color}" ${attrs}>${str}</text>`
const group = (x, z, angle, content) => `<g transform="translate(${x} ${z}) rotate(${angle})">${content}</g>`
const site = (id, content) =>
  `<g data-site="${id}"><title>${places[id].name} · ${places[id].measure}</title>${content}</g>`
const masonry = (r) => box(r, 'url(#brick)', ink, 0.035)
const m = (value) => +value.toFixed(2) + ' m'
const dimensions = (x, z, len, vertical = false) =>
  group(
    x,
    z,
    vertical ? -90 : 0,
    line(0, 0, len, 0, '#85694b', 0.021) +
      [0, len]
        .map((d) => line(d, -0.15, d, 0.15) + line(d - 0.07, 0.08, d + 0.07, -0.08, ink, 0.045))
        .join('') +
      label(len / 2, -0.29, m(len), 0.33, ink),
  )
const defs = `<defs>
  <pattern id="brick" width=".18" height=".18" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
    <rect width=".18" height=".18" fill="#bc8264"/><path d="M0 0V.18" stroke="#885944" stroke-width=".04"/>
  </pattern>
  <pattern id="soil" width=".22" height=".22" patternUnits="userSpaceOnUse">
    <rect width=".22" height=".22" fill="#b8976b"/><circle cx=".11" cy=".11" r=".027" fill="#806045"/>
  </pattern>
  <pattern id="meter" width="1" height="1" patternUnits="userSpaceOnUse">
    <path d="M0 1V0H1" fill="none" stroke="#946939" stroke-width=".033" opacity=".36"/>
  </pattern>
  <pattern id="rock" width=".3" height=".3" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
    <rect width=".3" height=".3" fill="#a3aaa1"/><path d="M.06 0V.18" stroke="#7d817a" stroke-width=".025"/>
  </pattern>
  <filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="10" numOctaves="3" stitchTiles="stitch"/></filter>
  <style>
    .plan text {text-anchor:middle;font-family:'Noto Sans CJK SC','PingFang SC','Microsoft YaHei',sans-serif;font-weight:500}
    .plan .halo {paint-order:stroke; stroke:#f5e7c9;stroke-width:.105;stroke-linejoin:round}
    .plan .title {font-family:'Noto Serif CJK SC','Songti SC',serif;font-weight:bold;letter-spacing:.04px}
    .plan .measure text {font-family:Georgia,serif;font-weight:normal}
  </style>
</defs>`

// Draw the south-facing opening in local coordinates. Rotate for east/west walls.
function door(x, z, w, t, angle = 0, leaves = 2) {
  const r = w / leaves
  return group(
    x,
    z,
    angle,
    rect(-w / 2, -t - 0.02, w, t + 0.04, '#ffefcf') +
      repeat(
        leaves,
        (i) => `<g transform="scale(${i ? -1 : 1} 1) translate(${-w / 2} 0)">
      <path d="M0 0V${-r}A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="#876744" stroke-width=".025" stroke-dasharray=".06 .04"/>
      ${line(0, 0, 0, -r, ink, 0.065)}</g>`,
      ),
  )
}
function windowMark(x, z, w, t, angle = 0) {
  return group(
    x,
    z,
    angle,
    rect(-w / 2, -t, w, t, '#e8f2e9', ink, 0.035) + line(-w / 2, -t / 2, w / 2, -t / 2),
  )
}
function buildings() {
  const { rect: r, wall: t, rooms, steps, shrine } = house
  const { rect: k, wall: kw } = KITCHEN
  const divider = WEST_ROOM.partition.thickness
  const room = (id, x, z, w, d) =>
    label(x, z, places[id].name, 0.5, ink, 'class="title"') +
    label(x, z + 0.68, w + ' × ' + d + ' m', 0.34, ink, 'class="measure"')
  const split = WEST_ROOM.origin.z + WEST_ROOM.innerDoor.z
  return (
    site(
      'steps',
      repeat(steps.count, (i) =>
        rect(stair.x0, r.z1 + i * steps.run, width(stair), steps.run, '#e6cfaf', ink),
      ) +
        rect(shrine.x - shrine.width / 2, r.z1, shrine.width, shrine.depth, '#a66147', ink) +
        label(mid(stair.x0, stair.x1), r.z1 + 0.47, '三级台阶', 0.28, ink, 'class="halo"'),
    ) +
    masonry(r) +
    rooms
      .map(({ id, x0, x1, door: d, windows }, i) => {
        const left = x0 + (i ? t / 2 : t),
          right = x1 - (i ? t : t / 2)
        const center = mid(x0, i ? x1 : partition),
          z = mid(r.z0, r.z1)
        return site(
          id,
          rect(left, r.z0 + t, right - left, depth(r) - 2 * t, '#f9e6cb', ink) +
            room(id, center, z - 0.52, x1 - x0, depth(r)) +
            (i
              ? ''
              : rect(partition - divider / 2, r.z0 + t, divider, depth(r) - 2 * t, 'url(#brick)', ink) +
                rect(
                  partition - divider / 2 - 0.02,
                  split - WEST_ROOM.innerDoor.width / 2,
                  divider + 0.04,
                  WEST_ROOM.innerDoor.width,
                  '#f9e6cb',
                ) +
                label(mid(partition, x1), z, '里屋', 0.4) +
                label(center, z + 0.89, '外屋', 0.34)) +
            door(d.x, r.z1, d.width, t) +
            windows.map((w) => windowMark(w.x, r.z1, w.width, t)).join(''),
        )
      })
      .join('') +
    site(
      'kitchen',
      masonry(k) +
        rect(k.x0 + kw, k.z0 + kw, width(k) - kw * 2, depth(k) - kw * 2, '#f9e6cb', ink) +
        room('kitchen', mid(k.x0, k.x1), mid(k.z0, k.z1) - 0.3, width(k), depth(k)) +
        door(k.x1, KITCHEN.door.z, KITCHEN.door.width, kw, -90, 1) +
        KITCHEN.windows.map((w) => windowMark(k.x1, w.z, w.width, kw, -90)).join(''),
    ) +
    site(
      'gap',
      box(places.gap.rect, 'transparent') +
        label(
          mid(k.x0, k.x1) + 0.15,
          mid(k.z0, r.z1),
          '空当<tspan class="measure"> ' + m(k.z0 - r.z1) + '</tspan>',
          0.32,
        ),
    ) +
    [
      ['pig', PIGPEN, PIGPEN.gate],
      ['toilet', TOILET, TOILET.door],
    ]
      .map(([id, { rect: b, wall }, d]) =>
        site(
          id,
          masonry(b) +
            rect(b.x0 + wall, b.z0 + wall, width(b) - wall, depth(b) - wall, '#f3debe', ink) +
            door(b.x0, d.z, d.width, wall, 90, 1) +
            label(mid(b.x0, b.x1) + 0.1, mid(b.z0, b.z1) + 0.18, places[id].name, 0.37),
        ),
      )
      .join('')
  )
}

// Reproducible ink symbols. Their centers are surveyed points, not canopy bounds.
function planting() {
  let state = 73
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647
  const leaves = (radius, n, colors) =>
    repeat(n, (i) => {
      const t = i * 2.4,
        r = radius * Math.sqrt(1 - i / n)
      return dot(
        +(r * Math.cos(t)).toFixed(3),
        +(r * Math.sin(t)).toFixed(3),
        +(radius * (0.18 + 0.24 * rand())).toFixed(3),
        colors[Math.floor(rand() * colors.length)],
        '#566637',
        0.013,
      )
    })
  const greens = ['#a1ac65', '#9da459', '#76864e', '#859344', '#b4b670']
  const trees = TREES.map((t) => {
    const big = t.kind === 'wutong',
      fruit = t.kind === 'pomegranate'
    const r = big ? 0.83 : fruit ? 0.49 : 0.64
    const [dx, dz] = big ? [0, 1.43] : fruit ? [-1.21, -0.22] : [0, 1.17]
    const cluster = leaves(r, 40, big ? greens : ['#93a45b', '#748640', '#b1b65f', '#829346'])
    return site(
      t.id,
      group(
        t.x,
        t.z,
        0,
        dot(0.07, 0.12, r * 1.25, '#59451732') +
          cluster +
          repeat(7, (i) =>
            group(
              0,
              0,
              i * 51,
              line(0, 0, 0.02, r * 0.71, '#485329', 0.025) +
                (big ? '' : dot(0.12, r * 0.76, 0.068, fruit ? '#c45736' : '#934027')),
            ),
          ) +
          dot(0, 0, t.trunkRadius, '#805b38', '#523e22') +
          dot(0, 0, 0.045, '#fff6ca') +
          label(dx, dz, t.name, 0.34, '#373f23', 'class="halo"'),
      ),
    )
  }).join('')
  const crops = (r, n, flowers) =>
    repeat(n, (i) => {
      const cols = Math.round(width(r) / 0.52)
      const x = r.x0 + (((i % cols) + 0.5) * width(r)) / cols
      const z = r.z0 + ((Math.floor(i / cols) + 0.5) * depth(r)) / Math.ceil(n / cols)
      return group(
        +x.toFixed(3),
        +z.toFixed(3),
        Math.floor(rand() * 90),
        '<use href="#leaf"/>' + (flowers ? dot(0, 0, 0.065, '#ffce56', '#ad8123', 0.015) : ''),
      )
    })
  const ginger = BACK_YARD.jerusalemArtichoke,
    garden = GARDEN.rect
  const f = YARD_ITEMS.impatiens
  return (
    `<defs><g id="leaf">${repeat(5, (i) =>
      group(
        0,
        0,
        72 * i,
        `<path d="M0 0Q-.14 -.14 0 -.235Q.14 -.14 0 0" fill="${greens[i]}" stroke="#566637" stroke-width=".014"/>`,
      ),
    )}</g></defs>` +
    site(
      'garden',
      box(garden, '#c8bb7e', '#938452') +
        GARDEN.beds.map((b) => crops({ ...garden, ...b }, 4 * Math.round(depth(b) * 2), false)).join('') +
        group(
          mid(garden.x0, garden.x1),
          mid(garden.z0, garden.z1),
          0,
          rect(-0.38, -0.66, 0.76, 1.32, '#f6f1d6') +
            label(0, -0.26, '菜', 0.41) +
            label(0, 0.26, '地', 0.41),
        ),
    ) +
    site(
      'ginger',
      box(ginger, '#b7af6d', '#938452') +
        crops(ginger, 40, true) +
        group(
          mid(ginger.x0, ginger.x1),
          mid(ginger.z0, ginger.z1),
          0,
          rect(-0.68, -0.34, 1.36, 0.68, '#f6f1d6') + label(0, 0, '洋姜', 0.39),
        ),
    ) +
    site(
      'flowers',
      group(
        f.x,
        f.z,
        0,
        leaves(f.r * 0.7, 15, greens) + repeat(5, (i) => group(0, 0, i * 72, dot(0.13, 0, 0.065, '#c94435'))),
      ),
    ) +
    trees
  )
}
function yard() {
  const { x, z0, z1 } = GATE,
    z = mid(z0, z1),
    g = depth(GATE) / 2
  const b = places.screen.rect,
    v = WATER_VAT,
    { platform: p } = WELL
  const { slabs, slabSize: s } = BACK_YARD
  const j = TREES.find((t) => t.kind === 'jujube')
  return (
    EARTH_WALLS.map((w) => box(w.rect, 'url(#soil)', ink)).join('') +
    site(
      'gate',
      rect(x - 0.22, z0, g + 0.3, 2 * g, 'transparent') +
        [1, -1]
          .map(
            (dir) => `<g transform="translate(${x} ${z - dir * g}) scale(1 ${dir})">
      <path d="M0 ${g}A${g} ${g} 0 0 0 ${0.8 * g} ${0.6 * g}" fill="none" stroke="${ink}" stroke-width=".023" stroke-dasharray=".07 .05"/>
      ${line(0, 0, 0.8 * g, 0.6 * g, '#4f6253', 0.105)}</g>`,
          )
          .join('') +
        label(x + 1.94, z - 0.35, '大门', 0.4) +
        line(x + 1.36, z + 0.17, x + 2.5, z + 0.17) +
        group(x + 2.5, z + 0.17, 0, '<path d="M0 0L-.27 -.09V.09Z" fill="#624a37"/>'),
    ) +
    site(
      'screen',
      masonry(b) +
        group(
          b.x0 - 0.42,
          mid(b.z0, b.z1),
          0,
          repeat(3, (i) => label(0, (i - 1) * 0.48, '影背墙'[i], 0.34)),
        ),
    ) +
    site(
      'stone',
      slabs
        .map((a) => group(a.x, a.z, -a.rot, rect(-s.l / 2, -s.w / 2, s.l, s.w, 'url(#rock)', '#68685b')))
        .join('') + label(mid(slabs[0].x, slabs[1].x), slabs[0].z - 0.62, '青石板', 0.32),
    ) +
    site(
      'swing',
      line(j.x, j.z, seat.x, seat.z, ink, 0.08) +
        group(seat.x, seat.z, 37, rect(-0.35, -0.13, 0.7, 0.26, '#bb8757', ink)) +
        label(seat.x - 0.5, seat.z + 0.39, '秋千', 0.32),
    ) +
    planting() +
    site(
      'vat',
      dot(v.x, v.z, v.rimRadius, '#845f40', ink) +
        dot(v.x, v.z, v.rimRadius * 0.77, '#84aaad', ink) +
        label(v.x + 1.06, v.z, '水缸', 0.32, ink, 'class="halo"'),
    ) +
    site(
      'well',
      group(
        WELL.x,
        WELL.z,
        0,
        rect(-p.width / 2, -p.depth / 2, p.width, p.depth, '#c1bcaa', ink) +
          dot(0, 0, 0.21, '#66999b', '#385f62', 0.05) +
          line(0, 0, 0, 0.36, '#385f62', 0.09) +
          label(0, 0.82, '压水井', 0.34, ink, 'class="halo"'),
      ),
    )
  )
}
export const frame = { x: LOT.x0 - 1.8, z: LOT.z0 - 1.75, w: width(LOT) + 3.6, h: depth(LOT) + 2.65 }
export function plan() {
  const { x0, x1, z0, z1 } = LOT,
    r = house.rect
  return `<svg xmlns="http://www.w3.org/2000/svg" class="plan" lang="zh-CN" width="${frame.w * 60}" height="${frame.h * 60}" viewBox="${frame.x} ${frame.z} ${frame.w} ${frame.h}" role="img" aria-label="任县老家院落平面图，上北下南">
  ${defs}
  ${rect(frame.x, frame.z, frame.w, frame.h, '#f9f6ed')}
  ${rect(x0 + 0.1, z0 + 0.13, width(LOT), depth(LOT), '#6d50252b')}
  ${box(LOT, '#f1deba')}
  <g class="grid">${box(LOT, 'url(#meter)')}</g>
  ${buildings() + yard()}
  <g pointer-events="none" opacity=".13" filter="url(#paper)">${box(LOT, 'white')}</g>
  <g class="names">${label(0, 1.87, '黄 土 院', 0.54, '#84663e', 'class="title"')}</g>
  <g class="crowns" display="none" pointer-events="none">${TREES.map(
    (t) =>
      `<circle cx="${t.x}" cy="${t.z}" r="${t.crown}" fill="#6d8f4020" stroke="#546736" stroke-width=".04" stroke-dasharray=".14 .09"/>`,
  ).join('')}</g>
  <g class="measure">
  ${dimensions(x0, z0 - 0.99, width(LOT)) + house.rooms.map((room) => dimensions(room.x0, z0 - 0.25, width(room))).join('')}
  ${dimensions(x0 - 0.94, z1, depth(LOT), true) + dimensions(x1 + 0.69, r.z1, depth(r), true) + dimensions(x1 + 0.69, z1, z1 - r.z1, true)}
  ${dimensions(GATE.x - 0.44, GATE.z1, depth(GATE), true)}
  </g>
  ${group(x1 + 1.16, z0 - 0.81, 0, label(0, -0.51, '北', 0.34) + '<path d="M0 -.27L-.26 .45L0 .28L.26 .45Z" fill="#4e5140"/><path d="M0 -.17V.22L.17 .34Z" fill="#faf6ed"/>')}
  ${group(x0, z1 + 0.42, 0, rect(0, 0, 1, 0.115, ink) + rect(1, 0, 1, 0.115, 'none', ink) + label(2.55, 0, '2 m', 0.31))}
  ${label(x1 - 1.38, z1 + 0.45, '上北下南  ·  单位 米', 0.29, ink)}
</svg>`
}
