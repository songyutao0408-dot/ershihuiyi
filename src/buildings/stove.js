import { DoubleSide, LatheGeometry, Vector2, Shape, Path, ExtrudeGeometry, PointLight } from 'three'
import { KITCHEN as K, DETAIL } from '../layout.js'
import { canvas, random, wash, oval } from '../textures/paint.js'
import { mid } from '../core/blocks.js'

export function stove(root, tools) {
  const { frame, box, ring, drum, part, paint, face } = tools
  const kitchen = root.getObjectByName('kitchen')
  const s = K.stove,
    { lip, wokR, wokDepth, throat, ash, stick } = DETAIL.stove
  const width = s.z1 - s.z0,
    d = s.x1 - s.x0,
    h = s.height
  const g = frame(kitchen, 'stove', s.x1, K.floor, mid(s.z0, s.z1), Math.PI / 2)
  const iron = 0x302c29
  const clay = (x, y, z, w, height, depth) => box(g, 'cement', x, y, z, w, height, depth, 0xe0ceac)
  // Recess the firebox behind a real cut-out in the east face.
  const depth = d * 0.46,
    flank = (width - throat) / 2
  const top = h - wokDepth + 0.05
  clay(0, top / 2, -(d + depth) / 2, width, top, d - depth)
  for (const dir of [-1, 1]) {
    clay((dir * (width - flank)) / 2, top / 2, -depth / 2, flank, top, depth)
    clay((dir * (throat + ash)) / 4, h * 0.13, -depth / 2, (throat - ash) / 2, 0.26 * h, depth)
  }
  clay(0, h * 0.26, -depth / 2, throat, 0.092, depth)
  clay(0, top - 0.04, -depth / 2, throat, 0.08, depth)
  box(g, 0x211913, 0, h * 0.39, -depth + 0.004, throat, h * 0.78, 0.014)
  box(g, 'yard', 0, 0.019, -0.11, ash, 0.035, 0.45, 0x6a6968)
  const cx = s.wokFromSouth - width / 2,
    cz = -d / 2
  // Countertop and rim, with a genuinely concave open iron wok.
  const counter = new Shape()
  counter.moveTo(-width / 2, 0)
  counter.lineTo(width / 2, 0)
  counter.lineTo(width / 2, d)
  counter.lineTo(-width / 2, d)
  counter.closePath()
  const opening = new Path()
  opening.absarc(cx, -cz, wokR * 0.88, 0, Math.PI * 2, true)
  counter.holes.push(opening)
  const bench = part(
    g,
    new ExtrudeGeometry(counter, { depth: h - top, bevelEnabled: false, curveSegments: 32 }),
    paint('cement', 0xe0ceac),
    0,
    top,
    0,
  )
  bench.rotation.x = -Math.PI / 2
  const rand = random(41)
  const soot = canvas(384)
  wash(soot, 192, 192, 188, '#160e09e0')
  for (let i = 0; i < 600; i++) oval(soot, '#130f0e39', 110 + rand() * 164, 120 + rand() * 144, rand() * 6)
  soot.clearRect(
    192 - (192 * throat) / 0.99,
    192 - (384 * 0.04) / 0.65,
    (384 * throat) / 0.99,
    (384 * (top - 0.08 - h * 0.26 - 0.046)) / 0.65,
  )
  face(g, soot, 0, top - 0.12, 0.002, 0.99, 0.65)
  const powder = canvas(256)
  wash(powder, 120, 120, 115, '#53504dcf')
  for (let i = 0; i < 240; i++) oval(powder, '#403b337d', 45 + rand() * 173, 40 + rand() * 170, rand() * 4)
  face(g, powder, 0, 0.002, 0.24, 0.7, 0.49).rotation.x = -Math.PI / 2
  for (const dir of [-1, 1]) {
    clay(0, h, -d / 2 + (dir * (d - lip)) / 2, width, lip, lip)
    clay((dir * (width - lip)) / 2, h, -d / 2, lip, lip, d)
  }
  const bowl = frame(g, 'wok', cx, h + 0.072, cz)
  const profile = Array.from(
    { length: 22 },
    (_, i) => new Vector2((wokR * i) / 21, wokDepth * ((i / 21) ** 2 - 1)),
  )
  const metal = paint(iron).clone()
  metal.side = DoubleSide
  metal.roughness = 0.48
  part(bowl, new LatheGeometry(profile, 56), metal, 0, 0, 0)
  ring(bowl, iron, 0, -0.069, 0, wokR * 0.88, 0.023).rotation.x = Math.PI / 2
  ring(bowl, iron, 0, 0, 0, wokR, 0.013).rotation.x = Math.PI / 2
  for (const dir of [-1, 1]) ring(bowl, iron, dir * wokR, 0.047, 0, 0.066, 0.015).rotation.y = Math.PI / 2
  for (let i = -1; i <= 1; i++) {
    const wood = drum(g, 0x51311d, i * 0.092, h * 0.39, -0.027, 0.035, 0.027, stick)
    wood.rotation.x = Math.PI / 2 + 0.12
    wood.rotation.z = i * 0.11
    const coal = drum(g, 0x612514, i * 0.095, h * 0.37, -0.125, 0.054, 0.038, 0.056)
    coal.material.emissive.setHex(0x941507)
    const flame = drum(g, 0xff8c2a, i * 0.086, h * 0.485, -0.114, 0.002, 0.031, 0.13 + rand() * 0.04)
    flame.rotation.z = i * 0.29
    flame.material.emissive.setHex(0xff6603)
  }
  const glow = new PointLight(0xff8533, 0.1, 0.7)
  glow.position.set(0, h * 0.52, -0.063)
  g.add(glow)
  // Bellows: natural ochre boards with iron bindings and two east-facing rods.
  const b = K.bellows,
    len = b.x1 - b.x0
  const a = frame(kitchen, 'bellows', mid(b.x0, b.x1), K.floor, s.z1 + b.width / 2)
  const yellow = 0xffedaa
  box(a, 'wood', 0, b.height / 2, 0, len, b.height, b.width, yellow).userData.solid = true
  for (const dir of [1, -1]) {
    box(a, 'wood', 0, b.height, (dir * b.width) / 4, len + 0.06, 0.035, b.width / 2 - 0.004, yellow)
    for (const side of [1, -1])
      box(a, 'rust', dir * (len / 2 - 0.03), b.height / 2, (side * b.width) / 2, 0.045, b.height, 0.012)
    box(a, 'wood', len / 2, b.height * 0.48, dir * b.width * 0.37, 0.04, b.height, 0.038)
    drum(
      a,
      iron,
      len / 2 + b.stroke / 2,
      b.height * (0.51 + 0.23 * dir),
      0,
      0.014,
      0.014,
      b.stroke,
    ).rotation.z = Math.PI / 2
  }
  box(a, 'wood', len / 2 + b.stroke, b.height / 2, 0, 0.044, b.height * 0.68, 0.044)
  box(a, iron, len / 2 + 0.001, b.height * 0.09, 0, 0.012, 0.08, b.width * 0.51)
}
