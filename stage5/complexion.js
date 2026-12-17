import { hairline } from './swept.js'
import { ShaderChunk } from 'three'
import { canvas, texture, random, fill, oval, wash, grain } from '../src/textures/paint.js'
import cavity from './occlusion.json' with { type: 'json' }
const ambient = Uint8Array.from(atob(cavity), (c) => c.charCodeAt(0))
const { exp, sin, abs, max, min } = Math
const bell = (x, y) => exp(-x * x - y * y)
const clamp = (x) => max(0, min(1, x))

// Millimetres in head space. Keep the lip seam, lid margins and neck anchors intact.
export function age(x, y, z, index, c) {
  const a = abs(x),
    front = clamp((z - 42) / 22),
    side = Math.sign(x)
  const dx = a - 32.88
  const bag = bell(dx / 15, (y + 11 - 0.015 * dx * dx) / 3.7) * front
  const trough = bell((dx + 2) / 16, (y + 16 - 0.018 * dx * dx) / 3.4) * front
  const fold = bell((a - 20 + 0.47 * (y + 49)) / 4, (y + 59) / 16) * front
  const cheek = bell((a - 44) / 16, (y + 56) / 18) * front
  const ear = clamp((a - 64) / 14) * bell(z / 25, (y + 12) / 26)
  const nose = bell(x / 15, (y + 40) / 14) * front
  const beard =
    front *
    (0.96 * bell(x / 33, (y + 87) / 14) +
      0.78 * bell(x / 22, (y + 60) / 5) +
      0.45 * bell((a - 44) / 14, (y + 72) / 17))
  const brow = bell(dx / 22, (y - 12) / 7) * front
  const occ = ambient[index] / 255
  const shade =
    (1 - 0.62 * occ ** 0.78) * (1 - 0.065 * trough - 0.13 * fold - 0.06 * brow - 0.13 * beard)
  const h = Math.atan2(Math.hypot(x, z + 6), y - 6)
  const roots = h - hairline(Math.atan2(x, z + 6))
  c.multiplyScalar(shade * (1 - 0.51 * clamp(1 - roots / 0.087) ** 2))
  c.r *= 1 + 0.09 * bag + 0.16 * ear + 0.04 * nose - 0.07 * beard
  c.g *= 1 - 0.15 * ear - 0.06 * nose + 0.06 * beard - 0.04 * trough
  c.b *= 1 - 0.13 * ear - 0.08 * nose + 0.14 * beard + 0.06 * trough
  const lower = bell((a - 32) / 14, (y + 73) / 15) * front
  const chin = bell(x / 25, (y + 91) / 12) * front
  return [
    x + side * (1.3 * lower + 0.85 * cheek),
    y -
      1.36 * bell(dx / 12, (y - 2) / 4) * front -
      2.1 * cheek -
      1.1 * lower -
      0.55 * bag +
      0.45 * brow * side,
    z + 1.26 * bag - 0.54 * trough - 0.9 * fold + 1.35 * cheek + 1.2 * lower + 0.76 * chin + 0.93 * brow,
  ]
}

