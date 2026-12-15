import { canvas, random, fill, stroke, oval, gradient, wash, crack } from './paint.js'

// Three samples height from R and roughness from G. A pale mortar joint
// sits lower than a dark brick, and oiled wood is smoother at hand height.
export function brickwork(c, relief) {
  const { width, height } = c.canvas
  const w = width / 10,
    h = height / 20,
    r = random(706)
  fill(c, '#c9bda9')
  fill(relief, '#36fc00')
  for (let j = 0; j < 20; j++)
    for (let i = 0; i < 10; i++) {
      const x = (i + (j % 2) * 0.5) * w,
        y = j * h
      const age = r(),
        offset = (r() - 0.5) * 1.3
      const base =
        age < 0.13
          ? '#bb8d79'
          : age < 0.27
            ? '#caa78c'
            : age < 0.49
              ? '#cda08d'
              : age < 0.74
                ? '#bf927e'
                : '#c69c85'
      const left = 1.7 + r(),
        top = 1.5 + r() * 0.7,
        bottom = h - 1.4 - r()
      const edge = [
        [left, top + 2 + r() * 3],
        [left + 1, top],
        [0.29 * w, top + offset],
        [0.8 * w, top],
        [w - 3 - r() * 3, top + 0.6],
        [w - 2, top + 2],
        [w - 2.2, bottom - 1],
        [w - 5, bottom],
        [0.53 * w, bottom - offset],
        [left + 2, bottom],
        [left, bottom - 3],
      ]
      // The odd courses continue across the sample boundary.
      for (const dx of x + w > width ? [x, x - width] : [x]) {
        for (const ctx of [c, relief]) {
          ctx.save()
          ctx.translate(dx, y)
          ctx.beginPath()
          for (const p of edge) ctx.lineTo(...p)
          ctx.closePath()
          ctx.fillStyle = ctx === c ? base : 'rgb(' + (158 + age * 35) + ',232,0)'
          ctx.fill()
          ctx.clip()
          fill(ctx, ctx === c ? '#ffebbf7a' : '#92ec00', 0, top, w, 1.6)
          fill(ctx, ctx === c ? '#622f2380' : '#61f600', 0, bottom - 2.2, w, 3)
          fill(ctx, ctx === c ? '#6d463550' : '#7ef900', left, 0, 2, h)
          ctx.restore()
        }
      }
      // Loose grit, spalled edges and lime inclusions.
      for (let q = 0; q < 12; q++) {
        const px = x + w * r(),
          py = y + (q % 2 ? bottom : top),
          size = 0.5 + r() ** 3 * 3.9
        oval(c, q % 3 ? '#e2d3ba99' : '#72493487', px, py, size * 1.3, size * 0.77)
        oval(relief, '#4af900', px, py, size * 1.3, size * 0.77)
      }
      for (let q = 0; q < 24; q++) {
        const px = x + 3 + (w - 6) * r(),
          py = y + 4 + (h - 8) * r(),
          s = 0.4 + r() ** 4 * 1.7
        oval(c, q % 3 ? '#6c3b2d68' : '#ffe6ba8c', px, py, s, s * 0.66)
        oval(relief, '#6ae900', px, py, s, s * 0.66)
      }
      if (r() < 0.24) wash(c, x + w * r(), y + h / 2, h * 0.48, '#82524754')
      if (r() < 0.12) crack(c, r, x + w * r(), y, 3 + r() * 6)
    }
}

