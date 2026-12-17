import { MeshStandardMaterial, MathUtils } from 'three'
import { canvas, fill, texture, wash, grain, oval, random } from '../textures/paint.js'
import { Batch, v, tau } from '../trees/geometry.js'
import { eyelids } from './expression.js'

// Horizontal anatomical sections in mm, relative to eye level.
// Height, half breadth, facial plane, occiput. The underside of the jaw
// closes toward the chin instead of converging at the axis of the neck.
const sections = {
  father: [
    [-108, 0, 63, 63],
    [-105, 23, 79, 34],
    [-98, 41, 85, 11],
    [-86, 57, 86, -23],
    [-75, 64, 86, -40],
    [-60, 69, 88, -65],
    [-42, 73, 88, -84],
    [-21, 76, 88, -96],
    [-10, 77, 88, -102],
    [0, 76, 88, -104],
    [16, 75, 92, -106],
    [39, 76, 91, -105],
    [62, 76, 86, -99],
    [84, 70, 74, -85],
    [101, 54, 54, -64],
    [112, 32, 30, -40],
    [117, 0, -6, -6],
  ],
  rider: [
    [-84, 0, 59, 59],
    [-81, 19, 71, 33],
    [-74, 37, 76, 6],
    [-62, 53, 79, -26],
    [-47, 61, 81, -49],
    [-30, 67, 82, -72],
    [-16, 69, 83, -86],
    [0, 70, 82, -94],
    [19, 71, 85, -99],
    [43, 72, 84, -99],
    [65, 68, 77, -91],
    [84, 58, 62, -74],
    [99, 38, 37, -48],
    [106, 0, -8, -8],
  ],
  pusher: [
    [-92, 0, 62, 62],
    [-88, 21, 75, 35],
    [-81, 33, 79, 9],
    [-67, 47, 81, -23],
    [-53, 56, 82, -46],
    [-30, 65, 84, -70],
    [-16, 68, 85, -86],
    [0, 69, 85, -95],
    [20, 70, 87, -100],
    [43, 72, 85, -98],
    [66, 68, 78, -91],
    [86, 57, 61, -73],
    [100, 38, 36, -50],
    [107, 0, -7, -7],
  ],
}

