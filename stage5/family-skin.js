import { layer, line, glaze } from './complexion.js'
import { texture, random, oval, grain } from '../src/textures/paint.js'
import { edge } from './hairline.js'
import mother from './occlusion-mother.json' with { type: 'json' }
import girl from './occlusion-girl.json' with { type: 'json' }
import rider from './occlusion-rider.json' with { type: 'json' }
import pusher from './occlusion-pusher.json' with { type: 'json' }

const { abs, exp, sin, atan2, hypot, min, max } = Math
const ambient = Object.fromEntries(
  Object.entries({ mother, girl, rider, pusher }).map(([id, v]) => [
    id,
    Uint8Array.from(atob(v), (c) => c.charCodeAt(0)),
  ]),
)
const clamp = (x) => min(1, max(0, x))
const bell = (x, y) => exp(-x * x - y * y)
const traits = {
  rider: { seed: 5681, cheek: 2.35, lid: 0.68, jaw: -0.35, flush: 0.062, brow: 28 },
  pusher: { seed: 4407, cheek: 1.05, lid: 0.93, jaw: 0.87, flush: 0.048, brow: 34 },
  girl: { seed: 7107, cheek: 1.31, lid: 0.79, jaw: -0.51, flush: 0.051, brow: 31 },
  mother: { seed: 8935, cheek: 0.83, lid: 1.13, jaw: 0.74, flush: 0.053, brow: 36 },
}

// Use each mesh's own landmarks. Displacements are in millimetres, before
// the smile and blink targets, so they travel with both expressions.
export function shape(id, p, x, y, z, i, c) {
  const { cheek, lid, jaw, flush } = traits[id],
    mom = id === 'mother'
  const front = clamp((z - 34) / 22),
    a = abs(x),
    s = Math.sign(x)
  const [ex, ey] = p.eye,
    dx = a - ex,
    dy = y - ey
  const pad = bell((dx - 6) / 19, (y + 22) / 16) * front
  const hollow = bell(dx / 14, (dy + 12 - 0.012 * dx * dx) / 4.8) * front
  const eyelid = bell(dx / 11, (dy - 3) / 4) * front
  const chin = bell((a - 27) / 15, (y - p.mouth - 1) / 16) * front
  const ear = clamp((a - 55) / 15) * bell(z / 21, (y + 10) / 23)
  const nose = bell(x / 12, (y - p.nose - 4) / 10) * front
  const arc = atan2(hypot(x, z + 6), y - 6)
  const shadow = clamp(1 - (arc - edge(id, atan2(x, z + 6))) / 0.098)
  const fold = mom ? bell((a - 17 + 0.47 * (y - p.nose)) / 4.2, (y - p.nose + 9) / 14) * front : 0
  const ao = ambient[id][i] / 255
  const shade =
    (1 - (mom ? 0.54 : 0.47) * ao ** 0.81) *
    (1 - 0.35 * shadow ** 2 - 0.085 * fold - (mom ? 0.064 : 0.032) * hollow)
  c.multiplyScalar(shade)
  c.r *= 1 + ear * 0.16 + flush * pad + 0.09 * nose
  c.g *= 1 - ear * 0.11 - flush * 0.32 * pad - 0.035 * nose
  c.b *= 1 - ear * 0.076 + 0.038 * hollow - 0.035 * nose
  const lower = bell(dx / 14, (dy + 8 - 0.014 * dx * dx) / 3) * front
  const arch = bell(dx / 19, (dy - 12) / 6) * front
  const jawline = bell((a - 44) / 15, (y - p.mouth - 4) / 20) * front
  return [
    x + s * (pad * cheek * 0.61 + jaw * jawline),
    y - lid * eyelid + (mom ? -1.12 : 0.54) * pad + 0.46 * s * arch - 0.44 * chin,
    z +
      cheek * pad +
      0.62 * arch +
      0.73 * chin +
      0.52 * nose +
      (mom ? 0.84 : 0.38) * lower -
      (mom ? 0.51 : 0.14) * hollow -
      1.35 * fold,
  ]
}

