import {
  Mesh,
  MeshStandardMaterial,
  Vector3,
  TubeGeometry,
  CatmullRomCurve3,
  DoubleSide,
  PlaneGeometry,
  SphereGeometry,
} from 'three'
import { canvas, texture, grain, oval, fill, stroke, random } from '../textures/paint.js'
import { lathe } from '../well/pump.js'

export const gold = 0xc0964e,
  black = 0x272525,
  porcelain = 0xf0e8d2
export function craft(kit) {
  const { part, box, paint } = kit
  const ball = (g, col, x, y, z, w, h = w, d = w) => {
    const o = part(g, new SphereGeometry(1, 20, 14), paint(col), x, y, z)
    o.scale.set(w, h, d)
    return o
  }
  function line(g, col, r, ...points) {
    return part(
      g,
      new TubeGeometry(
        new CatmullRomCurve3(points.map((p) => new Vector3(...p))),
        points.length * 4,
        r,
        7,
      ),
      paint(col),
      0,
      0,
      0,
    )
  }
  function pot(g, col, x, y, z, profile) {
    return part(g, lathe(profile), paint(col), x, y, z)
  }
  function solid(g, x, y, z, w, h, d) {
    const o = box(g, 0, x, y, z, w, h, d)
    o.visible = false
    o.userData.solid = true
    return o
  }
  function cloth(g, material, fn, u = 40, v = 20) {
    const geo = new PlaneGeometry(1, 1, u, v)
    const { position, uv } = geo.attributes
    for (let i = 0; i < position.count; i++) position.setXYZ(i, ...fn(uv.getX(i), 1 - uv.getY(i)))
    geo.computeVertexNormals()
    const o = part(g, geo, material, 0, 0, 0)
    o.material.side = DoubleSide
    o.castShadow = !material.transparent
    o.userData.skipAO = material.transparent
    return o
  }
  return { ...kit, ball, line, pot, solid, cloth }
}
export function painted(bg, draw, roughness = 0.58) {
  const c = canvas(512)
  fill(c, bg)
  draw(c, random(87))
  grain(c, 0.44)
  return new MeshStandardMaterial({ map: texture(c), roughness })
}
export function flower(c, x, y, r, col) {
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5
    oval(c, col, x + r * Math.cos(a), y + r * Math.sin(a), r * 0.86)
  }
  oval(c, '#eac573', x, y, r * 0.55)
}
export function clock(g, x, y, z, r, { frame, drum, ring, face, box }) {
  const k = frame(g, 'clock', x, y, z)
  drum(k, 0x9e592d, 0, 0, -0.04, r * 1.15, r * 1.15, 0.076, 48).rotation.x = Math.PI / 2
  ring(k, r > 0.1 ? 0xcac8bf : gold, 0, 0, 0.004, r, 0.009)
  const c = canvas(512)
  oval(c, '#f9e8c6', 256, 256, 255)
  c.translate(256, 256)
  c.fillStyle = '#291811'
  c.font = 'bold 54px serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (let j = 1; j <= 60; j++) {
    const a = (j * Math.PI) / 30,
      X = Math.sin(a),
      Y = -Math.cos(a)
    stroke(c, '#472b15', j % 5 ? 2 : 6, [
      [X * 230, Y * 230],
      [X * 246, Y * 246],
    ])
    if (!(j % 5)) c.fillText(j / 5, X * 191, Y * 191)
  }
  for (const i of [-1, 1]) oval(c, '#25190b', i * 82, 68, 10)
  face(k, c, 0, 0, 0.003, r * 2, r * 2)
  // Two recessed winding bushes and the central arbor, level with the dial.
  for (const sign of [-1, 1]) {
    ring(k, 0x936640, sign * 0.32 * r, -0.265 * r, 0.004, 0.046 * r, 0.009 * r)
    drum(k, 0x372c23, sign * 0.32 * r, -0.265 * r, 0.004, 0.03 * r, 0.03 * r, 0.002, 10).rotation.x =
      Math.PI / 2
  }
  drum(k, gold, 0, 0, 0.009, r * 0.046, r * 0.046, 0.006, 14).rotation.x = Math.PI / 2
  const lens = new MeshStandardMaterial({
    color: 0xfffbee,
    roughness: 0.13,
    transparent: true,
    opacity: 0.079,
    depthWrite: false,
  })
  const cover = new SphereGeometry(1, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2)
  const glass = new Mesh(cover, lens)
  glass.name = 'clock-crystal'
  glass.rotation.x = Math.PI / 2
  glass.position.z = 0.005
  glass.scale.set(r * 0.972, 0.017, r * 0.972)
  k.add(glass)
  const hands = [0.49, 0.77, 0.86].map((l, i) => {
    const arm = frame(k, 'hand', 0, 0, 0.005 + i * 0.001)
    box(arm, i === 2 ? 0xa14129 : black, 0, l * r * 0.41, 0, r * [0.08, 0.05, 0.022][i], l * r, 0.001)
    return arm
  })
  return (date) => {
    const s = date.getSeconds(),
      m = date.getMinutes() + s / 60
    const angles = [(date.getHours() + m / 60) / 12, m / 60, s / 60]
    hands.forEach((arm, i) => (arm.rotation.z = -angles[i] * Math.PI * 2))
  }
}
