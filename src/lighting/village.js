import { rebuild } from '../../remake/form.js'
import { Batch, polar, tau, tint, v } from '../trees/geometry.js'
import { grain, texture, wash } from '../textures/paint.js'
import {
  Group,
  Mesh,
  PlaneGeometry,
  MeshStandardMaterial,
  CanvasTexture,
  SRGBColorSpace,
  DoubleSide,
} from 'three'
import { canvas, random, oval, fill } from '../textures/paint.js'

export function village(scene, root) {
  const g = new Group(),
    r = random(814)
  const mat = root.getObjectByName('ground').material.clone()
  mat.map = mat.map.clone()
  mat.map.repeat.set(20, 20)
  mat.vertexColors = false
  mat.bumpMap = mat.roughnessMap = null
  mat.color.set(0xb9a58d)
  const soil = new Mesh(new PlaneGeometry(380, 380), mat)
  soil.rotation.x = -Math.PI / 2
  soil.position.y = -0.025
  soil.receiveShadow = true
  g.add(soil)
  fields(g)
  // Two rings of irregular crowns and roof ridges. Alpha cutouts retain
  // gaps of sky between the trunks and let distance fog separate the rows.
  for (let row = 0; row < 2; row++) {
    const c = canvas(2048, 384)
    for (let i = 0; i < 67; i++) {
      const x = r() * 2048,
        h = 96 + r() * 248,
        w = 11 + r() * 22
      fill(c, '#50463d', x, 384 - h, 4, h)
      for (let j = 0; j < 75; j++) {
        const a = r() * Math.PI * 2,
          k = Math.sqrt(r())
        oval(
          c,
          r() < 0.5 ? '#374336' : '#4d5039',
          x + w * k * Math.cos(a),
          384 - h * 0.62 + h * 0.39 * k * Math.sin(a),
          2 + r() * 9,
          4 + r() * 16,
        )
      }
    }
    for (let i = 0; i < 9; i++) {
      const x = r() * 2048,
        w = 92 + r() * 187,
        h = 46 + r() * 41
      fill(c, '#806653', x, 384 - h, w, h)
      c.fillStyle = '#463c37'
      c.beginPath()
      for (const [dx, dy] of [
        [-14, 0],
        [26, -19],
        [w - 22, -19],
        [w + 15, 0],
      ])
        c.lineTo(x + dx, 384 - h + dy)
      c.fill()
    }
    const map = new CanvasTexture(c.canvas)
    map.colorSpace = SRGBColorSpace
    const material = new MeshStandardMaterial({ map, side: DoubleSide, alphaTest: 0.42 })
    const radius = 48 + row * 15
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 + row * 0.32,
        h = 6 + row * 2 + r() * 3
      const belt = new Mesh(new PlaneGeometry(radius * 0.66, h), material)
      belt.position.set(Math.sin(a) * radius, h / 2 - 0.2, Math.cos(a) * radius)
      belt.rotation.y = a
      g.add(belt)
    }
  }
  // Ground mist thins towards the tops of the poplars. Only the land
  // outside the courtyard uses this profile, never the rooms or the plan.
  const seen = new Set()
  g.traverse((o) => {
    if (!o.isMesh || seen.has(o.material)) return
    const m = o.material
    seen.add(m)
    const compile = m.onBeforeCompile,
      key = m.customProgramCacheKey()
    m.onBeforeCompile = function (s, renderer) {
      compile.call(this, s, renderer)
      s.vertexShader =
        'varying float fieldHeight;\n' +
        s.vertexShader.replace(
          '#include <project_vertex>',
          `
        #include <project_vertex>
        fieldHeight=(modelMatrix*vec4(transformed,1.)).y;
      `,
        )
      s.fragmentShader =
        'varying float fieldHeight;\n' +
        s.fragmentShader.replace(
          '#include <fog_fragment>',
          `
        #ifdef USE_FOG
          float bank=1.-smoothstep(0.,7.5,fieldHeight);
          float edge=smoothstep(fogNear-3.,fogFar,vFogDepth*(1.+.31*bank));
          float veil=smoothstep(fogNear-3.,fogNear+14.,vFogDepth)*(.13+.30*bank);
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,edge+(1.-edge)*veil);
        #endif
      `,
        )
    }
    m.customProgramCacheKey = () => key + '-field-mist'
  })
  if (scene !== root)
    g.traverse((o) => {
      if (o.isMesh) o.geometry = rebuild(o, 'fields')
    })
  scene.add(g)
  return g
}
// Field boundaries follow the lane beyond the gate. Keep the walkable
// perimeter clear and group the distant poplars into a single draw call.
function fields(group) {
  const c = canvas(1024),
    r = random(1468),
    b = new Batch()
  fill(c, '#a88b55')
  const palette = ['#99a45d', '#bd994c', '#b7a052', '#88904e', '#acaa68', '#6e814b']
  for (let y = 0; y < 1024;) {
    const h = 52 + r() * 105
    for (let x = 0; x < 1024;) {
      const w = 60 + r() * 170
      fill(c, palette[Math.floor(r() * palette.length)], x, y, w - 4, h - 3)
      for (let n = 0; n < w - 6; n += 4) fill(c, '#3c402533', x + n, y, 1.4, h - 3)
      x += w
    }
    y += h
  }
  fill(c, '#ccae7e', 412, 0, 24, 1024)
  fill(c, '#c3a670', 0, 590, 1024, 23)
  for (let n = 0; n < 1000; n++)
    wash(c, r() * 1024, r() * 1024, 5 + r() * 48, n % 2 ? '#ffe9a12a' : '#202f1e39')
  for (let i = 0; i < 4100; i++) {
    const a = tau * r(),
      d = 1 + r() * 0.26
    wash(
      c,
      512 + d * Math.cos(a) * 94,
      512 + d * Math.sin(a) * 105,
      4 + r() * 12,
      r() < 0.55 ? '#a9935252' : '#79814542',
    )
  }
  grain(c, 0.88)
  const land = new Mesh(
    new PlaneGeometry(112, 112),
    new MeshStandardMaterial({ map: texture(c), roughness: 1 }),
  )
  land.rotation.x = -Math.PI / 2
  land.position.y = -0.018
  land.receiveShadow = true
  group.add(land)
  const grove = new Batch(),
    crown = canvas(256, 384)
  for (let j = 0; j < 140; j++) {
    const y = r() * 319 + 29,
      x = 128 + (r() - 0.5) * 180 * Math.sin((y * Math.PI) / 384) ** 0.63
    for (let k = 0; k < 58; k++) {
      const a = r() * tau,
        d = r() ** 0.68 * 21
      oval(
        crown,
        k % 2 ? '#efe7bd' : '#b8c79f',
        x + Math.cos(a) * d,
        y + Math.sin(a) * d * 1.36,
        1 + r() * 4,
        1 + r() * 4,
      )
    }
  }
  // Small stands along the far edges of the two adjoining fields.
  const edges = [v(-12, 0, -5), v(15, 0, -2), v(-9, 0, -15), v(10, 0, -17)]
  for (let n = 0; n < 46 + edges.length; n++) {
    const a = r() * tau,
      p = edges[n - 46] || polar(a, 22 + 25 * r())
    for (let i = 0; i < 4; i++) {
      const t = p.clone().add(polar(r() * tau, 5 * r())),
        h = 3 + r() * 6
      if (Math.abs(t.x) < (n < 46 ? 14 : 11) && Math.abs(t.z) < (n < 46 ? 16 : 13)) continue
      b.tube([t, t.clone().add(v(0.2, h * 0.62, 0))], [0.14, 0.046], 0x776855, 7)
      for (let j = 0; j < 5; j++) {
        const side = polar(a + j * 0.628, 1 + r() * 1.2),
          k = grove.points.length / 3
        for (let y = 0; y <= 1; y++)
          for (let x = 0; x <= 1; x++) {
            const q = t.clone().addScaledVector(side, x * 2 - 1)
            q.y = h * (0.18 + 0.81 * y) + r() * 0.32
            grove.vertex(q, tint(n % 5 ? 0x647c4e : 0xb39a56, 0.23 + 0.75 * y), x, y)
          }
        grove.indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
      }
    }
  }
  for (let j = 0; j < 990; j++) {
    const side = j % 2 ? 1 : -1
    const p = j % 4 < 2 ? v(r() * 15, 0, 0) : v(0, 0, r() * 18)
    if (j % 4 < 2) {
      p.x -= 7.5
      p.z = side * (9 + r() ** 2 * 1.2)
    } else {
      p.z -= 9
      p.x = side * (7.5 + r() ** 2 * 0.9)
      if (side < 0 && p.z > 5.2 && p.z < 7.8) continue
    }
    const h = 0.13 + r() ** 2 * 0.46
    for (let i = 0; i < 7; i++)
      b.leaf(
        p,
        i * 2.4,
        h * (0.6 + 0.76 * r()),
        0.028,
        0.4 + r(),
        tint(i % 3 ? 0x77823c : 0xad994a, 0.54 + r()),
      )
  }
  const poplars = grove.build(group, 'distant-groves', {
    map: texture(crown),
    alphaTest: 0.51,
    roughness: 1,
  })
  poplars.castShadow = false
  poplars.userData.skipAO = true
  // Give the three crossing cards a shared light direction so they read
  // as one crown from either side of the wall.
  poplars.material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <normal_fragment_begin>',
      `
      #include <normal_fragment_begin>
      normal=normalize(mat3(viewMatrix)*vec3(.18,1.,.22));
    `,
    )
  }
  b.build(group, 'hedgerows').castShadow = false
}
