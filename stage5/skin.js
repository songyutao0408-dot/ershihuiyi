import { extend } from './neck.js'
import {
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  MeshStandardMaterial,
  Color,
  DoubleSide,
} from 'three'
import { canvas, texture, random, fill, oval, wash, grain } from '../src/textures/paint.js'
import data from './profiles.json' with { type: 'json' }
export const unpack = (s, Type = Int16Array) =>
  new Type(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer)
const faces = unpack(data.faces, Uint16Array),
  masks = unpack(data.weights, Uint8Array)
const { abs, exp, sin, cos, PI, min, max } = Math
const gauss = (x) => exp(-x * x)
const bell = (x, y) => gauss(x) * gauss(y)
const clamp = (t) => Math.min(1, Math.max(0, t))
const paint = { father: 0xbe8d70, rider: 0xe0ac88, pusher: 0xd09b78, mother: 0xd9a389, girl: 0xe4b595 }
function brush(p, id) {
  const c = canvas(1024),
    r = random(120 + p.points.length + id.length),
    dad = id === 'father',
    young = id === 'rider',
    mom = id === 'mother'
  fill(c, '#ffffff')
  c.save()
  c.translate(512, 512)
  c.scale(4, 4)
  c.lineCap = 'round'
  function stroke(col, w, x, y, cx, cy, u, v) {
    c.strokeStyle = col
    c.lineWidth = w
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(cx, cy, u, v)
    c.stroke()
  }
  const [eye] = p.eye
  for (const s of [-1, 1]) {
    c.save()
    c.scale(s, 1)
    wash(c, eye, 0, 20, '#78311d4a')
    wash(c, eye + 10, 25, 25, '#de523033')
    wash(c, 11, -p.nose - 5, 9, '#92281259')
    wash(c, eye + 1, 9, 17, '#7a30222e')
    const start = eye - 18,
      span = dad ? 41 : mom ? 37 : 34
    for (let j = 0; j < (dad ? 320 : mom ? 178 : 148); j++) {
      const t = r(),
        x = start + t * span,
        y =
          -(dad ? 14 : mom ? 16 : 14) +
          2 * t -
          (dad ? 3.3 : 4.6) * sin(t * 2.96) +
          s * 0.65 +
          (r() - 0.5) * (dad ? 7.6 : 4.5) * (1 - 0.58 * t)
      const lift = 3.9 * (1 - t) ** 2 - 2.4 * t
      stroke(
        dad && r() < 0.12 ? '#c6bcb095' : '#301d1a8c',
        0.16 + r() * 0.38,
        x,
        y,
        x + 1.2,
        y - 1.6 - lift * 0.52,
        x + 2 + 4 * r(),
        y - lift,
      )
    }
    if (dad || mom) {
      for (let j = 0; j < 3; j++) {
        const x = eye + 11 + r() * 3,
          y = 1 + j * 2
        stroke(dad ? '#803b2e5a' : '#8c514326', 0.38, x, y, x + 6, y + j, x + 9 + r() * 6, y - 3 + j * 3)
      }
      stroke('#7c351c40', 0.67, eye - 11, 7, eye, 19, eye + 15, 7)
      stroke('#823b2142', 0.58, 17, -p.nose - 2, 25, -p.nose + 5, 29, -p.mouth + 3)
    }
    for (let i = 0; i < (dad ? 185 : 39); i++)
      oval(c, '#7c381f36', 14 + r() * 41, r() * 58 - 8, 0.15 + r() ** 3 * 0.72, 0.22 + r() * 0.47)
    if (dad) {
      for (let j = 0; j < 440; j++) oval(c, '#453a3542', r() * 36, 60 + r() * 41, 0.15, 0.13 + r() * 0.25)
      for (let j = 0; j < 3; j++) {
        const y = -29 - j * 7.15
        for (let q = 0; q < 8; q++) {
          const start = 3.86 * q + r() * 0.84,
            h = (x) => y - 0.0028 * x * x + 1.13 * sin(x * 0.225 + j + 0.42 * s) + 0.36 * sin(0.78 * x)
          stroke(
            '#76413629',
            0.65 + r() * 0.47,
            start,
            h(start),
            start + 2,
            h(start + 2),
            start + 4,
            h(start + 4),
          )
        }
        stroke('#82453232', 0.55, 2, -14, 3.5, -19, 2.1, -24)
        stroke('#8a492d3c', 0.72, eye - 11, 9, eye, 23, eye + 17, 10)
        stroke('#9b583638', 0.57, 17 + j, -p.nose - 2, 25 + j, -p.nose + 5, 30 + j, -p.mouth + 6)
        wash(c, 31, 14, 11, '#88402b16')
      }
    }
    c.restore()
  }
  c.restore()
  grain(c, dad ? 0.59 : 0.4)
  return texture(c)
}
export function skin(head, id) {
  const p = data[id],
    v = unpack(p.points),
    [cx, cy, cz] = p.eye,
    dad = id === 'father',
    kid = ['girl', 'rider', 'pusher'].includes(id)
  const base = new Color(paint[id]),
    col = new Color(),
    g = new BufferGeometry(),
    rgb = [],
    points = [],
    uv = [],
    smile = [],
    close = []
  for (let i = 0; i < v.length; i += 3) {
    const x = v[i] / 100,
      y = v[i + 1] / 100,
      z = v[i + 2] / 100,
      a = abs(x),
      dx = a - cx,
      dy = y - cy
    const front = clamp((z - 28) / 29)
    const lips = masks[i] / 255,
      lid = masks[i + 1] / 255,
      lash = masks[i + 2] / 255
    const corner = bell((a - p.corner) / 12, (y - p.mouth) / 11) * front
    const apple = bell((a - cx - 6) / 19, (y + 21) / 13) * front
    const soot = bell((a - 9) / 4, (y - p.nose) / 2.7) * front
    const temple = bell((a - 66) / 16, (y - 13) / 31)
    col.copy(base).lerp(new Color(0xb05240), apple * 0.27 + temple * 0.1)
    col.lerp(new Color(y > p.mouth ? 0x974944 : 0xbc645b), lips * (dad ? 0.62 : 0.72))
    col.lerp(new Color(0x974335), lid * 0.45).lerp(new Color(0x2f1915), lash ** 2 * 0.92)
    const shade =
      1 -
      0.58 * soot -
      0.32 * corner -
      0.24 * bell(x / 32, (y - p.mouth + 15) / 6) * front -
      0.2 * bell(dx / 20, dy / 11) * front -
      0.35 * clamp((-y - 66) / 41) * clamp((70 - z) / 31)
    col.multiplyScalar(shade)
    if (dad) col.lerp(new Color(0x735d58), 0.21 * front * bell(x / 34, (y + 82) / 23))
    rgb.push(...col.toArray())
    points.push(x / 1000, y / 1000, z / 1000)
    // Fold the UVs away from the painted features behind the ears.
    uv.push(0.5 + x / 256, 0.5 + (y * front - 118 * (1 - front)) / 256)
    const rise = corner * (x > 0 ? 3.64 : 3.25)
    smile.push(
      (x + Math.sign(x) * corner * 1.77) / 1000,
      (y + rise + apple * 1.72) / 1000,
      (z + apple * 1.75 - corner * 0.94) / 1000,
    )
    const seam = cy - 1.95 + 0.008 * dx * dx
    const squeeze = front * clamp((16 - abs(dx)) / 5) * clamp((12 - abs(dy)) / 7.6)
    close.push(x / 1000, (y + (seam - y) * squeeze) / 1000, (z + 1.82 * squeeze) / 1000)
  }
  const attr = (values) => new Float32BufferAttribute(values, 3)
  const indices = [...faces]
  const follow = extend(head, id, base, points, uv, rgb, indices)
  smile.push(...points.slice(v.length))
  close.push(...points.slice(v.length))
  g.setIndex(indices)
  g.setAttribute('color', attr(rgb))
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  g.morphAttributes.position = [attr(smile), attr(close)]
  g.morphAttributes.normal = g.morphAttributes.position.map((a) => {
    g.setAttribute('position', a)
    g.computeVertexNormals()
    return g.attributes.normal.clone()
  })
  g.setAttribute('position', attr(points))
  g.computeVertexNormals()
  // Relative morphs leave the moving neck in place during a blink or smile.
  for (const name of ['position', 'normal']) {
    for (const target of g.morphAttributes[name]) {
      const src = g.attributes[name].array
      for (let i = 0; i < src.length; i++) target.array[i] -= src[i]
    }
  }
  g.morphTargetsRelative = true
  const mat = new MeshStandardMaterial({
    map: brush(p, id),
    vertexColors: true,
    roughness: kid ? 0.65 : 0.73,
    side: DoubleSide,
  })
  mat.bumpMap = mat.map
  mat.bumpScale = 0.00013
  const m = new Mesh(g, mat)
  m.name = 'kin_skin_' + id
  m.castShadow = m.receiveShadow = true
  head.add(m)
  return { face: m, follow }
}
function iris(id) {
  const c = canvas(384),
    r = random(930 + id.length)
  fill(c, '#bda79a')
  wash(c, 192, 192, 160, '#fff6dfdd')
  oval(c, '#211716', 192, 192, 58)
  oval(c, '#533421', 192, 192, 51)
  for (let i = 0; i < 440; i++) {
    const a = r() * PI * 2
    c.strokeStyle = i % 3 ? '#24130e6b' : '#b377424a'
    c.lineWidth = 1 + r()
    c.beginPath()
    c.moveTo(192 + cos(a) * 23, 192 + sin(a) * 23)
    const length = 34 + r() * 19
    c.lineTo(192 + cos(a) * length, 192 + sin(a) * length)
    c.stroke()
  }
  oval(c, '#171216', 192, 192, 29)
  wash(c, 172, 169, 18, '#fff8e7a3')
  oval(c, '#fff4dc', 172, 173, 6.2, 5.2)
  oval(c, '#fff2dcaa', 181, 171, 2.4)
  return texture(c)
}
export function eyes(head, id) {
  const [cx, cy, cz] = data[id].eye
  return [-1, 1].map((s) => {
    const g = new BufferGeometry(),
      points = [],
      uv = [],
      index = [],
      rgb = []
    for (let j = 0; j <= 22; j++)
      for (let i = 0; i <= 42; i++) {
        const x = (i / 42 - 0.5) * 31,
          y = (j / 22 - 0.5) * 17
        const z = cz + 0.55 - (x * x + y * y) / 32 - 0.125 * x
        points.push((s * (cx + x)) / 1000, (cy + y) / 1000, z / 1000)
        uv.push(0.5 + (s * x) / 38.4, 0.5 + y / 38.4)
        const shade = 0.94 - 0.58 * clamp((y + 1) / 6) - 0.37 * clamp((abs(x) - 5) / 9)
        rgb.push(shade, 0.95 * shade, 0.92 * shade)
        const k = points.length / 3 - 1
        if (i && j)
          index.push(
            ...(s > 0 ? [k - 44, k - 43, k, k - 44, k, k - 1] : [k - 44, k, k - 43, k - 44, k - 1, k]),
          )
      }
    g.setIndex(index)
    g.setAttribute('position', new Float32BufferAttribute(points, 3))
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
    g.computeVertexNormals()
    const m = new Mesh(
      g,
      new MeshStandardMaterial({ map: iris(id), vertexColors: true, roughness: 0.33 }),
    )
    m.name = 'kin_eye_' + id + (s > 0 ? 'L' : 'R')
    m.receiveShadow = true
    head.add(m)
    return (look) => {
      m.material.map.offset.set((-look.x * 0.84 + s * 0.18) / 38.4, (look.y * 0.72 - 0.35) / 38.4)
      m.position.z = -0.005 * look.z ** 2
      m.visible = look.z < 0.98
    }
  })
}
