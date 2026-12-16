import { DataTexture, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter } from 'three'
import { sin, cos, tau, gauss } from './workshop.js'
import { random } from '../stage1/relief.js'
export const size = 384
// A repeating four-harness twill. UV length is independent of camera scale.
export function weave() {
  const pixels = new Uint8Array(size * size * 4),
    r = random(724)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const k = 4 * (y * size + x),
        u = (x * tau) / size,
        v = (y * tau) / size
      const warp = sin(72 * u + 0.3 * sin(6 * v)),
        weft = cos(72 * v + 0.24 * sin(8 * u))
      const high = (Math.floor((x * 72) / size) + Math.floor((y * 72) / size)) % 4 < 2 ? warp : weft
      const f =
        0.855 +
        0.093 * high +
        0.049 * (warp + weft) +
        0.085 * (r() - 0.5) -
        0.069 * gauss(5 * sin(4 * u + 3 * v))
      pixels.fill(Math.min(255, 255 * f), k, k + 3)
      pixels[k + 3] = 255
    }
  return pixels
}
let map
export function twill() {
  if (!map) {
    map = new DataTexture(weave(), size, size)
    map.wrapS = map.wrapT = RepeatWrapping
    map.generateMipmaps = true
    map.minFilter = LinearMipmapLinearFilter
    map.magFilter = LinearFilter
    map.needsUpdate = true
  }
  return map
}