// Canvas coordinates are millimetres, with +y toward the chin.
export function layer(size, color) {
  const c = canvas(size)
  fill(c, color)
  c.translate(size / 2, size / 2)
  c.scale(size / 256, size / 256)
  c.lineCap = 'round'
  return c
}
export function line(c, col, w, x, y, cx, cy, u, v) {
  c.strokeStyle = col
  c.lineWidth = w
  c.beginPath()
  c.moveTo(x, y)
  c.quadraticCurveTo(cx, cy, u, v)
  c.stroke()
}
export function glaze(c, x, y, w, h, color, angle = 0) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(w, h)
  wash(c, 0, 0, 1, color)
  c.restore()
}
export function complexion() {
  const skin = layer(1024, '#f4f1eb'),
    relief = layer(1024, '#878787'),
    rough = layer(512, '#c3c3c3')
  const r = random(7104)
  // A sheen on the central face and lower lip, much drier temples and beard.
  glaze(rough, 0, -22, 41, 24, '#767676c0')
  glaze(rough, 0, 32, 17, 30, '#717171df')
  glaze(rough, 0, 74, 20, 4, '#bbbbbb88')
  glaze(skin, 0, 41, 16, 14, '#e7765b53')
  glaze(skin, 0, 82, 36, 24, '#7f828434')
  for (let i = 0; i < 570; i++) {
    const x = r() * 158 - 79,
      y = r() * 158 - 65
    glaze(skin, x, y, 1 + r() * 8, 1 + r() * 6, i % 3 ? '#a65e4009' : '#fdf2dc25')
  }
  // Broken folds shaded on one side, a low rounded ridge on the other.
  function crease(x0, x1, height, width, power) {
    const phase = r() * 6
    const count = Math.ceil(abs(x1 - x0) / 1.5)
    const h = (t) => height(t) + 0.17 * sin(t * 26 + phase) + 0.14 * sin(t * 47)
    for (let i = 0; i < count; i++) {
      const t = i / count,
        u = (i + 1) / count
      const w = width * (0.54 + 0.49 * r()) * sin(Math.PI * (t + u) * 0.5) ** 0.56
      const x = x0 + t * (x1 - x0),
        end = x0 + u * (x1 - x0)
      for (const [c, offset, f, col] of [
        [skin, 0, 2.5, '#80402819'],
        [skin, 0, 1, '#5b2c2160'],
        [skin, 0.73, 1.25, '#fff7e68c'],
        [relief, 0, 1.6, '#252525bf'],
        [relief, 0.78, 1.55, '#dededea6'],
      ]) {
        c.globalAlpha = power
        line(
          c,
          col,
          w * f,
          x,
          h(t) + offset,
          (x + end) * 0.5,
          h((t + u) * 0.5) + offset,
          end,
          h(u) + offset,
        )
        c.globalAlpha = 1
      }
    }
  }
  for (const [left, right, y] of [
    [-39, 34, -30],
    [-31, 41, -37.4],
    [-37, 19, -44],
    [-16, 29, -49.5],
  ]) {
    crease(
      left,
      right,
      (t) => {
        const x = left + t * (right - left)
        return y - 0.0027 * x * x + 0.86 * sin(x * 0.15 + y) + 0.41 * sin(0.27 * x)
      },
      0.68,
      y < -42 ? 0.27 : 0.43,
    )
  }
  for (const s of [-1, 1]) {
    for (const c of [skin, relief, rough]) {
      c.save()
      c.scale(s, 1)
    }
    glaze(skin, 35, 5, 25, 19, '#8244343d')
    glaze(skin, 27, 13, 17, 7, '#6c424325', -0.12)
    glaze(skin, 42, 27, 26, 22, '#cc654048')
    glaze(skin, 9, 48, 9, 5, '#8b38303a')
    glaze(skin, 40, 71, 22, 12, '#615e5e2a', -0.6)
    glaze(rough, 35, 32, 17, 16, '#7171716a')
    glaze(rough, 30, 4, 18, 6, '#7373738a')
    glaze(skin, 32, -14, 25, 6, '#54352772', 0.04)
    for (let j = 0; j < 3; j++) {
      const height = 11.3 + j * 3.45 + r()
      crease(
        17 + j * 2,
        47 + j * 1.2,
        (t) => height - 4.8 * (2 * t - 1) ** 2 + 1.35 * t,
        0.74,
        0.47 - j * 0.13,
      )
      crease(
        44 + r() * 3,
        56 + r() * 7,
        (t) => 1 + j * 2.52 + (j * 4 - 3) * t + 0.77 * sin(t * 3),
        0.45,
        0.63,
      )
    }
    crease(16, 48, (t) => -1.4 - 4.2 * sin(3.06 * t) - 0.94 * t, 0.67, 0.9)
    crease(2.7, 6.7, (t) => -12 - 11 * t, 0.85, 0.57)
    crease(17, 31, (t) => 46 + 28 * t ** 1.27, 0.89, 0.71)
    crease(22, 28, (t) => 69 + 13 * t, 0.65, 0.62)
    // The brow grows upwards at the bridge, then falls away toward the temple.
    for (let i = 0; i < 365; i++) {
      const t = r(),
        x = 14 + 37 * t,
        y = -13.4 - 3.45 * sin(t * 3.6) + 2.9 * t + s * 0.64 + (r() + r() - 1) * (6.5 - 2.5 * t)
      const up = 3.7 * (1 - t) ** 3 - 2.9 * t
      const dx = 1.3 + 3.8 * t + 2.1 * r()
      line(
        skin,
        r() < 0.14 ? '#d0c5aeac' : r() < 0.6 ? '#231c19bd' : '#51372895',
        0.11 + 0.27 * r(),
        x,
        y,
        x + 0.44 * dx,
        y - up * 0.65 - 1.1,
        x + dx,
        y - up,
      )
    }
    for (let j = 0; j < 96; j++) {
      const x = 15 + r() * 44,
        y = 11 + r() * 34
      glaze(skin, x, y, 0.54 + r() ** 3 * 2.4, 0.48 + r() ** 3 * 1.74, '#88492819')
    }
    // Short individual follicles. Leave the vermilion and corners of the mouth clear.
    for (let j = 0; j < 3400; j++) {
      const x = r() * 54,
        y = 49 + r() * 56
      const density =
        bell(x / 23, (y - 60 + 0.1 * x) / 4.1) +
        bell(x / 31, (y - 88) / 13) +
        0.58 * bell((x - 33) / 15, (y - 77 + 0.53 * (x - 30)) / 13)
      if (r() > density * 0.72 || (y > 64 && y < 79 && x < 25)) continue
      const d = 0.21 + r() * 0.85
      line(
        skin,
        r() < 0.24 ? '#fff7df78' : '#4234313d',
        0.15 + r() * 0.19,
        x,
        y,
        x - 0.11,
        y + d * 0.5,
        x - 0.18,
        y + d,
      )
    }
    for (const c of [skin, relief, rough]) c.restore()
  }
  for (let j = 0; j < 16000; j++) {
    const x = r() * 148 - 74,
      y = r() * 149 - 53
    const w = 0.095 + r() * 0.19
    oval(relief, '#26262671', x, y, w, w * 1.32)
    oval(skin, '#56291410', x, y, w, w * 1.32)
  }
  for (const [c, f] of [
    [skin, 0.46],
    [relief, 0.66],
    [rough, 0.46],
  ]) {
    c.resetTransform()
    grain(c, f, 357)
  }
  return {
    map: texture(skin),
    roughnessMap: texture(rough, false),
    bumpMap: texture(relief, false),
    bumpScale: 0.00031,
  }
}

// A real-time approximation of the broader red lobe of skin scattering.
// Only direct diffuse receives the extra light. Preserve shadowing and specular response.
export function wrapLight(material) {
  material.onBeforeCompile = (shader) => {
    const light = ShaderChunk.lights_physical_pars_fragment.replace(
      'reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );',
      `float cosine = dot( geometryNormal, directLight.direction );
    vec3 wrap = vec3(0.29, 0.12, 0.067);
    vec3 lambert = max(vec3(0.), (cosine+wrap)/(1.+wrap));
    reflectedLight.directDiffuse += directLight.color * mix(vec3(dotNL),lambert,0.62) * diffuseBRDF * (1.-F);`,
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_physical_pars_fragment>',
      light,
    )
  }
  material.customProgramCacheKey = () => 'family-wrapped-diffuse'
}