function section(rows, y) {
  let j = 1
  while (j < rows.length - 1 && rows[j][0] < y) j++
  const a = rows[Math.max(0, j - 2)],
    b = rows[j - 1],
    c = rows[j],
    d = rows[Math.min(rows.length - 1, j + 1)]
  const span = c[0] - b[0],
    f = (y - b[0]) / span
  return [1, 2, 3].map((i) => {
    const m = (span * (c[i] - a[i])) / (c[0] - a[0]),
      n = (span * (d[i] - b[i])) / (d[0] - b[0])
    return b[i] + (c[i] - b[i]) * f * f * (3 - 2 * f) + f * (1 - f) * (m * (1 - f) - n * f)
  })
}
const { smoothstep } = MathUtils
function dimensions(role) {
  const adult = role === 'father',
    young = role === 'rider'
  return {
    role,
    adult,
    young,
    eye: adult ? 31 : young ? 27 : 29,
    nose: adult ? 43 : young ? 30 : 34,
    mouth: adult ? 64 : young ? 48 : 53,
    lip: adult ? 24 : young ? 19 : 18,
    smile: adult ? 4.8 : young ? 4 : 1.9,
  }
}
function relief(x, y, p) {
  const { adult, young, eye, nose, mouth, lip, smile } = p
  const a = Math.abs(x)
  const bump = (u, t, w, h) => Math.exp(-(((a - u) / w) ** 2 + ((y - t) / h) ** 2))
  const u = (a - eye) / 14
  const lipY = -mouth + smile * (a / lip) ** 2 + 0.76 * Math.sin(a * 0.39) * Math.exp(-((a / 9) ** 2))
  const lid = Math.max(0, 1 - u * u)
  const socket =
    -4.2 * bump(eye, 1, 19, 12) +
    2.1 * bump(eye, 0, 12, 6) +
    1.36 * bump(eye, 5 * lid, 15, 3.4) +
    0.6 * bump(eye, -4 * lid, 15, 2.85) +
    (adult ? 3.2 : 1.5) * bump(eye, 13, 23, 7)
  const cheek =
    (young ? 4.3 : 3.15) * bump(eye + 6, -24, 25, 22) - (adult ? 0.55 : 0.06) * bump(49, -51, 15, 21)
  const bridge = (adult ? 12 : young ? 6 : 7.4) * bump(0, -nose * 0.49, 10, nose * 0.56)
  const tip =
    (adult ? 14 : young ? 8.4 : 10) * bump(0, -nose + 7, 11, 8.4) +
    (adult ? 7 : 5) * bump(11, -nose + 3, 6.1, 5.2) -
    1.55 * bump(8, -nose + 0.45, 3, 1.8) +
    2.3 * bump(0, -nose, 3.6, 5.2)
  const lipMask = 1 - smoothstep(a, lip * 0.36, lip * 1.18)
  const lips =
    lipMask *
    (2.15 * bump(a, lipY + 2.6, 1, 3.1) +
      2.4 * bump(a, lipY - 3.1, 1, 3.6) -
      1.12 * bump(a, lipY, 1, 1.12))
  const jaw =
    4.1 * bump(0, -mouth, 35, 20) +
    2.8 * bump(0, -mouth - 22, 21, 11) -
    1.2 * bump(lip, -mouth + smile, 4, 4) -
    1 * bump(0, -mouth - 10, 14, 3.5)
  return socket + cheek + bridge + tip + lips + jaw
}
function paint(p) {
  const { adult, young, eye, nose, mouth, lip, smile } = p
  const c = canvas(1024),
    rand = random(140 + mouth)
  fill(c, adult ? '#ca9a80' : young ? '#e2b495' : '#d9a68a')
  c.save()
  c.translate(256, 500)
  c.scale((2 * 29) / eye, 2.8)
  c.lineCap = 'round'
  function curve(color, width, x, y, cx, cy, ex, ey) {
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(cx, cy, ex, ey)
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke()
  }
  wash(c, 0, -35, 60, '#ffe1b443')
  wash(c, 0, mouth + 31, 24, '#68392d48')
  wash(c, 0, mouth + 9, 11, '#78443867')
  wash(c, 0, mouth + 21, 14, '#ffdcbe76')
  if (adult) wash(c, 0, mouth + 6, 39, '#46404250')
  for (const s of [-1, 1]) {
    c.save()
    c.scale(s, 1)
    wash(c, eye + 7, 21, 27, adult ? '#b0473440' : '#cc473154')
    wash(c, eye, -4, 20, '#743a2861')
    wash(c, eye + 4, 10, 13, '#82352e33')
    wash(c, eye + 9, 14, 12, '#ffdfb753')
    wash(c, 13, nose - 6, 10, '#7c392e68')
    wash(c, 8, nose, 6, '#5b292084')
    oval(c, '#58291882', 8, nose - 0.1, 2.9, 1.25, -0.27)
    curve('#7034296b', 1.1, 14, nose - 7, 19, nose, 11, nose + 1)
    wash(c, 5, nose - 9, 5, '#ffe1be65')
    const start = eye - 19,
      len = adult ? 40 : young ? 33 : 36
    const brow = (x) =>
      -(adult ? 16 : young ? 14 : 14) -
      (adult ? 1.9 : 4) * Math.sin(x * Math.PI) +
      x * (adult ? 5 : 1.8) +
      s * 0.7
    for (let j = 0; j < (adult ? 158 : 90); j++) {
      const f = rand(),
        x = start + f * len,
        y = brow(f) + (rand() - 0.5) * (adult ? 6 : 4) * (1 - 0.58 * f)
      curve(
        adult && j % 8 === 0 ? '#aaa19781' : adult ? '#34282592' : '#4b322e8f',
        0.45 + rand() * 0.72,
        x,
        y,
        x + 2,
        y - 3 + 3 * f,
        x + rand() * 4 + 2,
        y - 3 + 5 * f,
      )
    }
    curve('#763b2d63', 0.9, eye - 12, 4, eye + 1, 9, eye + 13, 3)
    wash(c, lip, mouth - smile, 4, '#77322497')
    if (adult) {
      curve('#7f4c3e4b', 1.2, 2, -15, 5, -22, 4, -28)
      curve('#82544646', 1.1, eye - 12, 7, eye, 18, eye + 16, 7)
      curve('#f7c2a65e', 1, eye - 9, 9, eye, 19, eye + 10, 11)
      curve('#74392c68', 1.2, eye - 14, 4, eye, 15, eye + 14, 5)
      curve('#f3c4a566', 0.9, eye - 11, 7, eye, 16, eye + 12, 8)
      curve('#8144316b', 1.2, 15, nose - 1, 24, nose + 7, 29, mouth + 2)
      for (let j = 0; j < 3; j++) {
        const y = -27 - 8 * j
        curve('#81503f5c', 0.86, 0, y, 15, y + 1, 30 + 5 * rand(), y - 3)
        curve('#fbd4b64e', 0.74, 0, y + 1, 15, y + 2, 31, y - 2)
        curve('#76362756', 0.86, eye + 13, j - 2, eye + 17, j * 3 - 3, eye + 24, j * 5 - 4)
      }
      for (let j = 0; j < 185; j++) oval(c, '#432b2538', rand() * 31, mouth - 8 + rand() * 36, 0.28, 0.44)
      for (let j = 0; j < 64; j++) oval(c, '#69372c32', 22 + rand() * 35, rand() * 46, rand() * 0.91)
    }
    c.restore()
  }
  // A shallow upper bow and a fuller lower lip. Keep the elder boy intent.
  for (let x = -lip; x < lip; x += 0.3) {
    const f = Math.abs(x) / lip,
      h = 1 - f * f
    const y = mouth - smile * f * f - 0.76 * Math.sin(Math.abs(x) * 0.39) * Math.exp(-((x / 9) ** 2))
    fill(c, adult ? '#884b40ac' : '#af6457a2', x, y - 3.75 * h, 0.5, 4 * h)
    fill(c, adult ? '#ae6a5db1' : '#c87970a0', x, y, 0.5, 4.9 * h)
    fill(c, '#582722ad', x, y - 0.45, 0.5, 1 + (0.3 + (young ? 2.2 : 0)) * h)
    if (young && h > 0.52) fill(c, '#ffeed4ab', x, y - 0.15, 0.5, 1.45 * h)
  }
  curve('#ffd4bb93', 0.92, -7, mouth + 3, 0, mouth + 4, 7, mouth + 3)
  c.restore()
  grain(c, 0.23)
  return new MeshStandardMaterial({ map: texture(c), roughness: 0.84 })
}

