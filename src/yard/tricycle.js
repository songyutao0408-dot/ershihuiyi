import { canvas, fill, grain, oval, random, texture, wash } from '../textures/paint.js'
import { sides, steel, vehicle } from './vehicle.js'

// The two outward-facing panels share one upright painting. Rotating the north
// panel in 3D preserves both the character order and the strokes.
function enamel(lettering) {
  const c = canvas(1024, 256),
    rand = random(lettering ? 235 : 724)
  fill(c, '#3867ae')
  if (lettering) {
    for (const y of [32, 213]) fill(c, '#f3ead2', 18, y, 988, 6)
    c.fillStyle = '#fff6de'
    c.font = 'bold 144px "Noto Sans CJK SC","Microsoft YaHei",sans-serif'
    c.textAlign = 'center'
    c.fillText('时', 157, 174)
    c.fillText('风', 867, 174)
  }
  for (let i = 0; i < 80; i++) wash(c, rand() * 1024, 220 + rand() * 80, 30 + rand() * 116, '#bb885832')
  for (let i = 0; i < 330; i++) {
    const x = rand() * 1024,
      y = i < 130 ? rand() * 256 : rand() * 21 + (i % 2 ? 235 : 0)
    const r = 0.5 + rand() ** 4 * 6
    oval(c, '#cab39188', x, y, r * 1.8, r * 0.8)
    oval(c, '#694029', x, y - 0.6, r * 1.5, r * 0.64)
    for (let j = 0; j < 6; j++)
      oval(c, '#914b29b3', x + (rand() - 0.5) * r * 5, y + (rand() - 0.5) * r * 2, rand() * 2)
  }
  grain(c, lettering ? 0.76 : 0.52)
  const mat = steel(0xffffff, 0.74, 0.12, texture(c))
  mat.name = lettering ? 'shifeng' : 'faded-blue'
  return mat
}

function wheel(k, x, z, r, w) {
  const { bar, ring, box, rubber, iron, rim, dust, contact } = k
  const t = w * 0.47,
    R = r - t - 0.004
  ring(rubber, x, r, z, R, t).scale.z = 1.16
  for (let i = 0; i < 40; i++) {
    const a = (i * Math.PI) / 20
    const lug = box(
      dust,
      x + (r - 0.011) * Math.cos(a),
      r + (r - 0.011) * Math.sin(a),
      z,
      0.018,
      r * 0.109,
      w * 0.76,
    )
    lug.rotation.z = a
    lug.rotateX(i % 2 ? 0.22 : -0.22)
  }
  for (const side of sides) {
    ring(rubber, x, r, z + side * w * 0.46, R, 0.006)
    ring(dust, x, r, z + side * w * 0.42, R - 0.026, 0.0035)
  }
  const hub = r - 1.68 * t
  bar(rim, [x, r, z - w * 0.38], [x, r, z + w * 0.38], hub, 40)
  for (const s of sides) {
    const f = z + s * w * 0.39
    ring(rim, x, r, f, hub * 0.94, 0.012)
    ring(dust, x, r, f, hub * 0.73, 0.007)
    bar(rim, [x, r, f], [x, r, f + s * 0.026], hub * 0.65, 28, hub * 0.52)
    bar(iron, [x, r, f + s * 0.025], [x, r, f + s * 0.05], hub * 0.29, 16)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3,
        u = x + hub * 0.42 * Math.cos(a),
        v = r + hub * 0.42 * Math.sin(a)
      bar(iron, [u, v, f + s * 0.025], [u, v, f + s * 0.039], 0.012, 6)
    }
  }
  contact(x, z, 0.85, 0.54)
}

