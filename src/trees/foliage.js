import { canvas, texture, fill, stroke, oval, random } from '../textures/paint.js'
import { Batch } from './geometry.js'
const maps = new Map()
function leafMap(type) {
  if (maps.has(type)) return maps.get(type)
  const ctx = canvas(192, 256),
    r = random(319)
  ctx.translate(96, 254)
  ctx.scale(1, -1)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  for (const side of [1, -1]) {
    ctx.save()
    ctx.scale(side, 1)
    if (type === 'wutong' || type === 'bean') {
      ctx.bezierCurveTo(46, -14, 104, 29, 89, 99)
      ctx.bezierCurveTo(75, 172, 18, 201, 0, 253)
    } else if (type === 'loofah') {
      for (const [x, y] of [
        [42, 4],
        [76, 34],
        [47, 73],
        [96, 151],
        [49, 146],
        [30, 132],
        [29, 176],
        [0, 254],
      ])
        ctx.lineTo(x, y)
    } else {
      for (let j = 0; j <= 44; j++) {
        const t = j / 44
        ctx.lineTo((type === 'flowers' && j % 2 ? 81 : 91) * Math.sin(Math.PI * t) ** 0.8, 252 * t)
      }
    }
    ctx.lineTo(0, 0)
    ctx.restore()
  }
  // Mirrored outlines have opposite winding. Fill each half independently.
  const g = ctx.createLinearGradient(-96, 0, 96, 0)
  g.addColorStop(0, '#c6c78e')
  g.addColorStop(0.47, '#eeedc4')
  g.addColorStop(0.54, '#d4dfa3')
  g.addColorStop(1, '#f8f1bc')
  ctx.fillStyle = g
  ctx.fill()
  ctx.clip()
  for (let i = 0; i < 1400; i++)
    oval(ctx, r() < 0.5 ? '#4c5a291b' : '#ffffef25', 192 * r() - 96, 253 * r(), 1 + r() * 2, 2)
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const y = 9 + 24 * i
      stroke(ctx, '#ffffd685', 1.15, [
        [0, y],
        [s * 47, y + 30],
        [s * 84, y + 71],
      ])
    }
  stroke(ctx, '#ffffdabe', 2.7, [
    [0, 0],
    [0, 246],
  ])
  const t = texture(ctx)
  t.anisotropy = 1
  maps.set(type, t)
  return t
}
export const breeze = { value: 0 }
export class Leaves extends Batch {
  attach(parent, type, amplitude = 0.015) {
    const mesh = this.build(parent, 'leaves-' + type, {
      alphaTest: 0.39,
      roughness: type === 'pomegranate' ? 0.39 : 0.77,
    })
    if (!mesh) return
    mesh.userData.skipAO = true
    if (typeof document !== 'undefined') mesh.material.map = leafMap(type)
    mesh.material.onBeforeCompile = (s) => {
      s.uniforms.seconds = breeze
      s.vertexShader =
        'uniform float seconds;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        float phase = position.x * 1.8 + position.z * 1.1 + position.y * 2.0;
        float gust = sin(seconds * 1.7 + phase) + 0.36 * sin(seconds * 3.4 - phase * 1.6);
        transformed += vec3(1.,0.34,0.28) * gust * uv.y * ${amplitude.toFixed(4)};
      `,
        )
    }
    mesh.material.customProgramCacheKey = () => 'breeze-' + amplitude
    return mesh
  }
}
export function bark(kind) {
  if (typeof document === 'undefined') return {}
  if (!maps.has('bark' + kind)) {
    const c = canvas(512),
      r = random(452),
      deep = kind === 'jujube'
    fill(c, '#dad3c9')
    for (let i = 0; i < 22000; i++) {
      const x = r() * 512,
        y = r() * 512
      oval(c, r() < 0.5 ? '#574b3f40' : '#fffbe633', x, y, r() * 3, r() * 9)
    }
    for (let i = 0; i < (deep ? 340 : 160); i++) {
      let x = r() * 512,
        y = r() * 650 - 140
      const pts = Array.from({ length: 9 }, () => [(x += r() * 9 - 4.5), (y += r() * (deep ? 31 : 9))])
      stroke(c, deep ? '#36291da8' : '#4933283a', 1 + 4 * r(), pts)
      stroke(
        c,
        '#fff3d57a',
        1.1,
        pts.map(([x, y]) => [x + 3, y]),
      )
    }
    const t = texture(c)
    maps.set('bark' + kind, t)
  }
  const t = maps.get('bark' + kind)
  return { map: t, bumpMap: t, bumpScale: kind === 'jujube' ? 0.022 : 0.007 }
}