export function sculpt(parent, k, role, h) {
  const p = dimensions(role),
    rows = sections[role],
    top = rows.at(-1)[0],
    bottom = rows[0][0]
  const head = k.frame(parent, 'head-' + role, 0, h, 0)
  const material = paint(p)
  // Each complete horizontal ring passes the temples toward the occiput.
  const face = k.cloth(
    head,
    material,
    (u, t) => {
      const angle = tau * (u - 0.5),
        y = top - (top - bottom) * t
      const [w, front, back] = section(rows, y)
      const x = w * Math.sin(angle),
        cs = Math.cos(angle)
      const depth = (front - back) * 0.5
      const z =
        front -
        depth * (1 - cs) +
        (cs > 0 ? smoothstep(cs, 0, 0.8) * (relief(x, y, p) + (0.004 * x * x * depth) / 90) : 0)
      return [x * 0.001, y * 0.001, z * 0.001]
    },
    132,
    144,
  )
  face.name = 'sculpt-' + role
  const { uv, position } = face.geometry.attributes
  for (let i = 0; i < uv.count; i++) {
    const angle = (uv.getX(i) - 0.5) * tau,
      dist = Math.abs(angle)
    const x = position.getX(i) * 1000
    const coord = dist < 1.56 ? x : Math.sign(angle) * (Math.abs(x) + (dist - 1.56) * 59)
    uv.setXY(i, 0.25 + (29 * coord) / p.eye / 512, 0.5 + (6 + 1.4 * position.getY(i) * 1000) / 512)
  }
  // Raise the corners with the cheek tissue. The original UVs stay
  // attached, so the painted lip line moves with the surface.
  const smile = face.geometry.clone()
  const lifted = smile.attributes.position
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) * 1000,
      y = position.getY(i) * 1000,
      z = position.getZ(i) * 1000
    if (z < 35) continue
    const corner = Math.exp(-(((Math.abs(x) - p.lip) / 13) ** 2 + ((y + p.mouth) / 13) ** 2))
    const cheek = Math.exp(-(((Math.abs(x) - p.eye - 6) / 21) ** 2 + ((y + 19) / 14) ** 2))
    const strength = smoothstep(z, 35, 65) * (x > 0 ? 1 : 0.85)
    lifted.setXYZ(
      i,
      (x + Math.sign(x) * corner * strength * 1.45) * 0.001,
      (y + (corner * 2.9 + cheek * 1.85) * strength) * 0.001,
      (z + (cheek * 1.8 - corner * 0.64) * strength) * 0.001,
    )
  }
  smile.computeVertexNormals()
  face.geometry.morphAttributes.position = [lifted]
  face.geometry.morphAttributes.normal = [smile.attributes.normal]
  face.updateMorphTargets()
  head.userData.expression = eyelids(material, role)
  const ear = k.oval3
  for (const s of [-1, 1]) {
    const w = p.adult ? 76 : 69
    const shell = k.frame(head, 'ear', s * w * 0.001, -0.012, 0.002, s * 0.74)
    ear(shell, p.adult ? 0xba856e : 0xce9478, 0, 0, 0, 0.014, 0.028, 0.01)
    ear(shell, p.adult ? 0x9c5946 : 0xbb7360, 0, 0.003, 0.005, 0.009, 0.018, 0.0056)
    ear(shell, p.adult ? 0xae6c56 : 0xc98770, s * 0.002, 0.006, 0.007, 0.006, 0.011, 0.004)
    ear(shell, 0x844035, -s * 0.004, -0.002, 0.009, 0.0046, 0.0058, 0.0025)
    ear(shell, p.adult ? 0xca9679 : 0xe1a383, -s * 0.004, -0.004, 0.01, 0.005, 0.008, 0.003)
  }
  hair(head, k, p, rows, top)
  return head
}

