import { Sprite, SpriteMaterial, CanvasTexture, Group } from 'three'
import { KITCHEN } from '../layout.js'
import { canvas, random, wash } from '../textures/paint.js'

export function chimneySmoke(scene) {
  const g = new Group(),
    r = random(921),
    c = canvas(128)
  for (let j = 0; j < 22; j++) wash(c, 44 + r() * 40, 44 + r() * 40, 23 + r() * 18, '#ffffff45', '#ffffff00')
  const map = new CanvasTexture(c.canvas)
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
      g.children.forEach((o, i) => {
        const a = (seconds / 8 + i / g.children.length) % 1,
          d = a * a * 3.25
        o.position.set(
          d + 0.22 * a * Math.sin(13 * a + seconds),
          a * 3.85,
          d * 0.77 + 0.11 * Math.sin(a * 11),
        )
        o.scale.setScalar(0.38 + a * 2.5)
        o.material.rotation = i + seconds * 0.13
        o.material.color.set(p.id === 'night' ? 0x9299a8 : 0x988b81)
        o.material.opacity = p.smoke * 0.61 * (1 - a) ** 1.55
      })
    },
  }
}