function cargo(k) {
  const { box, bar, iron, blue, edge, panel, rubber } = k
  const lettering = enamel(true)
  box(iron, -0.93, 0.704, 0, 2.23, 0.105, 1.39)
  box(blue, -0.93, 0.778, 0, 2.24, 0.055, 1.46)
  box(blue, -2.03, 1.03, 0, 0.044, 0.49, 1.42)
  for (const y of [0.83, 1.23]) box(edge, -2.06, y, 0, 0.036, 0.042, 1.46)
  for (const s of sides) {
    box(blue, -0.93, 1.03, 0.708 * s, 2.24, 0.49, 0.044)
    for (const centre of [-1.81, -0.93, -0.05]) {
      const z = s * 0.761
      box(edge, centre, 0.824, z, 0.145, 0.104, 0.013)
      bar(iron, [centre - 0.088, 0.793, z], [centre + 0.088, 0.793, z], 0.015, 14)
      for (const a of [-1, 1])
        bar(iron, [centre + a * 0.052, 0.844, z], [centre + a * 0.052, 0.844, z + s * 0.012], 0.009, 6)
    }
    for (let j = 0; j < 5; j++) box(edge, -1.89 + j * 0.473, 1.022, 0.681 * s, 0.051, 0.417, 0.026)
    panel(lettering, -0.93, 1.03, 0.733 * s, 2.23, 0.485, s)
    for (const y of [0.795, 1.255]) box(edge, -0.93, y, 0.729 * s, 2.26, 0.039, 0.036)
    for (const x of [-2.03, 0.17]) {
      box(edge, x, 1.03, 0.737 * s, 0.04, 0.5, 0.033)
      box(iron, x, 1.131, 0.757 * s, 0.056, 0.12, 0.018)
    }
    for (const x of [-1.81, -1.18, -0.62, 0.02]) {
      box(blue, x, 0.774, s * 0.742, 0.075, 0.105, 0.024)
      bar(iron, [x - 0.06, 0.771, s * 0.762], [x + 0.06, 0.771, s * 0.762], 0.018)
    }
    box(iron, -0.37, 0.5, 0.426 * s, 3.49, 0.14, 0.092)
    for (const x of [-1.88, -0.45]) box(iron, x, 0.602, 0.426 * s, 0.08, 0.19, 0.082)
    box(rubber, -1.52, 0.42, 0.591 * s, 0.025, 0.49, 0.263).rotation.z = 0.13
    box(edge, -1.1, 0.75, 0.569 * s, 0.81, 0.035, 0.33)
    wheel(k, -1.1, 0.591 * s, 0.355, 0.208)
  }
  bar(iron, [-1.1, 0.355, -0.59], [-1.1, 0.355, 0.59], 0.066)
  box(blue, 0.18, 1.185, 0, 0.058, 0.88, 1.443, 0.028)
  for (const y of [0.994, 1.27, 1.59]) box(edge, 0.145, y, 0, 0.042, 0.045, 1.446)
}

function engine(k) {
  const { box, bar, bend, ring, iron, leather, rubber, chrome, dust } = k
  box(iron, 0.54, 0.68, 0, 0.55, 0.58, 0.79)
  box(dust, 0.54, 0.73, 0, 0.39, 0.43, 0.86)
  box(leather, 0.54, 0.974, 0, 0.458, 0.138, 1.245, 0.055)
  box(leather, 0.254, 1.109, 0, 0.093, 0.305, 1.224, 0.035).rotation.z = 0.09
  box(rubber, 0.54, 0.657, 0.5, 0.48, 0.516, 0.135)
  for (let i = 0; i < 25; i++) box(iron, 0.54, 0.427 + i * 0.019, 0.572, 0.463, 0.006, 0.012)
  for (const x of [0.303, 0.777]) box(iron, x, 0.657, 0.58, 0.024, 0.522, 0.022)
  for (let i = 0; i < 6; i++) box(dust, 0.54, 0.51 + i * 0.05, -0.405, 0.375, 0.021, 0.082)
  ring(iron, 0.54, 0.66, -0.502, 0.206, 0.04).scale.z = 1.42
  ring(dust, 0.54, 0.66, -0.55, 0.209, 0.015)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    bar(iron, [0.54, 0.66, -0.515], [0.54 + 0.2 * Math.cos(a), 0.66 + 0.2 * Math.sin(a), -0.515], 0.022)
  }
  bar(dust, [0.54, 0.66, -0.405], [0.54, 0.66, -0.586], 0.067, 24)
  bend(
    iron,
    [
      [0.429, 0.58, -0.36],
      [0.368, 0.54, -0.667],
      [0.306, 0.69, -0.676],
      [0.306, 1.65, -0.676],
    ],
    0.033,
  )
  bar(dust, [0.306, 1, -0.676], [0.306, 1.427, -0.676], 0.058, 16)
  bar(iron, [0.306, 1.64, -0.676], [0.306, 1.659, -0.676], 0.042, 16)
  for (const s of sides) {
    box(iron, 1.126, 0.389, s * 0.425, 0.711, 0.064, 0.442)
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 6; j++)
        box(dust, 0.838 + i * 0.071, 0.425, s * (0.24 + j * 0.064), 0.044, 0.009, 0.012).rotation.y =
          (i + j) % 2 ? 0.72 : -0.72
    bar(chrome, [0.856, 0.429, s * 0.382], [0.94, 0.55, s * 0.382], 0.012)
    box(rubber, 0.94, 0.558, s * 0.382, 0.093, 0.023, 0.065)
  }
}

