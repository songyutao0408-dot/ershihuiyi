import { MeshStandardMaterial } from 'three'
import { DETAIL as D, NORTH_HOUSE as N, KITCHEN as K } from '../layout.js'
import { canvas, fill, grain, random } from '../textures/paint.js'

export function inscription(text, vertical = false) {
  const s = 150,
    n = text.length
  const c = canvas(vertical ? s : s * n, vertical ? s * n : s)
  fill(c, '#ba3929')
  c.strokeStyle = '#d78948'
  c.lineWidth = 4
  c.strokeRect(7, 7, c.canvas.width - 14, c.canvas.height - 14)
  c.fillStyle = '#261b16'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 116px "STKaiti","KaiTi","Noto Serif CJK SC",serif'
  Array.from(text).forEach((ch, i) =>
    c.fillText(ch, s * (0.5 + (vertical ? 0 : i)), s * (0.5 + (vertical ? i : 0))),
  )
  const r = random()
  for (let i = 0; i < 80 * n; i++)
    fill(c, '#ffe1bd40', c.canvas.width * r(), c.canvas.height * r(), r() * 6, r() * 4)
  grain(c, 0.72)
  return c
}
const dark = 0x946b4c
function door(parent, { width: w, height: h }, scrolls, { box, frame, face, ring, drum }) {
  const f = D.frame
  const opening = w / 2 - f
  for (const dir of [-1, 1]) {
    box(parent, 'wood', (dir * (w - f)) / 2, h / 2, -f, f, h, 2 * f, dark)
    const leaf = frame(parent, 'door-leaf', dir * opening, 0, -2 * f, dir * -D.doorAngle)
    const panel = frame(leaf, 'planks', (-dir * opening) / 2, 0, 0)
    for (let i = 0; i < 5; i++) {
      const plank = box(
        panel,
        'door-oil',
        ((i - 2) * opening) / 5,
        (h - f) / 2,
        0,
        opening / 5 - 0.003,
        h - f,
        0.038,
        i % 2 ? 0xf3cda1 : 0xffe8bf,
      )
      plank.userData.solid = true
      // Anchor the dark foot of each board to the sill on either door height.
      const { uv, position, normal } = plank.geometry.attributes
      for (let j = 0; j < uv.count; j++) {
        const u = (i + 0.5 + position.getX(j) * 0.98) / 5
        if (!normal.getY(j)) uv.setXY(j, dir < 0 ? u : 1 - u, 0.002 + 0.996 * (position.getY(j) + 0.5))
      }
    }
    for (const y of [h * 0.18, h * 0.8]) {
      box(panel, 'wood', 0, y, -0.04, opening, 0.085, 0.05, dark)
      for (const x of [-0.14, 0.14]) box(panel, 0x413028, x, y, -0.068, 0.018, 0.018, 0.01)
    }
    if (dir < 0) box(panel, 'wood', 0, h * 0.5, -0.041, opening * 0.82, 0.054, 0.045)
    const pull = -dir * opening * 0.29
    const eye = h * 0.47 + 0.041
    const back = drum(panel, 0x4d3624, pull, eye, 0.022, 0.032, 0.036, 0.006, 20)
    back.rotation.x = Math.PI / 2
    const peg = drum(panel, 0x906441, pull, eye, 0.033, 0.012, 0.009, 0.025, 14)
    peg.rotation.x = Math.PI / 2
    ring(panel, 0x755032, pull, h * 0.47, 0.038, 0.04, 0.0075)
    for (const y of [h * 0.18, h * 0.8]) {
      for (const x of [-opening * 0.38, 0, opening * 0.38]) {
        const nail = drum(panel, 0x423127, x, y, 0.02, 0.006, 0.008, 0.004, 9)
        nail.rotation.x = Math.PI / 2
      }
    }
    if (scrolls) {
      face(panel, inscription('福'), 0, h * 0.62, 0.021, 0.23, 0.23).rotation.z = Math.PI
      face(
        parent,
        inscription(scrolls[dir === 1 ? 0 : 1], true),
        dir * (w / 2 + D.paperWidth * 0.65),
        h * 0.49,
        0.008,
        D.paperWidth,
        h * 0.89,
      )
    }
  }
  box(parent, 'wood', 0, h - f / 2, -f, w, f, 2 * f, dark)
  if (scrolls)
    face(
      parent,
      inscription(scrolls[2]),
      0,
      h + D.lintel + D.bannerHeight * 0.6,
      0.008,
      w * 0.96,
      D.bannerHeight,
    )
}

