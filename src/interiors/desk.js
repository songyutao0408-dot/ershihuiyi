import { Batch, v } from '../trees/geometry.js'
import { MeshStandardMaterial, PointLight } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { canvas, fill, texture, stroke, oval } from '../textures/paint.js'
import { WEST_ROOM as W } from '../layout.js'
import { clock, gold, porcelain, flower, black, painted } from './craft.js'

function television(root, { box, frame, ring, part, drum }) {
  const { x, y, z } = W.tv
  const g = frame(root, 'black-white-tv', x, y, z)
  const shell = new MeshStandardMaterial({ color: 0x826854, roughness: 0.46 })
  part(g, new RoundedBoxGeometry(0.453, 0.334, 0.225, 3, 0.023), shell, 0, 0.184, 0.046)
  part(g, new RoundedBoxGeometry(0.288, 0.242, 0.156, 3, 0.035), shell, -0.032, 0.18, -0.1)
  for (const X of [-0.17, 0.17]) box(g, black, X, 0.013, 0.045, 0.044, 0.026, 0.19)
  box(g, 0xafa38b, 0.172, 0.183, 0.161, 0.085, 0.296, 0.007)
  for (let i = 0; i < 2; i++) {
    drum(g, black, 0.18, 0.292 - i * 0.064, 0.174, 0.023, 0.023, 0.021).rotation.x = Math.PI / 2
    ring(g, 0xb2ada4, 0.18, 0.292 - i * 0.064, 0.186, 0.021, 0.002)
    box(g, 0xddd8b5, 0.18, 0.301 - i * 0.064, 0.187, 0.002, 0.014, 0.002)
  }
  for (let i = 0; i < 15; i++) box(g, 0x3d3832, 0.172, 0.053 + i * 0.007, 0.166, 0.07, 0.003, 0.004)
  for (let i = 0; i < 4; i++)
    drum(g, black, 0.145, 0.183 + i * 0.037, 0.167, 0.006, 0.006, 0.006).rotation.x = Math.PI / 2
  // Knurled Bakelite tuning wheels and inset screws.
  const knurl = new Batch()
  for (const y of [0.292, 0.228])
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12,
        x = 0.18 + 0.023 * Math.cos(a),
        h = y + 0.023 * Math.sin(a)
      knurl.tube([v(x, h, 0.169), v(x, h, 0.184)], 0.0012, 0x4d473e, 4)
    }
  for (const x of [0.137, 0.206])
    for (const h of [0.044, 0.322]) {
      knurl.oval(v(x, h, 0.165), 0.003, 0.003, 0.002, 0x59482e)
      knurl.tube([v(x - 0.002, h, 0.167), v(x + 0.002, h, 0.167)], 0.0005, black, 4)
    }
  knurl.build(g, 'tuning-ribs')
  for (let n = 0; n < 14; n++) box(g, 0x2e241b, -0.14 + 0.016 * n, 0.268, -0.178, 0.005, 0.068, 0.003)
  const led = drum(g, 0x8a2614, 0.145, 0.313, 0.167, 0.006, 0.006, 0.005)
  led.rotation.x = Math.PI / 2
  led.material = led.material.clone()
  part(
    g,
    new RoundedBoxGeometry(0.344, 0.297, 0.052, 4, 0.026),
    new MeshStandardMaterial({ color: 0x201d1a }),
    -0.047,
    0.184,
    0.153,
  )
  const c = canvas(320, 256),
    map = texture(c)
  map.generateMipmaps = false
  map.userData.dynamic = true
  const screen = part(
    g,
    new RoundedBoxGeometry(0.31, 0.254, 0.058, 5, 0.029),
    new MeshStandardMaterial({ map, emissiveMap: map, roughness: 0.62 }),
    -0.047,
    0.184,
    0.162,
  )
  screen.name = 'tv-screen'
  const light = new PointLight(0xbadfff, 0, 1.8)
  light.position.set(-0.05, 0.19, 0.54)
  g.add(light)
  const card = canvas(320, 256)
  fill(card, '#414141')
  for (let i = 0; i < 320; i += 16) fill(card, '#aaa', i, 0, 1, 256)
  for (let i = 0; i < 256; i += 16) fill(card, '#aaa', 0, i, 320, 1)
  oval(card, '#eaeaea', 160, 128, 111)
  oval(card, '#202020', 160, 128, 108)
  for (let i = 0; i < 8; i++) fill(card, 'hsl(0,0%,' + (i * 12 + 10) + '%)', 64 + 24 * i, 88, 24, 35)
  for (let i = 0; i < 54; i++) fill(card, '#eee', 54 + i * 4, 135, 1 + i / 34, 26)
  stroke(card, '#eee', 2, [
    [160, 15],
    [160, 240],
  ])
  fill(card, '#eee', 0, 127, 320, 2)
  fill(card, '#ddd', 91, 177, 138, 12)
  const pixels = c.createImageData(320, 256)
  function draw(t) {
    if (t < 0) {
      fill(c, '#425458')
      oval(c, '#b2d3d327', 103, 45, 76, 16, -0.21)
    } else {
      const noise = t < 1.15
      const data = pixels.data
      for (let i = 0; i < data.length; i += 4) {
        data[i] = data[i + 1] = data[i + 2] = Math.random() * 255
        data[i + 3] = noise ? 255 : 42
      }
      c.putImageData(pixels, 0, 0)
      if (!noise) {
        c.globalCompositeOperation = 'destination-over'
        c.drawImage(card.canvas, 0, 0)
        c.globalCompositeOperation = 'source-over'
      }
      for (let j = 0; j < 256; j += 3) fill(c, '#0003', 0, j, 320, 1)
      fill(c, '#0004', 0, ((t * 65) % 300) - 40, 320, 40)
      if (t < 0.38) {
        const h = Math.max(2, 256 * (t / 0.38) ** 2)
        fill(c, '#090d0c', 0, 0, 320, 128 - h / 2)
        fill(c, '#090d0c', 0, 128 + h / 2, 320, 128 - h / 2)
        fill(c, '#fff', 0, 128 - h / 2, 320, h)
      }
    }
    led.material.emissive.setHex(t < 0 ? 0 : 0xff1200)
    screen.material.emissive.setHex(t < 0 ? 0 : 0xe6f3ff).multiplyScalar(1.25 + 0.06 * Math.sin(t * 64))
    light.intensity = t < 0 ? 0 : 0.155 + 0.018 * Math.sin(t * 42)
    map.needsUpdate = true
  }
  return { screen, draw }
}