function cab(k) {
  const { box, ring, oval, bar, bend, iron, chrome, rubber, blue, edge } = k
  wheel(k, 1.715, 0, 0.31, 0.165)
  ring(blue, 1.715, 0.31, 0, 0.373, 0.022, -0.19, Math.PI + 0.38).scale.z = 5.4
  box(blue, 1.351, 0.966, 0, 0.139, 0.599, 1.064, 0.062).rotation.z = 0.209
  box(edge, 1.287, 1.243, 0, 0.15, 0.087, 1.061, 0.042).rotation.z = 0.21
  bar(iron, [1.37, 1.059, 0], [1.51, 1.09, 0], 0.151, 36)
  bar(chrome, [1.504, 1.089, 0], [1.544, 1.098, 0], 0.143, 36)
  oval(steel(0xffedbd, 0.18, 0.07), 1.543, 1.097, 0, 0.04, 0.124, 0.124).rotation.z = 0.21
  bar(iron, [1.16, 0.949, 0], [1.16, 1.29, 0], 0.031)
  for (const s of sides) {
    bar(iron, [1.715, 0.31, s * 0.141], [1.429, 0.957, s * 0.141], 0.042)
    bar(chrome, [1.71, 0.31, s * 0.142], [1.57, 0.628, s * 0.142], 0.045)
    box(blue, 1.423, 0.652, s * 0.49, 0.29, 0.604, 0.071, 0.034).rotation.z = 0.209
    bend(
      chrome,
      [
        [1.16, 1.28, 0],
        [1.163, 1.29, s * 0.21],
        [1.105, 1.36, s * 0.343],
        [0.936, 1.363, s * 0.4],
      ],
      0.018,
    )
    bar(rubber, [1.061, 1.36, s * 0.358], [0.896, 1.363, s * 0.415], 0.027)
    bend(
      iron,
      [
        [1.066, 1.36, s * 0.354],
        [1.14, 1.52, s * 0.515],
        [1.129, 1.615, s * 0.59],
      ],
      0.012,
    )
    const mirror = box(iron, 1.127, 1.685, s * 0.591, 0.055, 0.211, 0.15, 0.026)
    mirror.rotation.x = s * 0.14
    box(chrome, 1.097, 1.685, s * 0.591, 0.009, 0.187, 0.129, 0.004).rotation.x = s * 0.14
    oval(steel(0xd58a35), 1.435, 1.047, s * 0.411, 0.045, 0.05, 0.074)
  }
}

export function tricycle(root, tools) {
  const k = vehicle(root, tools, 'tricycle')
  Object.assign(k, {
    blue: enamel(false),
    edge: steel(0x315887, 0.65),
    rim: steel(0xd4ccb4, 0.56),
    dust: steel(0x574d45, 0.86, 0.08),
  })
  for (let i = 0; i < 13; i++) k.box(k.edge, -0.93, 0.807, (i - 6) * 0.101, 2.12, 0.008, 0.014)
  for (const s of sides)
    for (let j = 0; j < 8; j++) k.box(k.iron, 1.16, 0.64 + j * 0.035, 0.469 * s, 0.223, 0.009, 0.042)
  for (let j = 0; j < 15; j++) {
    const dx = (j - 7) * 0.014
    k.bar(k.chrome, [1.567, 1.099 + dx, -0.06], [1.567, 1.099 + dx, 0.06], 0.0011, 7)
  }
  cargo(k)
  engine(k)
  cab(k)
  k.contact(-0.35, 0, 5.3, 2.3)
  k.obstacle(-0.93, 2.26, 1.52)
  k.obstacle(0.899, 1.402, 1.31)
  k.obstacle(1.84, 0.48, 0.32)
  return k.finish()
}