export function boards(c, relief) {
  const { width, height } = c.canvas,
    w = width / 5,
    r = random(113)
  fill(relief, '#99bd00')
  for (let i = 0; i < 5; i++) {
    const x = w * i
    fill(c, ['#9c6538', '#a57142', '#8d5830', '#a86e39', '#956138'][i], x, 0, w, height)
    const knots = Array.from({ length: 3 }, (_, j) => [
      x + w * (0.17 + 0.66 * r()),
      ((j + 0.25 + 0.56 * r()) * height) / 3,
      4 + 7 * r(),
    ])
    for (let n = 0; n < 165; n++) {
      const u = x + r() * w,
        start = r() * height - 390
      const points = []
      for (let q = 0; q < 54; q++) {
        const y = start + q * 8
        let off = 2.5 * Math.sin(y * 0.016 + u * 0.08) + Math.sin(y * 0.031 + u * 0.032) + r()
        for (const [kx, ky, s] of knots) {
          off +=
            Math.sign(u - kx) * s * 1.6 * Math.exp(-(((u - kx) / (s * 3)) ** 2 + ((y - ky) / (s * 5)) ** 2))
        }
        points.push([u + off, y])
      }
      const thick = 0.55 + 2 * r() ** 3
      stroke(c, n % 4 ? '#35190945' : '#ffdfa257', thick, points)
      stroke(relief, n % 4 ? '#57990080' : '#d5c00070', thick, points)
    }
    for (const [kx, ky, s] of knots) {
      for (let j = 5; j > 0; j--) {
        oval(c, j % 2 ? '#4926199a' : '#bd7b4199', kx, ky, s * j * 0.23, s * j * 0.52, 0.06)
        oval(relief, j % 2 ? '#69a100' : '#9bb500', kx, ky, s * j * 0.23, s * j * 0.52, 0.06)
      }
    }
    const seam = x + w
    for (const at of [x, seam]) {
      fill(c, '#28160ec9', at - 1.6, 0, 3.2, height)
      fill(relief, '#39ef00', at - 2, 0, 4, height)
      for (let j = 0; j < 65; j++) {
        const y = r() * height
        fill(c, j % 3 ? '#44251069' : '#ffd88b61', at + r() * 7 - 4, y, r() * 4, 8 + r() * 82)
      }
    }
    for (let n = 0; n < 9; n++) {
      const a = x + r() * w,
        h = height * r() ** 3 * 0.26
      stroke(c, '#38201299', r() * 2 + 0.7, [
        [a, height],
        [a + 2, height - h * 0.62],
        [a - 2, height - h],
      ])
    }
  }
  gradient(c, [
    [0, '#3619076a'],
    [0.25, '#ffbf5020'],
    [0.46, '#97552a00'],
    [0.87, '#2e160e60'],
    [1, '#180e0bb0'],
  ])
  for (let i = 0; i < 180; i++) {
    const x = r() * width,
      y = height - r() ** 3 * height * 0.14
    oval(c, i % 2 ? '#ebc28b59' : '#2b160c62', x, y, 1 + r() * 3, 2 + r() * 8)
  }
  // Both leaves use a mirrored sample, with the polished patch by the ring.
  const x = width * 0.79,
    y = height * 0.52
  wash(c, x, y, 98, '#edb06c83')
  wash(relief, x, y, 105, '#8d6e00')
  for (let i = 0; i < 70; i++) {
    const a = r() * 6.28,
      rad = 28 + r() * 32
    oval(
      c,
      i % 2 ? '#38220f50' : '#ffdc985c',
      x + Math.cos(a) * rad,
      y + Math.sin(a) * rad * 0.65,
      r() * 5,
      r() + 0.2,
      a + 1.57,
    )
  }
}

export function packedEarth(c, relief) {
  const r = random(190),
    w = c.canvas.width
  fill(c, '#c5a675')
  fill(relief, '#8af500')
  for (let i = 0; i < 275; i++) {
    const x = w * r(),
      y = w * r()
    wash(c, x, y, 7 + r() * 35, i % 3 ? '#8559332c' : '#fff0b73a')
  }
  for (let i = 0; i < 16500; i++) {
    const x = w * r(),
      y = w * r(),
      s = 0.38 + 1.9 * r() ** 4,
      a = r() * Math.PI
    oval(c, i % 3 ? '#67432672' : '#ffebbc93', x, y, s, s * 0.6, a)
    oval(relief, i % 3 ? '#57f600' : '#c7e600', x, y, s, s * 0.6, a)
  }
  for (let i = 0; i < 125; i++) {
    const x = w * r(),
      y = w * r(),
      s = 1 + r() ** 3 * 3.4
    oval(c, '#62452f80', x + 1, y + 1, s * 1.4, s)
    oval(c, i % 3 ? '#a38057' : '#dec294', x, y, s * 1.2, s * 0.8)
    oval(relief, '#d4df00', x, y, s * 1.3, s)
    oval(c, '#ffecc689', x - 0.5, y - s * 0.42, s * 0.77, s * 0.28)
  }
  // Short branching fissures in dry patches, with one raised lip.
  function fissure(x, y, a, len) {
    const points = [[x, y]]
    for (let n = 0; n < len; n++) {
      a += r() * 0.95 - 0.475
      const d = 3 + r() * 6
      x += d * Math.cos(a)
      y += d * Math.sin(a)
      points.push([x, y])
      if (n === 5 && len > 9) fissure(x, y, a + 1.18, 6)
    }
    stroke(c, '#ffe2a34a', 3.4, points)
    stroke(c, '#583a2691', 1.5, points)
    stroke(relief, '#38fe00', 1.8, points)
  }
  for (let i = 0; i < 9; i++) {
    const x = 120 + (w - 240) * r(),
      y = 120 + (w - 240) * r(),
      a = r() * 6.28
    for (let j = 0; j < 3; j++) fissure(x, y, a + j * 2.1, 6 + r() * 9)
  }
}

