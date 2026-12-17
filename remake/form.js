// Reconstruct from dimensions, section curves and local frames. Existing material
// slots, UV landmarks, picking objects and animation nodes remain attached.
import {
  BoxGeometry,
  CylinderGeometry,
  SphereGeometry,
  TubeGeometry,
  CircleGeometry,
  TorusGeometry,
  LatheGeometry,
  ExtrudeGeometry,
  PlaneGeometry,
  Vector2,
  Vector3,
  Float32BufferAttribute,
} from 'three'
const { PI, sin, cos, abs, min, max, exp } = Math,
  tau = 2 * PI
function finish(g, maker) {
  g.userData.maker = maker
  g.computeVertexNormals()
  return g
}
function deform(g, fn) {
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...fn(p.getX(i), p.getY(i), p.getZ(i), i))
  return g
}
function plank(o, name, seed) {
  const src = o.geometry,
    p = src.parameters
  const dims = [p.width, p.height, p.depth],
    scale = o.scale.toArray().map((n) => abs(n) || 1)
  const size = dims.map((n, i) => n * scale[i]),
    thin = min(...size)
  const bedding = src.type === 'RoundedBoxGeometry' && !/tv|tricycle|bicycle/.test(name)
  const old = [p.widthSegments || 1, p.heightSegments || 1, p.depthSegments || 1]
  const shell = !!src.attributes.color
  const steps = size.map((d, j) =>
    bedding ? (j === 1 ? 10 : 18) : max(old[j] + 2, d > 0.45 ? 8 : d > 0.16 ? 5 : 3),
  )
  const r = min(thin * 0.36, p.radius || min(0.005, thin * (shell ? 0.085 : 0.125)))
  const g = new BoxGeometry(...dims, ...steps)
  const a = g.attributes.position,
    uv = g.attributes.uv,
    normal = g.attributes.normal
  const colors = src.attributes.color
    ? new Float32BufferAttribute(new Float32Array(a.count * 3), 3)
    : null
  if (colors) g.setAttribute('color', colors)
  let cursor = 0,
    base = 0
  for (const [i, j] of [
    [2, 1],
    [2, 1],
    [0, 2],
    [0, 2],
    [0, 1],
    [0, 1],
  ]) {
    const [w, h] = [steps[i], steps[j]]
    for (let v = 0; v <= h; v++)
      for (let u = 0; u <= w; u++) {
        const id = cursor++
        const xyz = [a.getX(id), a.getY(id), a.getZ(id)].map((n, k) => {
          const f = n / dims[k],
            q = abs(f),
            inside = 0.5 - 1 / steps[k]
          return Math.sign(f) * (q > inside + 0.00001 ? size[k] / 2 : (q / inside) * (size[k] / 2 - r))
        })
        const inset = xyz.map((n, k) => Math.sign(n) * min(abs(n), size[k] / 2 - r))
        const delta = xyz.map((n, k) => n - inset[k])
        const len = Math.hypot(...delta) || 1
        const point = inset.map((n, k) => n + (delta[k] * r) / len)
        if (!p.radius && src.type !== 'RoundedBoxGeometry') {
          const x = old[i] * (0.5 + (Math.sign(u - w / 2) * abs(xyz[i])) / size[i])
          const y = old[j] * (0.5 + (Math.sign(v - h / 2) * abs(xyz[j])) / size[j])
          const ix = max(0, min(old[i] - 1, Math.floor(x))),
            iy = max(0, min(old[j] - 1, Math.floor(y)))
          const start = base + iy * (old[i] + 1) + ix
          function read(attr, k) {
            function row(n) {
              return attr.getComponent(n, k) * (1 - x + ix) + attr.getComponent(n + 1, k) * (x - ix)
            }
            return row(start) * (1 - y + iy) + row(start + old[i] + 1) * (y - iy)
          }
          uv.setXY(id, read(src.attributes.uv, 0), read(src.attributes.uv, 1))
          if (colors) colors.setXYZ(id, ...[0, 1, 2].map((k) => read(src.attributes.color, k)))
        }
        const [x, y, z] = point.map((n, k) => (n * 2) / size[k])
        if (src.type === 'RoundedBoxGeometry')
          uv.setXY(
            id,
            0.5 + (Math.sign(u - w / 2) * abs(xyz[i])) / size[i],
            0.5 - (Math.sign(v - h / 2) * abs(xyz[j])) / size[j],
          )
        if (o.name === 'tv-screen') point[2] += 0.011 * (1 - x * x) * (1 - y * y) * max(0, z)
        if (bedding) {
          const seam = exp(-y * y * 31)
          point[0] *= 1 - 0.048 * seam
          point[2] *= 1 - 0.064 * seam
          point[1] +=
            thin *
            (0.113 * y * (1 - x * x) * (1 - z * z) +
              0.026 * sin(11 * x + seed + z * 2) * cos(6 * z) +
              0.022 * cos(z * 18 + x * 3))
        } else if (/log\[|brushwood|split-logs/.test(name)) {
          point[0] *= 0.91 + 0.073 * sin(3 * y + seed) + 0.063 * cos(z * 2 + seed)
          point[1] += 0.004 * sin(x * 3.6 + seed) + 0.002 * y * z
        } else if (!shell && thin > 0.011) {
          const bend = min(thin * 0.039, 0.0015)
          point[1] += bend * (sin(4 * x + seed) * 0.57 + cos(3 * z + x + seed) * 0.43)
          point[2] += bend * cos(y * 5 + seed) * x * 0.4
        }
        a.setXYZ(id, ...point.map((n, k) => n / scale[k]))
        normal.setXYZ(id, ...delta.map((d, k) => (d / len) * scale[k]))
      }
    base += (old[i] + 1) * (old[j] + 1)
  }
  if (bedding) return finish(g, 'quilt')
  for (let i = 0; i < normal.count; i++) {
    const n = new Vector3().fromBufferAttribute(normal, i).normalize()
    normal.setXYZ(i, ...n.toArray())
  }
  g.userData.maker = shell ? 'masonry' : 'joinery'
  return g
}
function spindle(o, name, seed) {
  const p = o.geometry.parameters
  const { radiusTop: t, radiusBottom: b, height: h, thetaLength: arc, thetaStart: start } = p
  if (p.heightSegments > 1) {
    // The original centreline defines the bend of a pepper or a joint.
    return loft(o, name, seed, p.radialSegments, p.heightSegments, true)
  }
  const n = p.radialSegments === 6 ? 6 : max(9, Math.ceil(p.radialSegments * 1.18))
  const ring = min(h * 0.14, max(b, t) * 0.11, 0.0048)
  const g = new CylinderGeometry(t, b, h, n, 4, p.openEnded, start, arc)
  const a = g.attributes.position
  for (let i = 0; i < a.count; i++) {
    const y = a.getY(i),
      f = 0.5 - y / h
    const d = f < 0.01 ? 0 : f < 0.26 ? ring / h : f < 0.65 ? 0.5 : f < 0.9 ? 1 - ring / h : 1
    const phase = Math.atan2(a.getX(i), a.getZ(i))
    let radius = t + (b - t) * d
    const coarse = /stick|broom|fire|stove|log|corn|earth/.test(name)
    if (!p.openEnded) radius -= min(radius * 0.125, ring) * (d === 0 || d === 1 ? 1 : 0)
    if (coarse) radius *= 1 + 0.055 * sin(phase * 4 + seed) + 0.04 * cos(phase * 3 + d * 5 + seed)
    if (/wax-heads/.test(name)) radius *= 1 + 0.025 * sin(phase * 3 + d * 4)
    if (Math.hypot(a.getX(i), a.getZ(i)) < 1e-8) radius = 0
    a.setXYZ(i, sin(phase) * radius, h * (0.5 - d), cos(phase) * radius)
    if (i < 5 * (n + 1)) g.attributes.uv.setY(i, 1 - d)
  }
  return finish(g, p.openEnded ? 'tile' : 'turned')
}
// Re-knit a rectangular section lattice. This also transfers sculpted face
// landmarks and the *absolute* smile target into the new UV domain.
function loft(o, name, seed, xCount, yCount, cyl = false) {
  const src = o.geometry
  const sphere = src.type === 'SphereGeometry'
  const nx = xCount + max(2, Math.ceil(xCount * 0.19)),
    ny = yCount + max(2, Math.ceil(yCount * 0.19))
  const g = cyl
    ? new CylinderGeometry(1, 1, 1, nx, ny, true)
    : sphere
      ? new SphereGeometry(1, nx, ny)
      : new PlaneGeometry(1, 1, nx, ny)
  const face = /sculpt-|head-/.test(name) && xCount > 80
  const sheet = /curtain|skirt|wet-linen|jar|crock|calendar/.test(name)
  function interpolate(attr) {
    const n = attr.itemSize,
      out = new Float32BufferAttribute(new Float32Array((nx + 1) * (ny + 1) * n), n)
    for (let v = 0; v <= ny; v++)
      for (let u = 0; u <= nx; u++) {
        const x = (u / nx) * xCount,
          y = (v / ny) * yCount,
          i = min(xCount - 1, Math.floor(x)),
          j = min(yCount - 1, Math.floor(y))
        const a = x - i,
          b = y - j,
          q = j * (xCount + 1) + i
        for (let d = 0; d < n; d++) {
          const read = (k) => attr.getComponent(k, d) * (1 - a) + attr.getComponent(k + 1, d) * a
          out.setComponent(v * (nx + 1) + u, d, (1 - b) * read(q) + b * read(q + xCount + 1))
        }
      }
    return out
  }
  function sculpt(attr) {
    const out = interpolate(attr)
    for (let i = 0; i < out.count; i++) {
      const u = (i % (nx + 1)) / nx,
        v = Math.floor(i / (nx + 1)) / ny
      let x = out.getX(i),
        y = out.getY(i),
        z = out.getZ(i)
      if (cyl) {
        const w = 1 + 0.065 * cos(5 * tau * u + 3 * v) + 0.023 * sin(3 * tau * u - 14 * v)
        x *= w
        z *= w
      } else if (face) {
        const sx = abs(o.scale.x),
          sy = abs(o.scale.y),
          sz = abs(o.scale.z)
        const X = x * sx * 1000,
          Y = y * sy * 1000,
          Z = z * sz * 1000
        if (Z > 24) {
          const bump = (a, b, w, h) => exp(-(((abs(X) - a) / w) ** 2 + ((Y - b) / h) ** 2))
          const adult = /father|mother/.test(name)
          const push =
            2.4 * bump(34, -19, 19, 12) -
            1.8 * bump(29, 2, 17, 8) +
            1.6 * bump(9, -32, 7, 4) +
            1.25 * bump(0, -55, 17, 4) -
            1.2 * bump(19, -53, 5, 5)
          z += (min(1, (Z - 24) / 35) * push * 0.001) / sz
          x *= 1 - (adult ? 0.064 : 0.088) * bump(55, -49, 22, 23)
        }
      } else if (sheet) {
        z += 0.0038 * sin(u * 38 + seed + 3 * v) * sin(PI * v)
        y += 0.0025 * v * sin(u * 19 + seed)
      } else if (!sphere && xCount === 1 && yCount === 1 && !o.userData.skipAO) {
        z += 0.00047 * sin(PI * u) * sin(PI * v)
      }
      out.setXYZ(i, x, y, z)
    }
    return out
  }
  g.setAttribute('position', sculpt(src.attributes.position))
  for (const k of ['color', 'uv'])
    if (src.attributes[k]) g.setAttribute(k, interpolate(src.attributes[k]))
  if (src.morphAttributes.position) {
    g.morphAttributes.position = src.morphAttributes.position.map(sculpt)
    g.morphAttributes.normal = g.morphAttributes.position.map((p) => {
      const copy = new PlaneGeometry(1, 1, nx, ny)
      copy.setAttribute('position', p)
      copy.computeVertexNormals()
      return copy.attributes.normal
    })
  }
  return finish(g, face ? 'portrait' : cyl ? 'grooved' : 'drape')
}
function thrown(o, name, seed) {
  const s = o.geometry,
    p = s.parameters
  const count = p.points.length
  const garment = /torso-|flame|flour-sack/.test(name)
  const rows = []
  for (let j = 0; j < count; j++) {
    if (j && j < count - 1 && count < 35) rows.push(j - 0.19, j + 0.19)
    else {
      if (j && count > 34) rows.push(j - 0.5)
      rows.push(j)
    }
  }
  const sections = p.segments + 12
  const curve = rows.map((t) => {
    const j = Math.floor(t)
    return p.points[j].clone().lerp(p.points[min(count - 1, j + 1)], t - j)
  })
  const g = new LatheGeometry(curve, sections, p.phiStart, p.phiLength)
  const color = s.attributes.color
  if (color)
    g.setAttribute(
      'color',
      new Float32BufferAttribute(
        new Float32Array(g.attributes.position.count * color.itemSize),
        color.itemSize,
      ),
    )
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = Math.floor(i / rows.length) / sections,
      t = rows[i % rows.length],
      v = t / (count - 1),
      a = tau * u
    const j = Math.floor(t),
      q = min(j + 1, count - 1)
    const value = (att, k) => {
      const row = (col) =>
        att.getComponent(col * count + j, k) * (1 - t + j) +
        att.getComponent(col * count + q, k) * (t - j)
      const col = min(p.segments - 1, Math.floor(u * p.segments)),
        f = u * p.segments - col
      return row(col) * (1 - f) + row(col + 1) * f
    }
    if (color)
      for (let k = 0; k < color.itemSize; k++) g.attributes.color.setComponent(i, k, value(color, k))
    let [x, y, z] = garment
      ? [0, 1, 2].map((k) => value(s.attributes.position, k))
      : [pos.getX(i), pos.getY(i), pos.getZ(i)]
    let w = 1 + 0.0045 * cos(a * 3 + seed) + 0.0025 * sin(5 * a + v * 7)
    if (/vat-|crock|jar/.test(name)) {
      w += 0.008 * sin(5 * a + seed + 2 * v) + 0.0034 * cos(35 * y + a * 2)
      y += 0.003 * sin(3 * a + seed) * sin(v * PI)
    } else if (/flour-sack/.test(name)) w += 0.046 * cos(a * 13 + 3 * v) * v + 0.025 * sin(a * 7 + v * 11)
    else if (/torso-/.test(name))
      w += 0.013 * sin(a * 8 + v * 11) + 0.018 * cos(38 * v + 3 * cos(a * 3)) * sin(PI * v)
    else if (/flame/.test(name)) {
      x += 0.016 * v * v * sin(seed)
      z += 0.02 * v * v * cos(seed)
    } else if (/corn-cob/.test(name)) w += 0.048 * cos(a * 14 + 2 * v)
    else if (/bucket|thermos|pot|cast-iron/.test(name)) w += 0.005 * sin(v * 48) * sin(v * PI)
    pos.setXYZ(i, x * w, y, z * w)
    g.attributes.uv.setXY(i, u, value(s.attributes.uv, 1))
  }
  return finish(g, garment ? 'tension' : 'profile')
}
export function rebuild(o, name, seed = 0) {
  const src = o.geometry,
    p = src.parameters
  if (src.userData.maker) return src
  switch (src.type) {
    case 'BoxGeometry':
    case 'RoundedBoxGeometry':
      return plank(o, name, seed)
    case 'CylinderGeometry':
      return spindle(o, name, seed)
    case 'LatheGeometry':
      return thrown(o, name, seed)
    case 'PlaneGeometry':
      if (o.material.name === 'shifeng') {
        const g = new PlaneGeometry(p.width, p.height, 5, 3)
        g.userData.maker = 'sign'
        return g
      }
      return loft(o, name, seed, p.widthSegments, p.heightSegments)
    case 'SphereGeometry': {
      if (p.widthSegments > 80) return loft(o, name, seed, p.widthSegments, p.heightSegments)
      const grain = o.isInstancedMesh
      const g = new SphereGeometry(
        p.radius,
        grain ? 9 : p.widthSegments + 4,
        grain ? 6 : p.heightSegments + 2,
        p.phiStart,
        p.phiLength,
        p.thetaStart,
        p.thetaLength,
      )
      deform(g, (x, y, z) => {
        const a = Math.atan2(x, z),
          b = y / p.radius
        let f = 1 + 0.015 * cos(3 * a + seed) * (1 - b * b)
        if (/棉花/.test(name)) f += 0.13 * sin(5 * a + b * 3 + seed) + 0.064 * cos(b * 12 - a * 3)
        else if (grain) f += 0.095 * b - 0.13 * exp(-((x * x + z * z) * 32)) + 0.075 * sin(a * 3)
        else if (/shoe/.test(name)) {
          x *= 1 - 0.15 * z
          y = max(-0.78, y - 0.13 * z)
        } else if (/dog|pig-|chick|peck/.test(name)) f += 0.041 * cos(2 * a + seed) * sin(PI * b)
        else if (/saddle/.test(name)) f -= 0.18 * x
        return [x * f, y, z * f]
      })
      return finish(g, grain ? 'kernel' : 'organic')
    }
    case 'TubeGeometry': {
      const g = new TubeGeometry(p.path, p.tubularSegments + 4, p.radius, p.radialSegments + 2, p.closed)
      return finish(g, 'bent')
    }
    case 'TorusGeometry': {
      const g = new TorusGeometry(p.radius, p.tube, p.radialSegments + 2, p.tubularSegments + 12, p.arc)
      deform(g, (x, y, z) => {
        const a = Math.atan2(y, x),
          r = Math.hypot(x, y)
        const f = 1 + (p.tube / max(0.001, r)) * (0.026 * sin(7 * a + seed) + 0.018 * cos(12 * a))
        return [x * f, y * f, z * (0.96 + 0.039 * cos(a * 8))]
      })
      return finish(g, 'rolled')
    }
    case 'ExtrudeGeometry': {
      const { depth, ...opts } = p.options
      const g = new ExtrudeGeometry(p.shapes, {
        ...opts,
        depth,
        bevelEnabled: true,
        bevelSize: 0.0018,
        bevelThickness: 0.0016,
        bevelSegments: 3,
        curveSegments: 36,
      })
      return finish(g, 'pressed')
    }
    case 'CircleGeometry': {
      const g = new CircleGeometry(p.radius, p.segments + 12, p.thetaStart, p.thetaLength)
      g.attributes.position.setZ(0, 0.016)
      return finish(g, 'mound')
    }
    default:
      return src
  }
}
