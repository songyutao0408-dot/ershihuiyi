import { CatmullRomCurve3 } from 'three'
import { Batch, v, tau, tint } from '../trees/geometry.js'
import { random } from '../textures/paint.js'

// Each station gives the axial position, offset, width and depth of a cross section.
// Two splines let the bridge of the nose narrow independently of the jaw.
export function coat(parent, name, stations, shade, vertical = false, map = null) {
  const b = new Batch(),
    n = 44,
    rows = (stations.length - 1) * 5
  const curve = new CatmullRomCurve3(
    stations.map(([a, b, w]) => v(a, b, w)),
    false,
    'catmullrom',
  )
  const depths = new CatmullRomCurve3(
    stations.map(([, , , h]) => v(h)),
    false,
    'catmullrom',
  )
  for (let j = 0; j <= rows; j++) {
    const t = j / rows,
      { x: a, y: offset, z: w } = curve.getPoint(t),
      h = depths.getPoint(t).x
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        angle = tau * u,
        f = -Math.cos(angle),
        // Full cheeks, hollow flanks and a firmer line over the spine.
        flank = Math.exp(-((t - 0.54) ** 2) / 0.029),
        shoulder = Math.exp(-((t - 0.74) ** 2) / 0.016),
        head = /face|profile/.test(name),
        cheek = head ? 0.064 * Math.exp(-((t - 0.34) ** 2) / 0.033) : 0,
        girth = vertical
          ? 0.025 * Math.cos(2 * angle)
          : head
            ? cheek - 0.038 * f
            : 0.042 * shoulder - 0.036 * flank - 0.042 * f,
        x = w * Math.sin(angle) * (1 + girth),
        y =
          offset +
          h *
            (f +
              (vertical || head
                ? 0
                : 0.035 * shoulder * Math.max(0, f) ** 8 - 0.039 * flank * Math.min(0, f) ** 4))
      const p = vertical ? v(x, a, y) : v(x, y, a)
      const k = b.points.length / 3
      b.vertex(p, shade(p, f, t), u, t)
      if (j && i) b.indices.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1)
    }
  }
  return b.build(parent, name, { map, roughness: 0.86 })
}

// A continuous cupped ear with a folded rim, attached at the animated root.
export function earShell(parent, s, pig = false) {
  const b = new Batch()
  for (let j = 0; j <= 18; j++) {
    const t = j / 18,
      arch = Math.sin(t * Math.PI)
    for (let i = 0; i <= 16; i++) {
      const u = i / 8 - 1,
        rim = u * u,
        k = b.points.length / 3
      const roll = Math.exp(-((Math.abs(u) - 0.85) ** 2) / 0.01) * arch
      const x = (u * (1 - 0.048 * roll) + 0.074 * arch) * (1 - 0.99 * t) ** 0.69
      const p = pig
        ? v(
            s * (0.028 + 0.058 * t + x * (0.072 + 0.073 * arch)),
            0.05 * arch - 0.203 * t + 0.036 * rim * arch,
            0.02 + 0.164 * Math.sin(t * 1.95) + 0.044 * arch * (1 - rim),
          )
        : v(
            s * (0.012 * t + x * (0.058 + 0.019 * arch)),
            0.128 * t - 0.021 * rim * (1 - t),
            0.009 - 0.026 * t + 0.033 * rim * (1 - t) + 0.012 * arch,
          )
      p.z += roll * 0.011 - 0.006 * arch * Math.cos(4 * u)
      const c = pig
        ? tint(0x413938, 0.74 + 0.38 * arch - 0.28 * rim).lerp(
            tint(0x975f51, 1),
            rim ** 4 * 0.53 + t ** 8 * 0.4,
          )
        : tint(0x693420, 0.45 + 1.7 * t).lerp(tint(0xe6ad66, 1), Math.min(1, rim ** 2 * 1.55 + t ** 10))
      b.vertex(p, c, i / 16, t)
      if (i && j) b.indices.push(k - 18, k - 17, k, k - 18, k, k - 1)
    }
  }
  return b.build(parent, 'ear-fold', { roughness: 0.82 })
}

// Short, swept tufts rooted inside the skin. A fixed seed keeps the silhouette
// steady during motion and across camera changes.
export function nap(batch, center, radii, count, length, seed, color) {
  const r = random(seed)
  for (let i = 0; i < count; i++) {
    const y = r() * 2 - 1,
      a = r() * tau,
      l = Math.sqrt(1 - y * y)
    const n = v(l * Math.sin(a), y, l * Math.cos(a)),
      p = n.clone().multiply(radii).add(center)
    const c = color(n)
    if (!c) continue
    const axis = v(0.32 * r() - 0.16, -0.48, -0.87),
      side = axis.clone().cross(n).normalize()
    const tip = p
      .clone()
      .addScaledVector(n, length * (0.3 + 0.55 * r()))
      .addScaledVector(axis, length * 0.66)
    const root = p.addScaledVector(n, -length * 0.32)
    const k = batch.points.length / 3
    for (const s of [-1, 1]) batch.vertex(root.clone().addScaledVector(side, s * length * 0.32), c, 0, 0)
    const middle = root
      .clone()
      .lerp(tip, 0.55)
      .addScaledVector(n, length * 0.18)
    for (const s of [-1, 1])
      batch.vertex(middle.clone().addScaledVector(side, s * length * 0.18), c, (1 + s) * 0.5, 0.52)
    batch.vertex(tip, c.clone().multiplyScalar(1.1 + 0.4 * r()), 0.5, 1)
    batch.indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4)
  }
}
