import { canvas, random, oval } from '../textures/paint.js'
import { tau } from '../trees/geometry.js'

// A feathered, irregular damp patch that lets the original earth show through.
export function damp(parent, { face }, x, z, radius) {
  if (typeof document === 'undefined') return
  const c = canvas(384),
    r = random(67)
  for (let i = 0; i < 2600; i++) {
    const a = r() * tau,
      d = Math.sqrt(r()) * (131 + 14 * Math.sin(a * 5) + 12 * Math.sin(a * 9))
    oval(c, '#371c0b22', 192 + d * Math.cos(a), 192 + d * Math.sin(a), 3 + r() * 18, 3 + r() * 13)
  }
  for (let i = 0; i < 180; i++) oval(c, '#321d1077', r() * 384, r() * 384, r() * 2.3)
  const o = face(parent, c, x, 0.002, z, radius * 2, radius * 2, 0.48)
  o.rotation.x = -Math.PI / 2
  o.material.opacity = 0.67
  o.name = 'damp-earth'
}