function hair(head, k, p, rows, top) {
  const rand = random(47 + p.mouth)
  const { adult, young } = p
  function edge(a) {
    const s = Math.abs(a)
    const fringe = adult
      ? 57 + 10 * Math.sin(a * 3) ** 2 + 2 * Math.sin(13 * a)
      : young
        ? 30 + 5 * Math.sin(a * 6 + 1) + 5 * a + 2.3 * Math.cos(17 * a)
        : 45 + 4 * Math.sin(a * 3) + 2 * Math.cos(11 * a)
    return (
      fringe * (1 - smoothstep(s, 0.53, 1.13)) +
      12 * smoothstep(s, 0.53, 1.13) -
      18 * Math.exp(-((s - 1.27) ** 2) / 0.009) -
      49 * smoothstep(s, 1.58, 2.31)
    )
  }
  function at(a, f, extra = 0) {
    const y = top - (top - edge(a)) * f
    const [w, b, c] = section(rows, Math.min(top, y))
    const h =
      (adult ? 5 : young ? 7 : 5) * (1 - f) +
      extra +
      Math.sin(f * Math.PI) * (2.8 + 1.4 * Math.sin(a * 4 + f) + 0.7 * Math.cos(19 * a + 3 * f))
    const r = 1 + (h + 1.9) / 78
    const x = w * Math.sin(a)
    const cs = Math.cos(a)
    const z =
      (b + c) / 2 +
      ((b - c) / 2) * cs * r +
      (cs > 0 ? (0.004 * x * x * smoothstep(cs, 0, 0.8) * (b - c)) / 180 : 0)
    return v(x * r, y + h, z).multiplyScalar(0.001)
  }
  const map = canvas(1024, 512)
  fill(map, adult ? '#292728' : '#181515')
  for (let i = 0; i < 3800; i++) {
    const x = rand() * 1024
    map.beginPath()
    map.moveTo(x + 25, 0)
    map.quadraticCurveTo(x - 30, 365, x, 512)
    map.strokeStyle = adult && rand() < 0.15 ? '#95877c6e' : rand() < 0.5 ? '#090707a2' : '#64564a60'
    map.lineWidth = 0.42 + rand() * 0.8
    map.stroke()
  }
  const cap = k.cloth(
    head,
    new MeshStandardMaterial({ map: texture(map), roughness: 0.79 }),
    (u, t) => at(tau * (u - 0.5), t).toArray(),
    96,
    28,
  )
  cap.name = 'crop-' + p.role
  const locks = new Batch()
  for (let i = 0; i < 420; i++) {
    const a = (rand() - 0.5) * 3.95
    const length = (0.21 + rand() * 0.63) * (Math.abs(a) > 1.1 ? 0.37 : 1)
    const bend = (adult ? 0.19 : young ? -0.46 : 0.33) + 0.09 * Math.sin(7 * a)
    const drop = (adult ? 0.036 : young ? 0.096 : 0.057) * rand() * (Math.abs(a) > 1 ? 0.24 : 1)
    const shade =
      adult && rand() < 0.06 + 0.26 * Math.abs(a) ? 0x5b5651 : rand() < 0.45 ? 0x27211e : 0x151314
    const path = [],
      radius = []
    for (let j = 0; j <= 7; j++) {
      const f = j / 7
      const angle = a + length * bend * (1 - f) + 0.012 * Math.sin(9 * a + 3 * f)
      const t = 1 - length * (1 - f) + drop * f
      const point = at(angle, Math.min(1, t), Math.sin(f * Math.PI) * (young ? 4 : 2.4))
      if (t > 1) {
        point.y -= (t - 1) * 0.084
        point.x += (t - 1) * (young ? 0.048 : -0.019)
      }
      path.push(point)
      radius.push((0.00029 + 0.00122 * Math.sin(Math.PI * f)) * (j === 7 ? 0.6 : 1))
    }
    locks.tube(path, radius, shade, 4)
  }
  locks.build(head, 'hair-' + p.role, { roughness: 0.88 })
}
