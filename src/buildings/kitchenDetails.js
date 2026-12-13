import { KITCHEN as K, DETAIL as D } from '../layout.js'
import { mid } from '../core/blocks.js'
import { random } from '../textures/paint.js'
import { SphereGeometry } from 'three'
export function kitchenDetails(root, { box, frame, drum, ring, part, paint }) {
  const k = root.getObjectByName('kitchen')
  const roof = k.getObjectByName('roof')
  const c = K.chimney,
    r = K.rect,
    out = K.outside,
    m = D.kitchen
  const roll = random(908)
  const slab = roof.children[0]
  slab.scale.x += m.overhang * 2
  slab.scale.z += m.overhang * 2
  for (const [x, z] of m.roofBricks)
    box(roof, 'brick', x, K.height + 0.036, z, 0.24, 0.072, 0.115).rotation.y = roll() * 0.45
  box(roof, 'cement', c.x, c.top - 0.072, c.z, c.size + 0.06, 0.144, c.size + 0.06, 0x45413d)
  box(roof, 0x29231e, c.x, c.top, c.z, c.size * 0.72, 0.012, c.size * 0.72)
  for (const side of [-1, 1])
    box(
      roof,
      'cement',
      mid(r.x0, r.x1),
      K.height - 0.073,
      mid(r.z0, r.z1) + (side * slab.scale.z) / 2,
      slab.scale.x,
      0.12,
      0.013,
      0x796e4c,
    )
  box(
    roof,
    'cement',
    r.x1 + m.overhang,
    K.height - 0.105,
    mid(r.z0, r.z1),
    0.012,
    0.078,
    slab.scale.z,
    0x726f4f,
  )
  const g = frame(k, 'outside', r.x1, 0, 0, Math.PI / 2)
  const wood = 0x885b32
  box(g, 'cement', -K.door.z, K.floor / 2, m.step / 2, K.door.width + 0.2, K.floor, m.step)
  const basket = frame(g, 'sieve', -out.sieve.z, 1.45, 0.041)
  drum(basket, 0xbc9056, 0, 0, 0, m.basketR, m.basketR, 0.026, 48).rotation.x = Math.PI / 2
  ring(basket, wood, 0, 0, 0.016, m.basketR, 0.021)
  for (let i = -11; i <= 11; i++) {
    const x = (m.basketR * i) / 12,
      len = 2 * Math.sqrt(m.basketR ** 2 - x * x)
    box(basket, wood, x, 0, 0.015, 0.006, len, 0.005)
    box(basket, wood, 0, x, 0.016, len, 0.006, 0.005)
  }
  const chili = frame(g, 'chili', -out.chili.z, 1.83, 0.06)
  for (let j = 0; j < 31; j++) {
    const a = j * 2.4
    const pod = drum(
      chili,
      j % 3 ? 0xa32d16 : 0xcb4320,
      0.064 * Math.cos(a),
      -j * 0.018,
      0.045 * Math.sin(a),
      0.026,
      0.003,
      0.131,
      10,
    )
    pod.rotation.z = 0.53 * Math.cos(a)
  }
  const ladder = frame(g, 'ladder', -m.ladderZ, 0, 0.97)
  ladder.rotation.x = -0.33
  for (const dir of [-1, 1])
    box(ladder, 'wood', (dir * m.ladderW) / 2, m.ladder / 2, 0, 0.054, m.ladder, 0.057)
  for (let i = 0; i < 7; i++) box(ladder, 'wood', 0, 0.24 + i * 0.32, 0, m.ladderW, 0.044, 0.044)
  for (let j = 0; j < 15; j++) {
    const log = drum(
      g,
      j % 2 ? 0x714728 : 0xa77849,
      -out.woodpile.z0 - (j % 3) * 0.12,
      0.071 + Math.floor(j / 3) * 0.12,
      0.26,
      0.063,
      0.073,
      0.43 + roll() * 0.1,
      9,
    )
    log.rotation.x = Math.PI / 2
  }
  const shape = new SphereGeometry(1, 24, 16)
  const broom = frame(g, 'broom', -out.broom.z, 0, 0.29)
  broom.rotation.x = -0.19
  broom.rotation.z = -0.13
  drum(broom, wood, 0, 0.77, 0, 0.017, 0.021, 1.05)
  drum(broom, 0xba8a4a, 0, 0.21, 0, 0.03, 0.147, 0.42)
  for (let j = 0; j < 32; j++) {
    const bristle = drum(
      broom,
      j % 2 ? 0x937343 : 0xb79053,
      (roll() - 0.5) * 0.133,
      0.187,
      0.068 + roll() * 0.024,
      0.003,
      0.009,
      0.37,
      6,
    )
    bristle.rotation.z = bristle.position.x * 5
  }
  for (let j = 0; j < 3; j++)
    ring(broom, 0x714025, 0, 0.35 - j * 0.027, 0, 0.055 + j * 0.007, 0.008).rotation.x = Math.PI / 2
  for (const [z, s] of [
    [out.jar.z, 0.135],
    [out.crock.z, m.pot],
  ]) {
    const jar = part(g, shape, paint(s === m.pot ? 0x604631 : 0x332823), -z, s, s + 0.025)
    jar.material = jar.material.clone()
    jar.material.roughness = 0.22
    jar.scale.set(0.84 * s, s * 1.15, 0.84 * s)
    ring(g, 0x31211d, -z, s * 1.94, s + 0.025, s * 0.65, 0.013).rotation.x = Math.PI / 2
    drum(g, s === m.pot ? 0xd7c6aa : 0x392c21, -z, 2 * s, s + 0.025, 0.69 * s, 0.62 * s, 0.06)
  }
  const corn = frame(g, 'corn', -out.cornBasket.z, 0, out.cornBasket.x - r.x1)
  drum(corn, 0xb18144, 0, 0.144, 0, m.cornR, 0.18, 0.285)
  for (let i = 0; i < 14; i++)
    ring(
      corn,
      i % 3 ? 0x8d6030 : 0xbc8e4d,
      0,
      0.01 + i * 0.021,
      0,
      0.18 + (i * (m.cornR - 0.18)) / 13,
      0.009,
    ).rotation.x = Math.PI / 2
  for (let i = 0; i < 24; i++) {
    const a = 2.4 * i
    const cob = drum(
      corn,
      i % 2 ? 0xe5ad44 : 0xd08924,
      0.17 * Math.cos(a),
      0.32 + roll() * 0.06,
      0.15 * Math.sin(a),
      0.024,
      0.038,
      0.19,
    )
    cob.rotation.z = roll() - 0.5
  }
  for (let i = 0; i < 18; i++) {
    const stalk = drum(
      g,
      0xc3a063,
      -out.stalks.z + roll() * 0.14,
      0.44,
      out.stalks.x - r.x1 + roll() * 0.21,
      0.009,
      0.019,
      0.93,
      7,
    )
    stalk.rotation.z = 0.1 + roll() * 0.25
    stalk.rotation.x = -0.48
  }
}
