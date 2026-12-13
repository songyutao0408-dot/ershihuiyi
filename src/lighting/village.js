import {
  Group,
  Mesh,
  PlaneGeometry,
  MeshStandardMaterial,
  CanvasTexture,
  SRGBColorSpace,
  DoubleSide,
} from 'three'
import { canvas, random, oval, fill } from '../textures/paint.js'

export function village(scene, root) {
  const g = new Group(),
    r = random(814)
  const mat = root.getObjectByName('ground').material.clone()
  mat.map = mat.map.clone()
  mat.map.repeat.set(20, 20)
  mat.vertexColors = false
  mat.bumpMap = mat.roughnessMap = null
  mat.color.set(0xb9a58d)
  const soil = new Mesh(new PlaneGeometry(380, 380), mat)
  soil.rotation.x = -Math.PI / 2
  soil.position.y = -0.025
  soil.receiveShadow = true
  g.add(soil)
  // Two rings of irregular crowns and roof ridges. Alpha cutouts retain
  // gaps of sky between the trunks and let distance fog separate the rows.
  for (let row = 0; row < 2; row++) {
    const c = canvas(2048, 384)
    for (let i = 0; i < 67; i++) {
      const x = r() * 2048,
        h = 96 + r() * 248,
        w = 11 + r() * 22
      fill(c, '#50463d', x, 384 - h, 4, h)
      for (let j = 0; j < 75; j++) {
        const a = r() * Math.PI * 2,
          k = Math.sqrt(r())
        oval(
          c,
          r() < 0.5 ? '#374336' : '#4d5039',
          x + w * k * Math.cos(a),
          384 - h * 0.62 + h * 0.39 * k * Math.sin(a),
          2 + r() * 9,
          4 + r() * 16,
        )
      }
    }
    for (let i = 0; i < 9; i++) {
      const x = r() * 2048,
        w = 92 + r() * 187,
        h = 46 + r() * 41
      fill(c, '#806653', x, 384 - h, w, h)
      c.fillStyle = '#463c37'
      c.beginPath()
      for (const [dx, dy] of [
        [-14, 0],
        [26, -19],
        [w - 22, -19],
        [w + 15, 0],
      ])
        c.lineTo(x + dx, 384 - h + dy)
      c.fill()
    }
    const map = new CanvasTexture(c.canvas)
    map.colorSpace = SRGBColorSpace
    const material = new MeshStandardMaterial({ map, side: DoubleSide, alphaTest: 0.42 })
    const radius = 48 + row * 15
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 + row * 0.32,
        h = 6 + row * 2 + r() * 3
      const belt = new Mesh(new PlaneGeometry(radius * 0.66, h), material)
      belt.position.set(Math.sin(a) * radius, h / 2 - 0.2, Math.cos(a) * radius)
      belt.rotation.y = a
      g.add(belt)
    }
  }
  scene.add(g)
  return g
}