export function desk(root, k) {
  const { frame, box, line, drum, ring, ball, solid, pot } = k
  const { x, altar: a, cabinet: b, chairs: s } = W.outer.desk
  const g = frame(root, 'altar-desk', x, 0, 0)
  const wood = (...args) => box(g, 'wood', ...args, 0x9b694d)
  solid(g, 0, 0.38, 0.45, b.w, 0.76, 0.88)
  wood(0, a.h - 0.033, 0.22, a.w, 0.066, a.d)
  wood(0, 0.864, 0.39, 1.51, 0.15, 0.056)
  wood(0, 0.21, 0.09, 1.5, 0.065, 0.064)
  wood(0, b.h - 0.028, b.z0 + b.d / 2, b.w, 0.056, b.d)
  wood(0, 0.42, 0.56, 1.17, 0.67, 0.54)
  wood(0, 0.115, 0.832, 1.18, 0.082, 0.055)
  for (const dir of [-1, 1]) {
    const X = dir * 0.76
    for (const Z of [0.065, 0.37]) wood(X, 0.46, Z, 0.071, 0.92, 0.071)
    line(
      g,
      0x542813,
      0.035,
      [X - dir * 0.1, 0.951, 0.224],
      [X, 0.976, 0.224],
      [X + dir * 0.036, 1.033, 0.224],
    )
    wood(X, 1.007, 0.22, 0.067, 0.054, 0.405)
    for (let i = 0; i < 3; i++)
      ball(g, 0x532916, X - dir * (0.04 + i * 0.035), 0.8 + i * 0.021, 0.404, 0.044, 0.052, 0.024)
    wood(dir * 0.283, 0.44, 0.851, 0.55, 0.588, 0.043)
    for (const y of [0.19, 0.69]) wood(dir * 0.283, y, 0.879, 0.53, 0.035, 0.02)
    for (const offset of [0.046, 0.52]) wood(dir * offset, 0.44, 0.88, 0.032, 0.51, 0.018)
    line(
      g,
      gold,
      0.009,
      [dir * 0.073, 0.51, 0.878],
      [dir * 0.073, 0.49, 0.915],
      [dir * 0.073, 0.38, 0.915],
      [dir * 0.073, 0.36, 0.878],
    )
    wood(dir * 0.55, 0.089, 0.792, 0.086, 0.178, 0.085)
    const escutcheon = drum(g, 0xa77843, dir * 0.073, 0.49, 0.88, 0.018, 0.018, 0.009, 24)
    escutcheon.rotation.x = Math.PI / 2
    for (const h of [0.254, 0.601]) {
      box(g, 0x704020, dir * 0.545, h, 0.888, 0.044, 0.052, 0.009)
      drum(g, gold, dir * 0.54, h, 0.896, 0.004, 0.004, 0.007, 6).rotation.x = Math.PI / 2
    }
    const cx = s.dx * dir
    for (const j of [-1, 1]) {
      wood(cx + j * 0.154, 0.398, 0.872, 0.076, 0.046, 0.041)
      drum(g, 0x3d1f0f, cx + j * 0.185, 0.431, 0.898, 0.005, 0.005, 0.009).rotation.x = Math.PI / 2
    }
    solid(g, cx, 0.23, 0.69, s.w, 0.46, s.d)
    wood(cx, s.seat, 0.69, s.w, 0.05, s.d)
    for (const side of [-1, 1]) {
      wood(cx + side * 0.185, 0.225, 0.869, 0.05, 0.45, 0.05)
      wood(cx + side * 0.185, s.back / 2, 0.507, 0.05, s.back, 0.05)
      wood(cx + side * 0.185, 0.19, 0.69, 0.035, 0.041, 0.38)
    }
    wood(cx, 0.878, 0.507, 0.44, 0.075, 0.058)
    wood(cx, 0.17, 0.867, 0.38, 0.045, 0.032)
    for (let i = 0; i < 4; i++) wood(cx + (i - 1.5) * 0.085, 0.666, 0.507, 0.032, 0.37, 0.03)
  }
  box(g, 0xaf5d28, -0.46, 1.091, 0.207, 0.413, 0.22, 0.15)
  box(g, 0x713214, -0.46, 0.996, 0.21, 0.45, 0.032, 0.189)
  for (const side of [-1, 1]) {
    box(g, 0x9b4924, -0.46 + side * 0.165, 1.104, 0.29, 0.047, 0.205, 0.03)
    for (let i = 0; i < 8; i++)
      for (const d of [-1, 1])
        box(
          g,
          0xe5bf86,
          -0.46 + side * 0.165 + d * 0.009,
          1.03 + i * 0.021,
          0.307,
          0.02,
          0.005,
          0.003,
        ).rotation.z = -d * 0.56
  }
  const tick = clock(g, -0.46, 1.126, 0.307, 0.122, k)
  for (const i of [0, 1]) {
    const X = 0.51 + i * 0.147
    pot(g, 0x234547, X, 0.98, 0.14, [
      [0.06, 0],
      [0.069, 0.025],
      [0.062, 0.31],
      [0.032, 0.376],
      [0.032, 0.398],
      [0, 0.4],
    ]).material = painted(
      i ? '#287860' : '#c22c28',
      (c) => {
        for (let n = 0; n < 8; n++) flower(c, 32 + n * 64, 238, 15, '#ffeac4')
        for (const y of [60, 374, 460]) fill(c, '#d9b966', 0, y, 512, 6)
      },
      0.28,
    )
    drum(g, 0xcbb084, X, 1.387, 0.14, 0.032, 0.036, 0.033)
    line(g, black, 0.007, [X, 1.31, 0.193], [X, 1.27, 0.241], [X, 1.09, 0.207])
  }
  box(g, 0x9d2721, 0.48, 0.996, 0.316, 0.51, 0.027, 0.184)
  ball(g, porcelain, 0.375, 1.068, 0.31, 0.068, 0.062, 0.061)
  drum(g, porcelain, 0.375, 1.13, 0.31, 0.016, 0.042, 0.014)
  ring(g, porcelain, 0.438, 1.077, 0.31, 0.037, 0.009)
  line(g, porcelain, 0.013, [0.35, 1.056, 0.31], [0.29, 1.085, 0.31], [0.273, 1.114, 0.31])
  for (let i = 0; i < 4; i++)
    pot(g, porcelain, 0.52 + (i % 2) * 0.079, 1.01, 0.277 + Math.floor(i / 2) * 0.08, [
      [0, 0],
      [0.023, 0],
      [0.034, 0.06],
      [0.029, 0.06],
      [0.018, 0.012],
      [0, 0.012],
    ])
  drum(g, 0x415943, 0.09, 1.06, 0.172, 0.053, 0.053, 0.16)
  drum(g, gold, 0.09, 1.14, 0.172, 0.055, 0.055, 0.016)
  return { tick, ...television(root, k) }
}