export function rammedWall(c, relief) {
  const r = random(431)
  fill(c, '#b99a71')
  fill(relief, '#98f300')
  for (let layer = 0; layer < 11; layer++) {
    const y = layer * 94,
      points = []
    for (let x = 0; x <= 1028; x += 4)
      points.push([x, y + Math.sin(x / 55 + layer) * 3 + Math.sin(x / 13) * 2 + r() * 5])
    stroke(c, '#68442242', 3, points)
    stroke(relief, '#62f800', 4, points)
    const band = points.concat([
      [1024, y + 95],
      [0, y + 95],
    ])
    c.beginPath()
    for (const p of band) c.lineTo(...p)
    c.fillStyle = layer % 2 ? '#67452315' : '#fff5d513'
    c.fill()
  }
  for (let i = 0; i < 40; i++) {
    let x = 1024 * r(),
      y = 0
    const len = 7 + 65 * r() ** 2,
      thick = 1 + r() * 5
    wash(c, x, y, 24, '#553b2299')
    const points = [[x, 0]]
    for (let j = 0; j < len; j++) {
      x += (r() - 0.51) * 7
      y += 6 + r() * 6
      points.push([x, y])
    }
    stroke(c, '#7148202e', thick * 3, points)
    stroke(c, '#5f411e50', thick, points)
    stroke(relief, '#58ff00', thick, points)
    stroke(
      c,
      '#fbe9bb4a',
      1.7,
      points.map(([u, v]) => [u + thick * 0.63, v]),
    )
    if (i % 4 === 0) crack(c, r, x, y, 9 + r() * 23)
  }
  for (let i = 0; i < 6500; i++) {
    const x = r() * 1024,
      y = r() * 1024
    oval(c, i % 3 ? '#52391e79' : '#f8e9b787', x, y, 0.4 + r() ** 3 * 3, 0.6 + r() * 2)
    oval(relief, i % 2 ? '#c6f600' : '#53f000', x, y, 1.3, 2)
    if (i % 13 === 0)
      stroke(c, '#f9da8d89', 1.45, [
        [x, y],
        [x + 9 * r(), y + 12 * r() - 6],
      ])
  }
  gradient(c, [
    [0, '#482e1877'],
    [0.2, '#60422900'],
    [0.74, '#76502900'],
    [1, '#47311e91'],
  ])
}

// Copy a feathered strip from the interior across a texture join so that
// large stains do not stop in a vertical line on long stretches of wall.
export function wrapStains(c, vertical = false) {
  const { width: w, height: h } = c.canvas
  const span = vertical ? h : w
  const strip = Math.floor(span * 0.09)
  const sample = canvas(vertical ? w : strip * 2, vertical ? strip * 2 : h)
  const sw = sample.canvas.width,
    sh = sample.canvas.height
  sample.drawImage(c.canvas, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, sw, sh)
  sample.globalCompositeOperation = 'destination-in'
  const fade = sample.createLinearGradient(0, 0, vertical ? 0 : sw, vertical ? sh : 0)
  for (let j = 0; j <= 16; j++)
    fade.addColorStop(j / 16, 'rgba(0,0,0,' + Math.sin((j * Math.PI) / 16) ** 2 + ')')
  fill(sample, fade)
  if (vertical) {
    c.drawImage(sample.canvas, 0, -strip)
    c.drawImage(sample.canvas, 0, h - strip)
  } else {
    c.drawImage(sample.canvas, -strip, 0)
    c.drawImage(sample.canvas, w - strip, 0)
  }
}
