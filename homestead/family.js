import shape from './assets/shape.json' with { type: 'json' }
import { canvas, texture, fill, random, oval } from '../src/textures/paint.js'
// WebGL supplies eye motion in a custom shader. Record a still gaze for Cycles.
function restEyes(material, role, look) {
  const image = material.map.image,
    c = image.getContext('2d')
  c.save()
  c.scale(image.width / 512, image.height / 512)
  c.translate(128, 250)
  const open = { father: 8.6, mother: 10, girl: 11.2, rider: 9.3, pusher: 9.8 }[role]
  for (const sign of [-1, 1]) {
    c.save()
    c.scale(sign, 1)
    c.translate(29, 0)
    const line = (x, top) => {
      const u = x / 14,
        h = 1 - u * u
      return (
        (open < 9 ? 0.32 : -0.72) * u +
        (open < 10 ? 3.6 : 4.1) * h -
        (top ? open * h * (1 + 0.09 * u) : 0)
      )
    }
    function arch(top, reverse = false) {
      for (let x = -14; x <= 14; x += 0.25) {
        const a = reverse ? -x : x
        c.lineTo(a, line(a, top))
      }
    }
    c.save()
    c.beginPath()
    arch(true)
    arch(false, true)
    c.closePath()
    c.clip()
    c.fillStyle = '#ad998c'
    c.fillRect(-16, -10, 32, 20)
    const dx = look.x * sign - 0.7,
      dy = look.y
    oval(c, '#201310', dx, dy, 6.25, 6.25)
    oval(c, '#533320', dx, dy, 4.9, 4.9)
    oval(c, '#191012', dx, dy, 3.1, 3.1)
    oval(c, '#f5e4c8', dx - sign * 2.1, dy - 1.63, 0.87, 0.87)
    c.restore()
    c.beginPath()
    arch(true)
    c.strokeStyle = '#381c19'
    c.lineWidth = 1.2
    c.stroke()
    c.beginPath()
    arch(false)
    c.strokeStyle = '#85443886'
    c.lineWidth = 0.68
    c.stroke()
    c.restore()
  }
  c.restore()
}
export function tailor(root, offline) {
  const c = canvas(384),
    r = random(813)
  fill(c, '#808080')
  for (let i = 0; i < 47000; i++)
    oval(c, i % 2 ? '#605d5c88' : '#aea29b74', r() * 384, r() * 384, 0.3 + r(), 0.29 + r())
  const grain = texture(c, false)
  for (const [id, text] of Object.entries(shape)) {
    const [part, role] = id.split('-')
    const skin = part === 'skin',
      parent = root.getObjectByName((skin ? 'head-' : 'torso-') + role)
    if (!parent) continue
    const obj = parent.children[0],
      m = obj.material,
      g = obj.geometry
    const scales = obj.scale.toArray(),
      delta = new Int16Array(Uint8Array.from(atob(text), (t) => t.charCodeAt(0)).buffer)
    if (delta.length !== g.attributes.position.array.length) throw Error('形变拓扑不匹配 ' + id)
    for (const attr of [g.attributes.position, ...(g.morphAttributes.position || [])]) {
      for (let j = 0; j < delta.length; j++) attr.array[j] += (delta[j] * 0.000001) / scales[j % 3]
      attr.needsUpdate = true
    }
    g.computeVertexNormals()
    if (g.morphAttributes.position) {
      const smile = g.clone()
      smile.setAttribute('position', smile.morphAttributes.position[0])
      smile.computeVertexNormals()
      g.morphAttributes.normal = [smile.attributes.normal]
    }
    m.name = id
    if (skin) {
      m.bumpMap = grain
      m.bumpScale = 0.00029
      m.roughness = 0.69
      if (offline) restEyes(m, role, parent.userData.expression)
    } else {
      m.bumpMap = m.map
      m.bumpScale = 0.00058
      m.roughness = 0.89
    }
  }
}
