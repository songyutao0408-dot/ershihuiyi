import { DataTexture, LinearFilter, LinearMipmapLinearFilter } from 'three'
import { sin, cos, abs, gauss, clamp } from './form.js'
import { random } from '../src/textures/paint.js'
export const size = 384
export function veins() {
  const noise = random(935),
    data = new Uint8Array(size * size * 4)
  const line = (q, w) => gauss((q - Math.round(q)) / w)
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const y = (j + 0.5) / size,
        u = ((i + 0.5) / size) * 2 - 1,
        x = abs(u),
        k = (j * size + i) * 4
      const r = noise()
      const core = gauss(u / (0.018 - 0.011 * y))
      const arc = 7.5 * y - 1.09 * x - 0.49 * x * x + 0.22 * sin(3 * y + x) + 0.021 * sin(25 * u + y * 12)
      const rib = line(arc, 0.036) * (1 - x * x)
      const vein = line(arc * 3.35 + sin(15 * x + y * 8) * 0.45, 0.08) * x
      const speck = sin(23 * y - 21 * u) + cos(60 * x + y * 28) + sin(153 * x + y * 92)
      const tint =
        0.59 + 0.12 * r + 0.033 * speck + 0.1 * cos(arc * 6.283) + 0.165 * vein + 0.36 * rib + 0.54 * core
      const dry = clamp((speck - 2.34) * 1.7) * x + 0.23 * x ** 7
      data[k] = 255 * clamp(tint + 0.27 * dry)
      data[k + 1] = 255 * clamp(tint - 0.32 * dry)
      data[k + 2] = 255 * clamp(tint - 0.46 * dry)
      data[k + 3] = 255
    }
  return data
}
let map
export function bladeTexture() {
  if (!map) {
    map = new DataTexture(veins(), size, size)
    map.generateMipmaps = true
    map.magFilter = LinearFilter
    map.minFilter = LinearMipmapLinearFilter
    map.needsUpdate = true
  }
  return map
}
