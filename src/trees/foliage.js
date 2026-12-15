import { MeshDepthMaterial, RGBADepthPacking } from 'three'
import { canvas, texture, fill, stroke, oval, random, wash } from '../textures/paint.js'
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
      ctx.bezierCurveTo(55, -15, 102, 26, type === 'bean' ? 74 : 89, 99)
      ctx.bezierCurveTo(75, 172, 18, 201, 0, 253)
    } else if (type === 'loofah') {
      for (const [x, y] of [
        [20, 14],
        [53, 5],
        [52, 17],
        [65, 13],
        [64, 24],
        [76, 34],
        [54, 58],
        [45, 77],
        [69, 69],
        [67, 78],
        [90, 86],
        [82, 92],
        [96, 112],
        [89, 115],
        [96, 151],
        [75, 133],
        [72, 145],
        [56, 133],
        [30, 132],
        [29, 176],
        [37, 180],
        [29, 204],
        [20, 201],
        [19, 227],
        [12, 222],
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
  for (let j = 0; j < 28; j++)
    wash(ctx, r() * 188 - 94, r() * 250, 7 + 24 * r(), j % 4 ? '#374c202a' : '#f8ba5966')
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
  if (['loofah', 'bean', 'wutong', 'jujube'].includes(type)) {
    for (const side of [-1, 1]) {
      for (const [x, y] of type === 'loofah'
        ? [
            [72, 34],
            [94, 149],
            [31, 204],
          ]
        : [[79, 151]]) {
        stroke(ctx, '#fff8bbbf', 2.6, [
          [0, 0],
          [side * x * 0.52, y * 0.37],
          [side * x, y],
        ])
        for (let j = 2; j < 9; j++) {
          const f = j * 0.1
          stroke(ctx, '#fff4bb7c', 1.3, [
            [side * x * f, y * f * 0.86],
            [side * (x * f + 22), y * f * 0.9 + 8],
          ])
        }
      }
    }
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
    const bend = (s) => {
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
    mesh.customDepthMaterial = new MeshDepthMaterial({ depthPacking: RGBADepthPacking })
    mesh.customDepthMaterial.onBeforeCompile = bend
    mesh.customDepthMaterial.customProgramCacheKey = () => 'wind-depth-' + amplitude
    mesh.material.onBeforeCompile = (s) => {
      bend(s)
      // Thin leaves transmit some skylight, even if only the underside
      // is visible. The effect follows the scene lights through dusk.
      s.fragmentShader = s.fragmentShader.replace(
        '#include <lights_fragment_end>',
        `
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * irradiance * 0.044;
        #if NUM_DIR_LIGHTS > 0
          float through = max(0.,-dot(normal,directionalLights[0].direction));
          float forwardGlow=pow(max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction)),4.);
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*directionalLights[0].color*vec3(1.,.91,.47)*through*(.036+.105*forwardGlow);
        #endif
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
    for (let i = 0; i < 215; i++) {
      let x = r() * 512,
        y = r() * 640 - 128
      const pts = Array.from({ length: 12 }, () => [(x += r() * 5 - 2.5), (y += 3 + r() * 10)])
      stroke(c, '#3723113d', 2 + r() * 6, pts)
      stroke(
        c,
        '#fff9d666',
        1.6,
        pts.map(([x, y]) => [x - 2, y]),
      )
    }
    const t = texture(c)
    maps.set('bark' + kind, t)
  }
  const t = maps.get('bark' + kind)
  return { map: t, bumpMap: t, bumpScale: kind === 'jujube' ? 0.022 : 0.007 }
}
