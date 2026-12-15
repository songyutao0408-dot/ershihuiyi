import { Sprite, SpriteMaterial, CanvasTexture, Group, Color } from 'three'
import { KITCHEN } from '../layout.js'
import { canvas, random, wash } from '../textures/paint.js'

export function chimneySmoke(scene) {
  const g = new Group(),
    r = random(921),
    c = canvas(128)
  for (let j = 0; j < 22; j++) wash(c, 44 + r() * 40, 44 + r() * 40, 23 + r() * 18, '#ffffff45', '#ffffff00')
  const map = new CanvasTexture(c.canvas),
    tint = new Color()
  for (let i = 0; i < 29; i++) {
    const puff = new Sprite(new SpriteMaterial({ map, transparent: true, depthWrite: false }))
    puff.userData.skipAO = true
    g.add(puff)
  }
  const { x, top, z } = KITCHEN.chimney
  g.position.set(x, top, z)
  scene.add(g)
  return {
    g,
    advance(seconds, p) {
      tint.set(p.mist)
      g.children.forEach((o, i) => {
        const a = (seconds / 9.5 + i / g.children.length) % 1,
          d = a * a * 4.14
        o.position.set(
          d + 0.29 * a * Math.sin(18 * a + seconds * 0.74),
          a * 4.18 + 0.095 * a * Math.sin(i + seconds * 0.6),
          d * 0.77 + 0.11 * Math.sin(a * 11),
        )
        o.scale.setScalar(0.31 + a * 2.46 + 0.21 * Math.sin(i * 4.6) * a)
        o.material.rotation = i + seconds * 0.13
        o.material.color.set(0x938c84).lerp(tint, Math.min(1, a * 1.9))
        o.material.opacity = p.smoke * 0.47 * (1 - a) ** 1.46 * (0.89 + 0.11 * Math.sin(i * 2.41))
      })
    },
  }
}
