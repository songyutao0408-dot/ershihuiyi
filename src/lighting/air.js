import {
  BufferGeometry,
  Float32BufferAttribute,
  DoubleSide,
  Mesh,
  MeshStandardMaterial,
  Group,
  Points,
  PointsMaterial,
  AdditiveBlending,
} from 'three'
import { random, canvas, wash, texture } from '../textures/paint.js'

export function air(scene) {
  const r = random(9251),
    specks = [],
    sprite = canvas(32)
  wash(sprite, 16, 16, 16, '#fffbe9ff', '#fff6da00')
  for (let i = 0; i < 290; i++) specks.push(r() * 8 - 3.8, r() * 4, r() * 5 - 2.4)
  const dust = new Points(
    new BufferGeometry().setAttribute('position', new Float32BufferAttribute(specks, 3)),
    new PointsMaterial({
      map: texture(sprite),
      size: 0.012,
      blending: AdditiveBlending,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      color: 0xffde86,
    }),
  )
  dust.userData.skipAO = true
  scene.add(dust)
  const ink = new MeshStandardMaterial({ color: 0x233042, side: DoubleSide })
  function silhouette(points, indices) {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(points, 3))
    g.setIndex(indices)
    g.computeVertexNormals()
    return new Mesh(g, ink)
  }
  const birds = [0, 1, 2].map(() => {
    const bird = new Group()
    bird.add(
      silhouette(
        [
          0, 0, 0.13, -0.043, 0, 0, 0.043, 0, 0, 0, 0.036, 0.018, -0.082, 0, -0.18, 0.082, 0, -0.18, 0, 0,
          -0.074,
        ],
        [0, 1, 3, 0, 3, 2, 0, 2, 1, 1, 6, 3, 2, 3, 6, 1, 4, 6, 6, 5, 2],
      ),
    )
    for (const s of [-1, 1])
      bird.add(
        silhouette(
          [0, 0, 0.06, 0, 0, -0.038, s * 0.17, 0.015, 0.087, s * 0.166, 0.01, 0.02, s * 0.32, -0.047, -0.069],
          [0, 1, 2, 1, 3, 2, 2, 3, 4],
        ),
      )
    scene.add(bird)
    return bird
  })
  return (time, period, world) => {
    dust.visible = world && (period === 'dusk' || period === 'dawn')
    dust.position.set(
      0.33 * Math.sin(time * 0.38),
      0.12 * Math.cos(time * 0.77),
      0.24 * Math.sin(time * 0.54),
    )
    birds.forEach((bird, i) => {
      bird.visible = world && period !== 'night'
      const a = time * 0.244 - i * 0.085
      bird.position.set(
        Math.sin(a) * 18,
        9.8 + i * 0.36 + 0.87 * Math.sin(a * 3),
        -6 - 10 * Math.cos(a) - i * 0.8,
      )
      bird.rotation.y = Math.atan2(18 * Math.cos(a), 10 * Math.sin(a))
      const flap = 0.21 + 0.65 * Math.sin(29 * time + i) * Math.max(0, Math.sin(2 * time + i))
      bird.children[1].rotation.z = -flap
      bird.children[2].rotation.z = flap
    })
  }
}
