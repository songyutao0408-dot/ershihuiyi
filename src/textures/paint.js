import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'

export function random(seed = 19) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}
export function canvas(w, h = w) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c.getContext('2d', { willReadFrequently: true })
}
export function texture(c, color = true) {
  const t = new CanvasTexture(c.canvas)
  if (color) t.colorSpace = SRGBColorSpace
  t.wrapS = t.wrapT = RepeatWrapping
  t.anisotropy = 4
  return t
}
export function fill(c, col, x = 0, y = 0, w = c.canvas.width, h = c.canvas.height) {
  c.fillStyle = col
  c.fillRect(x, y, w, h)
}
export function oval(c, col, x, y, a, b = a, angle = 0) {
  c.beginPath()
  c.ellipse(x, y, a, b, angle, 0, Math.PI * 2)
  c.fillStyle = col
  c.fill()
}
export function stroke(c, col, w, points) {
  c.beginPath()
  for (const [x, y] of points) c.lineTo(x, y)
  c.strokeStyle = col
  c.lineWidth = w
  c.stroke()
}
export function wash(c, x, y, r, dark, clear = '#37211200') {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, dark)
  g.addColorStop(1, clear)
  fill(c, g, x - r, y - r, 2 * r, 2 * r)
}
// Layer soft mineral stains, pores and fine grit, all seeded for stable reloads.
export function grain(c, strength = 1, seed = 53) {
  const rand = random(seed),
    { width: w, height: h } = c.canvas
  c.save()
  c.globalCompositeOperation = 'overlay'
  for (const [s, a] of [
    [96, 0.26],
    [32, 0.17],
    [9, 0.12],
    [3, 0.13],
    [1, 0.18],
  ]) {
    const n = canvas(Math.ceil(w / s), Math.ceil(h / s))
    const pixels = n.createImageData(n.canvas.width, n.canvas.height)
    for (let i = 0; i < pixels.data.length; i += 4) {
      pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = rand() * 255
      pixels.data[i + 3] = 255
    }
    n.putImageData(pixels, 0, 0)
    c.globalAlpha = a * strength
    c.drawImage(n.canvas, 0, 0, w, h)
  }
  c.restore()
}
export function gradient(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, c.canvas.height)
  for (const [p, col] of stops) g.addColorStop(p, col)
  fill(c, g)
}
export function crack(c, r, x, y, len) {
  const pts = [[x, y]]
  for (let i = 0; i < len; i++) {
    x += r() * 8 - 4
    y += r() * 6
    pts.push([x, y])
    if (r() < 0.045)
      stroke(c, '#3b302381', 0.9, [
        [x, y],
        [x + 6, y + 3],
        [x + 12, y + 16],
      ])
  }
  stroke(c, '#43312694', 1.4, pts)
}