function windowFrame(parent, { width: w, height: h }, plastic, { box }) {
  const f = D.frame
  for (const d of [-1, 1]) {
    box(parent, 'wood', (d * (w - f)) / 2, h / 2, -f, f, h, 0.086, dark)
    box(parent, 'wood', 0, h / 2 + (d * (h - f)) / 2, -f, w, f, 0.086, dark)
  }
  const cols = plastic ? 2 : 4,
    rows = plastic ? 2 : 3
  for (let i = 1; i < cols; i++) {
    const tall = plastic || i === 2
    box(
      parent,
      'wood',
      w * (i / cols - 0.5),
      tall ? h / 2 : h / 3,
      -f,
      tall ? f : f * 0.63,
      tall ? h : (2 * h) / 3,
      0.06,
      dark,
    )
  }
  for (let j = 1; j < rows; j++)
    box(parent, 'wood', 0, (h * j) / rows, -f, w, j === 2 ? f : 0.026, 0.06, dark)
  if (!plastic)
    for (const side of [-1, 1]) box(parent, 0x553924, side * 0.04, h * 0.31, 0.006, 0.012, 0.086, 0.025)
  const glass = box(parent, plastic ? 'plastic' : 0x759294, 0, h / 2, -0.074, w - f, h - f, D.glassDepth)
  glass.userData.solid = true
  glass.castShadow = false
  glass.userData.skipAO = true
  if (!parent.userData.inner) glass.userData.litPane = plastic ? 'kitchen' : 'north'
  if (!plastic)
    glass.material = new MeshStandardMaterial({
      color: 0x6a929c,
      roughness: 0.16,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    })
  const count = Math.round((w + 0.12) / D.floorPitch)
  for (let i = 0; i < count; i++)
    box(
      parent,
      'brick',
      ((w + 0.12) / count) * (i - (count - 1) / 2),
      -D.sill / 2,
      0.025,
      (w + 0.12) / count - 0.004,
      D.sill,
      0.14,
    )
}
export function joinery(root, tools) {
  const { frame, box } = tools
  for (const [i, room] of [...N.rooms, K].entries()) {
    const kitchen = room === K,
      house = kitchen ? K : N
    const owner = root.getObjectByName(kitchen ? 'kitchen' : room.id)
    for (const o of [room.door, ...room.windows]) {
      const g = frame(
        owner,
        o.sill ? 'window' : 'door',
        kitchen ? K.rect.x1 : o.x,
        house.floor + (o.sill || 0),
        kitchen ? o.z : N.rect.z1,
        kitchen ? Math.PI / 2 : 0,
      )
      if (kitchen) g.userData.cutaway = true
      const lintel = box(g, 'cement', 0, o.height + D.lintel / 2, 0.009, o.width + 0.28, D.lintel, 0.038)
      lintel.userData.lintel = true
      g.userData.inner = !!o.inner
      if (o.sill) windowFrame(g, o, kitchen, tools)
      else door(g, o, D.scrolls[i], tools)
    }
  }
  const north = root.getObjectByName('north'),
    r = N.rect
  for (const z of [r.z0, r.z1]) box(north, 'plinth', 0, N.plinth / 2, z, r.x1 - r.x0, N.plinth, 0.03)
  for (const x of [r.x0, r.x1])
    box(north, 'plinth', x, N.plinth / 2, (r.z0 + r.z1) / 2, 0.03, N.plinth, r.z1 - r.z0)
}