export function paintFace(id, p) {
  const { seed, brow } = traits[id],
    mom = id === 'mother',
    little = id === 'rider',
    tied = id === 'girl'
  const skin = layer(768, '#fbf7f3'),
    relief = layer(512, '#858585'),
    rough = layer(384, '#c5c5c5')
  const r = random(seed),
    ex = p.eye[0],
    ey = -p.eye[1],
    nose = -p.nose,
    mouth = -p.mouth
  glaze(rough, 0, nose - 10, 14, 27, '#777777ce')
  glaze(rough, 0, -20, 36, 19, '#81818191')
  glaze(rough, 0, mouth + 3, 17, 4, '#959595a1')
  glaze(rough, 0, mouth, 23, 2, '#fffffffc')
  glaze(skin, 0, nose - 5, 13, 11, '#e9715729')
  glaze(skin, 0, mouth + 9, 16, 4, '#9b59443b')
  for (let i = 0; i < 320; i++) {
    const x = r() * 139 - 70,
      y = r() * 133 - 56
    glaze(skin, x, y, 1 + r() * 6, 1 + r() * 6, i % 4 ? '#ad693809' : '#ffebe31b')
  }
  for (const s of [-1, 1]) {
    for (const c of [skin, rough, relief]) {
      c.save()
      c.scale(s, 1)
    }
    glaze(skin, ex + 5, 25, 29, 22, little ? '#f072652b' : mom ? '#c5534121' : '#f0726022')
    glaze(skin, ex, ey + 1, 22, 13, mom ? '#6b3d3268' : '#74433a4a')
    glaze(skin, ex - 4, ey + 9, 17, 6, mom ? '#77434135' : '#7743411d')
    glaze(skin, 9, nose, 6, 4, '#80352552')
    glaze(rough, ex + 3, 22, 17, 15, '#75757566')
    glaze(rough, ex, ey + 2, 15, 6, '#6e6e6e9a')
    const start = ex - brow * 0.49
    const rise = mom ? 4.18 : little ? 2.77 : tied ? 3.44 : 2.65
    const base = ey - (mom ? 14.3 : little ? 11.9 : tied ? 13.5 : 12.7)
    glaze(skin, ex, base - rise * 0.65, brow * 0.62, 4.2, '#70423369')
    for (let j = 0; j < (mom ? 207 : little ? 131 : tied ? 138 : 178); j++) {
      const t = r(),
        x = start + brow * t,
        y =
          base -
          rise * sin(3.18 * t) +
          1.39 * t +
          s * 0.53 +
          (r() + r() - 1) * (tied ? 3.2 : 4.65) * (1 - 0.46 * t)
      const up = 2.66 * (1 - t) ** 3 - 2.1 * t
      const len = 1.21 + 1.67 * t + r() * 1.83
      line(
        skin,
        r() < 0.35 ? '#65433297' : '#302222a6',
        0.14 + 0.216 * r(),
        x,
        y,
        x + 0.41 * len,
        y - up * 0.61 - 0.71,
        x + len,
        y - up,
      )
    }
    // Soft upper lid, individual lashes and a warm tear duct.
    for (const [c, ink, width] of [
      [skin, '#743d2c49', 0.56],
      [relief, '#45454581', 0.84],
    ]) {
      line(c, ink, width, ex - 11, ey - 0.36, ex - 1, ey - 9.42, ex + 12, ey - 1.91)
    }
    glaze(skin, ex - 12, ey + 1, 3.2, 1.7, '#bd4c405b')
    for (let j = 0; j < 46; j++) {
      const t = r(),
        x = ex - 11 + t * 23,
        y = ey - 0.36 - 3.68 * sin(t * 3.03) - 1.43 * t
      line(
        skin,
        '#4324206b',
        0.12 + r() * 0.15,
        x,
        y,
        x + 0.43,
        y - 0.68,
        x + t * 0.93,
        y - 0.6 - r() * (tied ? 1.3 : 0.85),
      )
    }
    if (mom) {
      for (let j = 0; j < 3; j++) {
        const x = ex + 10 + j * 0.85,
          y = ey + 0.23 + j * 1.74
        line(
          skin,
          '#8d493230',
          0.33 + r() * 0.32,
          x,
          y,
          x + 5,
          y + j * 0.4,
          x + 9 + r() * 4,
          y - 2.5 + j * 2.65,
        )
      }
      for (const [c, col] of [
        [skin, '#89463028'],
        [relief, '#4d4d4d8f'],
      ]) {
        line(c, col, 0.64, ex - 11, ey + 6, ex, ey + 15.5, ex + 13, ey + 5.9)
        line(c, col, 0.77, 16, nose, 21, nose + 4, 27, mouth + 4)
      }
    }
    for (let j = 0; j < (mom ? 54 : 18); j++) {
      glaze(
        skin,
        10 + r() * 42,
        10 + r() * 24,
        0.38 + r() * 0.86,
        0.33 + r() * 0.84,
        mom ? '#8843221e' : '#93482120',
      )
    }
    for (const c of [skin, rough, relief]) c.restore()
  }
  for (let i = 0; i < (mom ? 9100 : 4700); i++) {
    const x = r() * 136 - 68,
      y = r() * 124 - 46,
      w = 0.12 + r() * 0.17
    oval(relief, '#39393978', x, y, w, 1.24 * w)
    oval(skin, '#7c452814', x, y, w, w)
  }
  for (const [c, strength] of [
    [skin, mom ? 0.43 : 0.34],
    [relief, 0.65],
    [rough, 0.49],
  ]) {
    c.resetTransform()
    grain(c, strength, seed + 7)
  }
  return {
    map: texture(skin),
    bumpMap: texture(relief, false),
    roughnessMap: texture(rough, false),
    bumpScale: mom ? 0.00027 : 0.00018,
  }
}
